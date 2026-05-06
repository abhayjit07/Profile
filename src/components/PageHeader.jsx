export default function PageHeader({ title }) {
  return (
    <header
      style={{
        borderBottom: "1.5px solid #2c2416",
        marginBottom: "40px",
        padding: "52px 20px 44px",
      }}
    >
      {/* CONTAINER (this is the key fix) */}
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        

        {/* Ornament */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          <div style={{ height: "1px", background: "#2c2416", width: "50px" }} />
          <div style={{ fontSize: "1rem", color: "#c1ecec" }}>✦</div>
          <div style={{ height: "1px", background: "#2c2416", width: "50px" }} />
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: "2.4rem",   // slightly reduced (looks tighter)
            fontWeight: 700,
            color: "#f5f8f7",
            margin: "0 0 8px",
            letterSpacing: "0.03em",
            lineHeight: 1.15,
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            fontSize: "0.82rem",
            color: "#d9e8ea",
          }}
        >
          "Each one more peculiar than the last."
        </div>

        {/* Bottom ornament */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            marginTop: "16px",
          }}
        >
          <div style={{ height: "1px", background: "#2c2416", width: "50px" }} />
          <div style={{ fontSize: "1rem", color: "#c1ecec" }}>✦</div>
          <div style={{ height: "1px", background: "#2c2416", width: "50px" }} />
        </div>
      </div>
    </header>
  );
}