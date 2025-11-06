import express from "express";
import axios from "axios";
const router = express.Router();

// Predefined fallback coordinates for popular Indian cities
const coords = {
  Hyderabad: { lat: 17.385, lon: 78.4867 },
  Mumbai: { lat: 19.076, lon: 72.8777 },
  Delhi: { lat: 28.6139, lon: 77.209 },
  Chennai: { lat: 13.0827, lon: 80.2707 },
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
  Kolkata: { lat: 22.5726, lon: 88.3639 },
  Nirmal: { lat: 19.0968, lon: 78.3428 }
};

// Weather-code → text map
const weatherCodes = {
  0: "Clear sky ☀️",
  1: "Mainly clear 🌤️",
  2: "Partly cloudy ⛅",
  3: "Overcast ☁️",
  45: "Fog 🌫️",
  48: "Rime fog 🌫️",
  51: "Light drizzle 🌦️",
  53: "Moderate drizzle 🌧️",
  55: "Dense drizzle 🌧️",
  61: "Slight rain 🌧️",
  63: "Moderate rain 🌧️",
  65: "Heavy rain 🌧️",
  80: "Rain showers 🌧️",
  81: "Heavy rain showers ⛈️",
  95: "Thunderstorm ⛈️"
};

// helper: geocode unknown city names
async function geocodeCity(name) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    name
  )}&count=1&language=en&format=json`;
  const res = await axios.get(url);
  return res.data?.results?.[0] || null;
}

router.get("/", async (req, res) => {
  const query = req.query.city;
  if (!query) return res.status(400).json({ error: "City is required" });

  // case-insensitive match
  const cityKey = Object.keys(coords).find(
    (c) => c.toLowerCase() === query.trim().toLowerCase()
  );

  let location = coords[cityKey];
  let displayName = cityKey || query.trim();

  try {
    if (!location) {
      // try geocoding if not in predefined list
      const geo = await geocodeCity(query);
      if (!geo)
        return res.status(404).json({ error: "City not found" });
      location = { lat: geo.latitude, lon: geo.longitude };
      displayName = geo.name;
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current_weather=true`;
    const { data } = await axios.get(url);

    const code = data.current_weather.weathercode;
    const condition = weatherCodes[code] || `Code ${code}`;

    res.json({
      city: displayName,
      temp: data.current_weather.temperature,
      condition
    });
  } catch (err) {
    console.error("❌ Weather API error:", err.message);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

export default router;
