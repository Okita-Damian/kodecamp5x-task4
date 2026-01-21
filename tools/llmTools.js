const { LogisticsModel } = require("../models/logisticsModel.js");

const toolHandlers = {
  getFlightBookingSchedule: (args) => LogisticsModel.getFlight(args),

  getHotelBookingSchedule: (args) => LogisticsModel.getHotel(args),

  convertCurrency: (args) => LogisticsModel.convertCurrency(args),
};

const tools = [
  {
    type: "function",
    function: {
      name: "getFlightBookingSchedule",
      description: "Returns round-trip flight time and cost in USD",
      parameters: {
        type: "object",
        properties: {
          from: { type: "string" },
          to: { type: "string" },
        },
        required: ["from", "to"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getHotelBookingSchedule",
      description: "Returns hotel cost in USD",
      parameters: {
        type: "object",
        properties: {
          city: { type: "string" },
          nights: { type: "number" },
        },
        required: ["city", "nights"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "convertCurrency",
      description: "Currency conversion",
      parameters: {
        type: "object",
        properties: {
          amount: { type: "number" },
          from: { type: "string" },
          to: { type: "string" },
        },
        required: ["amount", "from", "to"],
      },
    },
  },
];

module.exports = { tools, toolHandlers };
