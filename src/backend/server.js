import dotenv from "dotenv";
dotenv.config();
console.log("🔥 SERVER FILE LOADED FROM:", import.meta.url);

import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

const API_KEY = process.env.GNEWS_API_KEY;

app.get("/news", async (req, res) => {
  try {
    const url =
      "https://gnews.io/api/v4/top-headlines" +
      "?category=general" +
      "&lang=en" +
      "&country=us" +
      "&max=10" +
      "&page=1" +
      `&token=${API_KEY}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "news-mag-backend"
      }
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
