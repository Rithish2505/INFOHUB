import { useState, useEffect } from "react";
import { getCurrency } from "../api";

export default function Currency() {
  const [rates, setRates] = useState({});
  const [base, setBase] = useState("INR");
  const [target, setTarget] = useState("USD");
  const [amount, setAmount] = useState(1);
  const [converted, setConverted] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRates = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getCurrency(base);
      setRates(res.data.rates);
      setConverted((amount * res.data.rates[target]).toFixed(2));
    } catch  {
      setError("Failed to fetch exchange rates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, [base]); // auto-fetch when base changes

  const handleConvert = () => {
    if (rates[target]) {
      setConverted((amount * rates[target]).toFixed(2));
    } else {
      setError("Invalid conversion");
    }
  };

  return (
    <div className="weather-card">
      <h2>💱 Currency Converter</h2>

      <div className="weather-input" style={{ flexWrap: "wrap" }}>
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />
        <select value={base} onChange={(e) => setBase(e.target.value)}>
          {["INR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD"].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span style={{ alignSelf: "center" }}>→</span>
        <select value={target} onChange={(e) => setTarget(e.target.value)}>
          {Object.keys(rates).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button onClick={handleConvert}>Convert</button>
      </div>

      {loading && <p className="loading">Fetching live rates...</p>}
      {error && <p className="error">{error}</p>}

      {converted && !error && (
        <div className="weather-result">
          <h3>
            {amount} {base} = {converted} {target}
          </h3>
          <p style={{ color: "#555" }}>
            (1 {base} = {rates[target]?.toFixed(4)} {target})
          </p>
        </div>
      )}
    </div>
  );
}
