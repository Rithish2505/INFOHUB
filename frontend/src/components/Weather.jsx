import { useState } from "react";
import { getWeather } from "../api";
import "../App.css"; // Import global styles

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      setData(null);
      return;
    }
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await getWeather(city);
      setData(res.data);
    } catch (err) {
      const msg =
        err.response?.data?.error || "Unable to fetch weather data";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-card">
      <h2>🌤️ Weather Info</h2>

      <div className="weather-input">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={fetchWeather}>Get</button>
      </div>

      {loading && <p className="loading">Fetching weather data...</p>}
      {error && <p className="error">{error}</p>}

      {data && (
        <div className="weather-result">
          <h3>{data.city}</h3>
          <p>🌡 Temperature: {data.temp} °C</p>
          <p>☁ Condition: {data.condition}</p>
        </div>
      )}
    </div>
  );
}
