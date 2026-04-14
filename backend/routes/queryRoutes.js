const express = require("express");
const router = express.Router();
const Query = require("../models/Query");

// GET all queries
router.get("/", async (req, res) => {
  const queries = await Query.find().sort({ createdAt: -1 });
  res.json(queries);
});

// POST query
router.post("/", async (req, res) => {
  const newQuery = new Query(req.body);
  await newQuery.save();
  res.json({ message: "Query saved" });
});

// UPDATE (mark completed)
router.put("/:id", async (req, res) => {
  await Query.findByIdAndUpdate(req.params.id, {
    completed: true,
  });
  res.json({ message: "Updated" });
});

module.exports = router;