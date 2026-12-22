import React from "react";

export default function PageLayout({ children, title }) {
  const year = new Date().getFullYear();
  return (
    <div
      style={{
        background: "#f0ebe0",
        minHeight: "100vh",
        width: "100vw",
        maxWidth: "100vw",
        boxSizing: "border-box",
        margin: 0,
        padding: 0,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
        backgroundImage: `
        repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(44,36,22,0.06) 39px, rgba(44,36,22,0.06) 40px),
        repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(44,36,22,0.06) 39px, rgba(44,36,22,0.06) 40px)
      `,
      }}
    >
      {/* Top rule */}
      <div style={{ height: "6px", background: "#2c2416" }} />
      <div style={{ height: "2px", background: "#c49a2c", marginTop: "4px" }} />
      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "0 5vw 60px",
        }}
      >
        {children}
      </div>
      {/* Bottom rule */}
      <div style={{ height: "2px", background: "#c49a2c" }} />
      <div style={{ height: "6px", background: "#2c2416" }} />
    </div>
  );
}
