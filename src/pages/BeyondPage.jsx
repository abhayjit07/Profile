import { useState } from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import { HOBBIES } from "../data/beyondData";

/* ───────────────── GLOBAL STYLE ───────────────── */
const GLOBAL_STYLE = `
  *, *::before, *::after {
    box-sizing: border-box !important;
  }

  html, body, #root {
    width: 100% !important;
    max-width: 100% !important;
    min-height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow-x: clip !important;

    background: #000000 !important;
    color: #f5f5f5 !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(18px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .beyond-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 24px;
  }

  .beyond-tile--0 {
    grid-column: span 12;
    height: 440px;
  }

  .beyond-tile--1 {
    grid-column: span 7;
    height: 380px;
  }

  .beyond-tile--2 {
    grid-column: span 5;
    height: 380px;
  }

  @media (max-width: 760px) {
    .beyond-tile--0,
    .beyond-tile--1,
    .beyond-tile--2 {
      grid-column: span 12;
      height: 340px;
    }
  }
`;

const THEME = {
  bg: "#000000",
  text: "#f5f5f5",
  muted: "#a1a1a1",
  subtle: "#6b6b6b",
};

function BeyondTile({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const cover = item.images?.[0];

  return (
    <Link
      to={`/beyond/${item.slug}`}
      className={`beyond-tile--${index % 3}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "block",
        overflow: "hidden",
        borderRadius: "4px",
        background: "#0b0b0b",
        border: "1px solid rgba(255,255,255,0.04)",
        textDecoration: "none",
        color: "inherit",
        transform: hovered ? "translateY(-3px)" : "translateY(0px)",
        transition: "transform 0.5s ease, box-shadow 0.5s ease",
        boxShadow: hovered
          ? "0 20px 60px rgba(0,0,0,0.7)"
          : "0 10px 30px rgba(0,0,0,0.45)",
      }}
    >
      {/* BACKGROUND IMAGE */}
      {cover?.src ? (
        <img
          src={cover.src}
          alt={cover.label || item.title}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.03)" : "scale(1)",
            transition: "transform 1.2s ease",
            filter: "brightness(0.72)",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: THEME.subtle,
            }}
          >
            {cover?.label || "Add cover photo"}
          </span>
        </div>
      )}

      {/* GRADIENT OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.92), rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.04))",
        }}
      />

      {/* OVERLAID CONTENT */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: 28,
          right: 28,
          transform: hovered ? "translateY(-4px)" : "translateY(0px)",
          transition: "transform 0.35s ease",
        }}
      >
        <h2
          style={{
            margin: "0 0 8px",
            fontSize: "1.5rem",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: THEME.text,
          }}
        >
          {item.title}
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: "0.95rem",
            lineHeight: 1.6,
            color: THEME.muted,
          }}
        >
          {item.teaser}
        </p>
      </div>
    </Link>
  );
}

export default function BeyondPage() {
  return (
    <>
      <style>{GLOBAL_STYLE}</style>

      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          background: THEME.bg,
          color: THEME.text,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <NavBar />

        <main
          style={{
            width: "100%",
            maxWidth: 1120,
            margin: "0 auto",
            padding: "120px 28px 120px",
          }}
        >
          {/* INTRO */}
          <section
            style={{ animation: "fadeUp 0.6s ease both", marginBottom: 48 }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: 620,
                fontSize: "1.1rem",
                lineHeight: 1.75,
                color: THEME.muted,
              }}
            >
              OFF THE CLOCK
            </p>
          </section>

          {/* CARD GRID */}
          <section
            className="beyond-grid"
            style={{ animation: "fadeUp 0.6s ease 0.1s both" }}
          >
            {HOBBIES.map((item, idx) => (
              <BeyondTile key={item.slug} item={item} index={idx} />
            ))}
          </section>
        </main>
      </div>
    </>
  );
}
