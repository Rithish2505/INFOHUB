import express from "express";
import axios from "axios";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { data } = await axios.get("https://zenquotes.io/api/random");
    const quote = data[0];
    res.json({
      text: quote.q,
      author: quote.a || "Unknown",
    });
  } catch (error) {
    console.error("Quote API Error:", error.message);
    res.status(500).json({ error: "Failed to fetch quote" });
  }
});

export default router;
