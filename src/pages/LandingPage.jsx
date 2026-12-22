import { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import Ornament from "../components/ornament";

/* ───────────────── GLOBAL STYLE ───────────────── */
const GLOBAL_STYLE = `
  *, *::before, *::after { box-sizing: border-box !important; }

  html, body, #root {
    width: 100% !important;
    max-width: 100% !important;
    min-height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow-x: hidden !important;
    background: #000000 !important;
    color: #f5f5f5 !important;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
`;

/* ───────────────── THEME ───────────────── */
const THEME = {
  bg: "#000000",
  text: "#f5f5f5",
  muted: "#a1a1a1",
  subtle: "#6b6b6b",
  border: "#262626",
};

/* ───────────────── HERO ───────────────── */
function Hero() {
  const [typed, setTyped] = useState("");
  const tagline = "Software Engineer @ PayPal.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(tagline.slice(0, i + 1));
      i++;
      if (i >= tagline.length) clearInterval(interval);
    }, 38);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 680 }}>
        
        {/* Badge */}
        <div
          style={{
            display: "inline-block",
            padding: "4px 18px",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "0.95rem",
            letterSpacing: "0.3em",
            color: THEME.subtle,
            textTransform: "uppercase",
            marginBottom: "28px",
            animation: "fadeUp 0.6s ease both",
          }}
        >
          THE ROYAL ARCHIVE OF EXPERIMENTAL ENDEAVOURS
        </div>


        {/* Name */}
        <h1
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "clamp(2.4rem, 6vw, 3.6rem)",
            fontWeight: 600,
            color: THEME.text,
            letterSpacing: "0.04em",
            lineHeight: 1.15,
            margin: "0 0 20px",
            animation: "fadeUp 0.6s ease 0.15s both",
          }}
        >
          Abhayjit Singh Gulati
        </h1>

        {/* Tagline */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.8rem",
            letterSpacing: "0.12em",
            color: THEME.muted,
            minHeight: "1.4em",
            animation: "fadeUp 0.6s ease 0.3s both",
          }}
        >
          {typed}
          <span style={{ animation: "blink 1s infinite", marginLeft: 2 }}>
            |
          </span>
        </div>


        {/* Subline */}
        <p
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontStyle: "italic",
            fontSize: "0.9rem",
            color: THEME.subtle,
            margin: "0 0 40px",
            lineHeight: 1.8,
            animation: "fadeUp 0.6s ease 0.45s both",
          }}
        >
    
        </p>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
            animation: "fadeUp 0.6s ease 0.6s both",
          }}
        >
          {/* GitHub */}
          <a
            href="https://github.com/abhayjit07"
            target="_blank"
            rel="noreferrer"
            style={{
              border: `1px solid ${THEME.border}`,
              padding: "10px 16px",
              textDecoration: "none",
              color: THEME.text,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#111";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/abhayjit-singh-gulati"
            target="_blank"
            rel="noreferrer"
            style={{
              border: `1px solid ${THEME.border}`,
              padding: "10px 16px",
              textDecoration: "none",
              color: THEME.text,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#111";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── PAGE ───────────────── */
export default function LandingPage() {
  return (
    <>
      <style>{GLOBAL_STYLE}</style>

      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: THEME.bg,
          color: THEME.text,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        {/* Top subtle line (optional, now minimal) */}
        <div
          style={{
            height: "2px",
            background: "#111",
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 200,
          }}
        />

        <NavBar />

        <Hero />
      </div>
    </>
  );
}