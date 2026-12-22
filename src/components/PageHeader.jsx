export default function PageHeader({ title }) {
  return (
    <header
      style={{
        borderBottom: "1.5px solid #2c2416",
        marginBottom: "40px",
        padding: "96px 20px 44px",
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

        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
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

 
      </div>
    </header>
  );
}