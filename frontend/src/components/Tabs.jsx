import { useState } from "react";

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(Object.keys(tabs)[0]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <div style={{ marginBottom: "20px" }}>
        {Object.keys(tabs).map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              margin: "0 8px",
              padding: "10px 20px",
              backgroundColor: active === tab ? "#007BFF" : "#E0E0E0",
              color: active === tab ? "white" : "black",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "all 0.2s ease",
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div>{tabs[active]}</div>
    </div>
  );
}
