// index.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

// 🔑 Replace with your Gemini API Key
const GEMINI_API_KEY = "AIzaSyBKEv_9v05vr8005W5uck3lARa7W9pb0O0";

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("🚀 Gemini API Chat Server is Running!");
});

// ✅ Models List Route (for debugging)
app.get("/models", async (req, res) => {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error("❌ Models API Error:", error.response?.data || error.message);
    res.status(500).json({
      error: "Failed to fetch models",
      details: error.response?.data || error.message,
    });
  }
});

// ✅ Chat Route
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "❌ Message is required" });
    }

    // ✅ Use the working model you found
    const MODEL = "models/gemini-2.5-flash"; 

    const url = `https://generativelanguage.googleapis.com/v1beta/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    const response = await axios.post(url, {
      contents: [{ parts: [{ text: message }] }],
    });

    const reply =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "⚠️ No response from Gemini";

    res.json({ reply });
  } catch (error) {
    console.error("❌ Gemini API Error:", error.response?.data || error.message);
    res.status(500).json({
      error: "Server error",
      details: error.response?.data || error.message,
    });
  }
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
