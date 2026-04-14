const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const eventRoutes = require("./routes/eventRoutes");
const authRoutes = require("./routes/authRoutes");
const queryRoutes = require("./routes/queryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 MONGODB ATLAS CONNECTION
mongoose
  .connect("mongodb+srv://aryan:aryan123@cluster0.a7zypck.mongodb.net/eventsDB")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) =>
    console.log("❌ MongoDB Connection Error:", err.message)
  );

app.use("/api/events", eventRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/query", queryRoutes);

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});