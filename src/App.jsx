import React, { useState } from "react";

export default function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    if (item.trim() === "") return;
    setItems([...items, item.trim()]);
    setItem("");
  };

  const handleRemove = (indexToRemove) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#f7f8fc",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "12px",
          width: "400px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", fontWeight: "bold", marginBottom: "1rem" }}>
          Add Items to List
        </h2>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
          <input
            type="text"
            name="item"
            placeholder="Type something and press Enter"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flexGrow: 1,
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              backgroundColor: "#7da6ff",
              border: "none",
              borderRadius: "8px",
              color: "white",
              padding: "0 1rem",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "1rem",
            }}
          >
            Add
          </button>
        </div>
        {items.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>
            No items yet. Add your first one!
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {items.map((itm, index) => (
              <li
                key={index}
                style={{
                  backgroundColor: "#f9f9f9",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  marginBottom: "0.5rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{itm}</span>
                <button
                  onClick={() => handleRemove(index)}
                  style={{
                    backgroundColor: "#f4c7c3",
                    border: "none",
                    borderRadius: "6px",
                    padding: "0.25rem 0.75rem",
                    cursor: "pointer",
                    fontWeight: "600",
                    color: "#a94442",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
