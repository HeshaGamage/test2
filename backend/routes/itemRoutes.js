const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// CREATE: Add a new item
router.post("/", async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

// READ: Get all items
router.get("/", async (req, res) => {
  try {
    const { category, inStock, minPrice, maxPrice } = req.query;
    let query = {};

    // Filter by Category
    if (category) {
      query.category = category;
    }

    // Filter by Availability (Boolean)
    if (inStock !== undefined) {
      query.inStock = inStock === "true";
    }

    // Filter by Price Range (using MongoDB comparison operators)
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const items = await Item.find(query);
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// UPDATE: Update an item by its ID
router.put("/:id", async (req, res) => {
  const updatedItem = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true } // This option returns the modified document rather than the original
  );
  res.json(updatedItem);
});

// DELETE: Remove an item by its ID
router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;