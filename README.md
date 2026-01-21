# KodeCamp5x Task 4 - AI-Powered Logistics Planner

An AI-powered logistics planning application that uses OpenRouter's LLM and function calling to calculate travel logistics costs and schedules.

## Overview

This project demonstrates the integration of large language models (LLMs) with function calling capabilities to solve real-world logistics planning problems. It uses the OpenAI SDK with OpenRouter as the base URL to query an LLM about travel plans, which then automatically calls logistics functions to retrieve flight information, hotel costs, and currency conversions.

## Features

- **Flight Information**: Get round-trip flight times and costs between cities
- **Hotel Booking**: Calculate accommodation costs based on number of nights
- **Currency Conversion**: Convert between different currencies
- **AI-Powered Planning**: Uses an LLM to intelligently interpret user queries and call appropriate logistics functions

## Project Structure

```
kodeCamp5x-task4/
├── main.js                    # Entry point and main application logic
├── package.json               # Project dependencies and configuration
├── models/
│   └── logisticsModel.js      # Data models for flight, hotel, and currency operations
└── tools/
    └── llmTools.js            # LLM tool definitions and handlers
```

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the project root with the following variables:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
LLM_MODEL_NAME=your_preferred_model_name_here
```

- **OPENROUTER_API_KEY**: Your OpenRouter API key for authentication
- **LLM_MODEL_NAME**: The LLM model to use (e.g., `gpt-3.5-turbo`, `gpt-4`, etc.)

## Usage

Run the application with:

```bash
npm start
```

or

```bash
node main.js
```

### Example Query

The default example in the application queries:

> "I'm taking a flight from Lagos to Nairobi for a conference. I would like to know the total flight time back and forth, and the total cost of logistics for this conference if I'm staying for three days."

The LLM will parse this query and automatically call the appropriate functions to:

- Get flight information from Lagos to Nairobi
- Get hotel booking costs for 3 nights in Nairobi
- Calculate total logistics costs

The response will be printed to the console.

## How It Works

1. **User Query**: A user provides a travel logistics question
2. **LLM Processing**: The OpenRouter LLM analyzes the query using the `tool_choice: "auto"` setting
3. **Function Calling**: Based on the query, the LLM calls one or more logistics functions
4. **Data Retrieval**: The application executes the requested functions and returns their results
5. **Response Generation**: The LLM synthesizes the function results into a natural language response

## Available Tools

### getFlightBookingSchedule

Returns round-trip flight time and cost in USD.

**Parameters:**

- `from` (string): Departure city
- `to` (string): Destination city

**Returns:** Object containing flight details including duration and price

### getHotelBookingSchedule

Returns hotel accommodation cost in USD.

**Parameters:**

- `city` (string): Hotel city
- `nights` (number): Number of nights

**Returns:** Object containing hotel details and total cost

### convertCurrency

Converts currency amounts between different currencies.

**Parameters:**

- `amount` (number): Amount to convert
- `from` (string): Source currency code
- `to` (string): Target currency code

**Returns:** Object containing conversion details

## Dependencies

- **dotenv** (^17.2.3): Environment variable management
- **openai** (^6.16.0): OpenAI SDK for API interactions

## Notes

- All prices are returned in USD
- Flight times are in hours
- Hotel pricing is per night in USD
- The application uses streaming-based LLM interactions for reliability

## License

ISC
