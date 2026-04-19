import { useState, useEffect, useRef } from "react";
import NavBar from "../components/NavBar";
import Ornament from "../components/ornament";

const GLOBAL_STYLE = `
  *, *::before, *::after { box-sizing: border-box !important; }
  html, body, #root {
    width: 100% !important; max-width: 100% !important;
    min-height: 100vh !important; margin: 0 !important;
    padding: 0 !important; overflow-x: hidden !important;
    background: #f0ebe0 !important;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; } 50% { opacity: 0; }
  }
`;

// ── Hero ──────────────────────────────────────────────────────────
function Hero() {
  const [typed, setTyped] = useState("");
  const tagline = "Software Engineer. Occasional Overthinker.";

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
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 40px 80px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 680 }}>
        {/* Badge */}
        <div
          style={{
            display: "inline-block",
            padding: "4px 18px",
            fontFamily: "'Courier New',monospace",
            fontSize: "0.55rem",
            letterSpacing: "0.3em",
            color: "#7a6a54",
            textTransform: "uppercase",
            marginBottom: "28px",
            animation: "fadeUp 0.6s ease both",
          }}
        >
          The Royal Archive of Experimental Endeavours
        </div>

        <Ornament />

        {/* Name */}
        <h1
          style={{
            fontFamily: "'Georgia','Times New Roman',serif",
            fontSize: "clamp(2.4rem, 6vw, 3.6rem)",
            fontWeight: 700,
            color: "#2c2416",
            letterSpacing: "0.04em",
            lineHeight: 1.15,
            margin: "0 0 20px",
            animation: "fadeUp 0.6s ease 0.15s both",
          }}
        >
          Abhayjit Singh Gulati
          <br />
        </h1>

        {/* Typewriter tagline */}
        <div
          style={{
            fontFamily: "'Courier New',monospace",
            fontSize: "0.8rem",
            letterSpacing: "0.12em",
            color: "#7a6a54",
            minHeight: "1.4em",
            animation: "fadeUp 0.6s ease 0.3s both",
          }}
        >
          {typed}
          <span style={{ animation: "blink 1s infinite", marginLeft: 1 }}>
            |
          </span>
        </div>

        <Ornament />

        {/* Deadpan subline */}
        <p
          style={{
            fontFamily: "'Georgia',serif",
            fontStyle: "italic",
            fontSize: "0.88rem",
            color: "#9a8a74",
            margin: "0 0 40px",
            lineHeight: 1.8,
            animation: "fadeUp 0.6s ease 0.45s both",
          }}
        >
          "Always confused. Always caffeinated."
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
            animation: "fadeUp 0.6s ease 0.6s both",
          }}
        >
          <a
            href="https://github.com/abhayjit07"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: "1.5px solid #2c2416",
              padding: "10px 16px",
              textDecoration: "none",
              color: "#2c2416",
              background: "transparent",
              fontFamily: "'Courier New',monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.2s ease",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.16c-3.34.73-4.04-1.41-4.04-1.41-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.73.08-.73 1.22.09 1.86 1.24 1.86 1.24 1.08 1.86 2.83 1.32 3.52 1.01.11-.79.42-1.32.76-1.62-2.67-.3-5.48-1.34-5.48-5.97 0-1.32.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.23 0 4.64-2.81 5.66-5.49 5.96.43.37.82 1.11.82 2.24v3.32c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
            </svg>
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abhayjit-singh-gulati"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: "1.5px solid #2c2416",
              padding: "10px 16px",
              textDecoration: "none",
              color: "#2c2416",
              background: "transparent",
              fontFamily: "'Courier New',monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.2s ease",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.03-1.85-3.03-1.85 0-2.13 1.44-2.13 2.93v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────
export default function LandingPage() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }),
      { threshold: 0.4 },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{GLOBAL_STYLE}</style>
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: "#f0ebe0",
          fontFamily: "'Georgia','Times New Roman',serif",
          color: "#2c2416",
          backgroundImage:
            "repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(44,36,22,0.06) 39px,rgba(44,36,22,0.06) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(44,36,22,0.06) 39px,rgba(44,36,22,0.06) 40px)",
        }}
      >
        <div
          style={{
            height: "5px",
            background: "#2c2416",
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 200,
          }}
        />
        <div
          style={{
            height: "2px",
            background: "#c49a2c",
            position: "fixed",
            top: 5,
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
