import React from "react";

export default function PageHeader({ title }) {
  return (
    <header
      style={{
        textAlign: "center",
        padding: "52px 0 44px",
        borderBottom: "2px solid #2c2416",
        marginBottom: "52px",
        opacity: 1,
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      <div
        style={{
          fontFamily: "'Courier New', monospace",
          fontSize: "0.6rem",
          letterSpacing: "0.4em",
          color: "#7a6a54",
          textTransform: "uppercase",
          marginBottom: "16px",
        }}
      >
        The Royal Archive of Experimental Endeavours
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "16px",
        }}
      >
        <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
        <div style={{ fontSize: "1.1rem", color: "#c49a2c" }}>✦</div>
        <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
      </div>
      <h1
        style={{
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: "2.8rem",
          fontWeight: 700,
          color: "#2c2416",
          margin: "0 0 8px",
          letterSpacing: "0.04em",
          lineHeight: 1.15,
        }}
      >
        {title}
      </h1>
      <div
        style={{
          fontFamily: "'Georgia', serif",
          fontStyle: "italic",
          fontSize: "0.85rem",
          color: "#7a6a54",
          letterSpacing: "0.06em",
        }}
      >
        "Each one more peculiar than the last."
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          marginTop: "16px",
        }}
      >
        <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
        <div style={{ fontSize: "1.1rem", color: "#c49a2c" }}>✦</div>
        <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
      </div>
    </header>
  );
}
