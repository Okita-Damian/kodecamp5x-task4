const dotenv = require("dotenv");
const { OpenAI } = require("openai");
const { tools, toolHandlers } = require("./tools/llmTools");

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const messages = [
  {
    role: "user",
    content:
      "I'm taking a flight from Lagos to Nairobi for a conference. I would like to know the total flight time back and forth, and the total cost of logistics for this conference if I'm staying for three days.",
  },
];

async function run() {
  let response = await client.chat.completions.create({
    model: process.env.LLM_MODEL_NAME,
    messages,
    tools,
    tool_choice: "auto",
  });

  while (response.choices[0].message.tool_calls) {
    const calls = response.choices[0].message.tool_calls;
    messages.push(response.choices[0].message);

    for (const call of calls) {
      const args = JSON.parse(call.function.arguments);
      const result = toolHandlers[call.function.name](args);

      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: JSON.stringify(result),
      });
    }

    response = await client.chat.completions.create({
      model: process.env.LLM_MODEL_NAME,
      messages,
      tools,
    });
  }

  console.log(response.choices[0].message.content);
}

run();
