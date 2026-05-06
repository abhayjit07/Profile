export default function Ornament() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", margin: "18px 0" }}>
      <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
      <span style={{ color: "#c1ecec" , fontSize: "1rem" }}>✦</span>
      <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
    </div>
  );
}
