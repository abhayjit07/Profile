import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import NavBar from "../components/NavBar";
import { HOBBIES } from "../data/beyondData";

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
`;

const THEME = {
  bg: "#000000",
  text: "#f5f5f5",
  muted: "#a1a1a1",
  subtle: "#6b6b6b",
};

export default function EntertainmentPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const hobby = HOBBIES.find((item) => item.slug === "entertainment");
  const activeImage = hobby?.images?.[activeIdx] ?? hobby?.images?.[0];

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
            maxWidth: 860,
            margin: "0 auto",
            padding: "120px 28px 120px",
            animation: "fadeUp 0.6s ease both",
          }}
        >
          <Link
            to="/beyond"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: THEME.muted,
              textDecoration: "none",
              fontSize: "0.9rem",
              marginBottom: 32,
            }}
          >
            <ArrowLeft size={16} /> Back to Beyond
          </Link>

          <h1
            style={{
              margin: "0 0 18px",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {hobby.title}
          </h1>

          {hobby.highlights?.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 32,
              }}
            >
              {hobby.highlights.map((highlight) => (
                <span
                  key={highlight}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    letterSpacing: "0.06em",
                    color: THEME.text,
                    background: "#1c1c1c",
                    border: "1px solid #2a2a2a",
                    borderRadius: 999,
                    padding: "5px 12px",
                  }}
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}

          {hobby.images?.length > 0 && (
            <div style={{ marginBottom: 40 }}>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  borderRadius: 16,
                  background: "#0b0b0b",
                  border: activeImage?.src ? "1px solid #1f1f1f" : "1px dashed #2a2a2a",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                {activeImage?.src ? (
                  <img
                    src={activeImage.src}
                    alt={activeImage.label || hobby.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : (
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: THEME.subtle,
                    }}
                  >
                    {activeImage?.label || "Add photo"}
                  </span>
                )}
              </div>

              {hobby.images.length > 1 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
                    gap: 10,
                  }}
                >
                  {hobby.images.map((img, idx) => {
                    const isSelected = idx === activeIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        style={{
                          aspectRatio: "4 / 3",
                          borderRadius: 10,
                          padding: 0,
                          cursor: "pointer",
                          background: "#0b0b0b",
                          border: isSelected
                            ? "1.5px solid #f5f5f5"
                            : img.src
                              ? "1px solid #2a2a2a"
                              : "1px dashed #2a2a2a",
                          overflow: "hidden",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: isSelected ? 1 : 0.65,
                          transition: "opacity 0.2s ease, border-color 0.2s ease",
                        }}
                      >
                        {img.src ? (
                          <img
                            src={img.src}
                            alt={img.label || `${hobby.title} ${idx + 1}`}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        ) : (
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "0.65rem",
                              color: THEME.subtle,
                            }}
                          >
                            0{idx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {hobby.paragraphs.map((text, idx) => (
              <p
                key={idx}
                style={{
                  margin: 0,
                  fontSize: "1.05rem",
                  lineHeight: 1.85,
                  color: THEME.muted,
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
