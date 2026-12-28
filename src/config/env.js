const dotenv = require("dotenv");

// Load environment variables from .env file if present
dotenv.config();

module.exports = {
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV: process.env.NODE_ENV || "development"
};
