const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const authMiddleware = require("../middleware/authMiddleware");


// 🔥 GET EVENTS (PUBLIC)
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ _id: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
});


// 🔥 CREATE EVENT (PROTECTED)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, image, formLink, department, hours } = req.body;

    const hoursNum = parseFloat(hours);

    if (!hoursNum || hoursNum <= 0) {
      return res.status(400).json({
        error: "Invalid hours value",
      });
    }

    const deadline = new Date(Date.now() + hoursNum * 60 * 60 * 1000);

    const newEvent = new Event({
      title,
      image,
      formLink,
      department,
      deadline,
    });

    await newEvent.save();

    res.json({ message: "Event created successfully" });
  } catch (err) {
    res.status(500).json({ error: "Create failed" });
  }
});


// 🔥 UPDATE EVENT (PROTECTED)
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, image, formLink, department, hours } = req.body;

    const updateData = {
      title,
      image,
      formLink,
      department,
    };

    if (hours !== undefined && hours !== "") {
      const hoursNum = parseFloat(hours);

      if (!hoursNum || hoursNum <= 0) {
        return res.status(400).json({
          error: "Invalid hours value",
        });
      }

      updateData.deadline = new Date(
        Date.now() + hoursNum * 60 * 60 * 1000
      );
    }

    await Event.findByIdAndUpdate(req.params.id, updateData);

    res.json({ message: "Event updated successfully" });
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});


// 🔥 DELETE EVENT (PROTECTED)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});


module.exports = router;