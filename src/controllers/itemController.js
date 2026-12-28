const { items, generateId } = require("../data/store");

const ALLOWED_STATUSES = ["pending", "in-progress", "completed"];

// GET /api/items - Retrieve all items (supports optional ?status= filter)
const getAllItems = (req, res) => {
  const { status } = req.query;

  if (status) {
    const filtered = items.filter(
      (item) => item.status.toLowerCase() === String(status).toLowerCase()
    );
    return res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  }

  return res.status(200).json({
    success: true,
    count: items.length,
    data: items
  });
};

// GET /api/items/:id - Retrieve a single item by ID
const getItemById = (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: `Item with id ${id} not found.`
    });
  }

  return res.status(200).json({
    success: true,
    data: item
  });
};

// POST /api/items - Create a new item
const createItem = (req, res) => {
  const { title, description = "", status = "pending" } = req.body;

  if (!title || typeof title !== "string" || title.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Field 'title' is required and must be at least 2 characters."
    });
  }

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Allowed values: ${ALLOWED_STATUSES.join(", ")}.`
    });
  }

  const newItem = {
    id: generateId(),
    title: title.trim(),
    description: String(description).trim(),
    status,
    createdAt: new Date().toISOString()
  };

  items.push(newItem);

  return res.status(201).json({
    success: true,
    message: "Item created successfully.",
    data: newItem
  });
};

// PUT /api/items/:id - Update an existing item
const updateItem = (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: `Item with id ${id} not found.`
    });
  }

  const { title, description, status } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Field 'title' must be at least 2 characters."
      });
    }
    item.title = title.trim();
  }

  if (description !== undefined) {
    item.description = String(description).trim();
  }

  if (status !== undefined) {
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${ALLOWED_STATUSES.join(", ")}.`
      });
    }
    item.status = status;
  }

  item.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "Item updated successfully.",
    data: item
  });
};

// DELETE /api/items/:id - Delete an item
const deleteItem = (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Item with id ${id} not found.`
    });
  }

  const [removed] = items.splice(index, 1);

  return res.status(200).json({
    success: true,
    message: "Item deleted successfully.",
    data: removed
  });
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
};
