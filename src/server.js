const express = require("express");
const cors = require("cors");
const { PORT, NODE_ENV } = require("./config/env");
const itemRoutes = require("./routes/itemRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    environment: NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// Mount item CRUD routes
app.use("/api/items", itemRoutes);

// 404 & Error middleware
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running in ${NODE_ENV} mode on http://localhost:${PORT}`);
});
