const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const SECRET = "mysecretkey"; // you can change later

// 🔐 LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // 🔥 HARDCODED ADMIN
  if (username === "aryan" && password === "apeksha") {
    const token = jwt.sign({ role: "admin" }, SECRET, {
      expiresIn: "1d",
    });

    return res.json({ token });
  }

  res.status(401).json({ error: "Invalid credentials" });
});

module.exports = router;