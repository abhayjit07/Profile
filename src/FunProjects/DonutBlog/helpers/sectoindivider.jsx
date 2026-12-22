export default function SectionDivider({ number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "40px 0 28px" }}>
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.6rem",
        color: "#f0ebe0",
        background: "#2c2416",
        padding: "3px 10px",
        letterSpacing: "0.15em",
      }}>
        § {number}
      </span>
      <div style={{ flex: 1, height: "1.5px", background: "#2c2416" }} />
    </div>
  );
}
