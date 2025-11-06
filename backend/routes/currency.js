import express from "express";
import axios from "axios";
const router = express.Router();

router.get("/", async (req, res) => {
  const base = req.query.base || "INR"; // Default base currency
  try {
    const { data } = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${base}`
    );
    res.json({
      base: data.base,
      rates: data.rates,
    });
  } catch (error) {
    console.error("Currency API Error:", error.message);
    res.status(500).json({ error: "Failed to fetch currency data" });
  }
});

export default router;
