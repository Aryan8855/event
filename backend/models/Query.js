const mongoose = require("mongoose");

const querySchema = new mongoose.Schema({
  name: String,
  message: String,
  completed: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Query", querySchema);