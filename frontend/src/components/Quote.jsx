import { useState } from "react";
import { getQuote } from "../api";

export default function Quote() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchQuote = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getQuote();
      setData(res.data);
    } catch {
      setError("Failed to fetch quote");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-card">
      <h2>💬 Motivational Quote</h2>
      <button onClick={fetchQuote}>Get Quote</button>
      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {data && (
        <div className="weather-result">
          <p style={{ fontStyle: "italic" }}>"{data.text}"</p>
          <p>- {data.author}</p>
        </div>
      )}
    </div>
  );
}
