const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  image: String,
  formLink: String,
  department: String,
  deadline: Date, // 🔥 NEW (stores exact time)
});

module.exports = mongoose.model("Event", eventSchema);