export default function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <h2 style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        fontSize: "1.25rem",
        fontWeight: 700,
        color: "#2c2416",
        letterSpacing: "0.04em",
        margin: "0 0 16px",
      }}>
        {title}
      </h2>
      <div style={{ color: "#4a3c2c", fontSize: "0.9rem", lineHeight: 1.85 }}>
        {children}
      </div>
    </div>
  );
}