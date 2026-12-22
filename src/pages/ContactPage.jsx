import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import NavBar from "../components/NavBar";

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
    overflow-x: hidden !important;

    background: #000000 !important;
    color: #f5f5f5 !important;

    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

/* ───────────────── THEME ───────────────── */
const THEME = {
  bg: "#000000",
  text: "#f5f5f5",
  muted: "#a1a1a1",
  subtle: "#6b6b6b",
  border: "#1f1f1f",
};

/* ───────────────── CONTACT DATA ───────────────── */
// TODO: Replace with your actual email address
const EMAIL = "abhayjit@umich.edu";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "github.com/abhayjit07",
    href: "https://github.com/abhayjit07",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/abhayjit-singh-gulati",
    href: "https://www.linkedin.com/in/abhayjit-singh-gulati",
    icon: Linkedin,
  },
];

/* ───────────────── PAGE ───────────────── */
export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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

        <div
          style={{
            width: "100%",
            maxWidth: 760,
            margin: "0 auto",
            padding: "140px 24px 120px",
          }}
        >
          {/* INTRO */}
          <div style={{ animation: "fadeUp 0.6s ease both", marginBottom: 64 }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: THEME.subtle,
                marginBottom: 18,
              }}
            >
              Get in touch
            </div>

            <h1
              style={{
                fontFamily:
                  "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                fontSize: "clamp(2.2rem, 6vw, 3.4rem)",
                fontWeight: 600,
                letterSpacing: "-0.04em",
                lineHeight: 1.08,
                color: THEME.text,
                margin: "0 0 20px",
              }}
            >
              Say hello.
            </h1>

            <p
              style={{
                margin: 0,
                maxWidth: 520,
                fontSize: "1rem",
                lineHeight: 1.85,
                color: THEME.muted,
              }}
            >
              Open to conversations about software engineering, AI systems,
              interesting collaborations, or anything worth building.
            </p>
          </div>

          {/* EMAIL ROW */}
          <div
            style={{
              animation: "fadeUp 0.6s ease 0.15s both",
              borderTop: `1px solid ${THEME.border}`,
              borderBottom: `1px solid ${THEME.border}`,
              padding: "28px 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <a
              href={`mailto:${EMAIL}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                textDecoration: "none",
                color: THEME.text,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "clamp(0.9rem, 2.2vw, 1.05rem)",
                letterSpacing: "0.02em",
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = THEME.muted;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = THEME.text;
              }}
            >
              <Mail size={18} strokeWidth={1.5} color={THEME.subtle} />
              <span>{EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: copied ? "#141414" : "transparent",
                border: `1px solid ${copied ? "#3a3a3a" : THEME.border}`,
                borderRadius: 0,
                padding: "10px 16px",
                color: copied ? THEME.text : THEME.muted,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3a3a3a";
                e.currentTarget.style.color = THEME.text;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = copied
                  ? "#3a3a3a"
                  : THEME.border;
                e.currentTarget.style.color = copied
                  ? THEME.text
                  : THEME.muted;
              }}
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={1.75} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.75} />
                  Copy email
                </>
              )}
            </button>
          </div>

          {/* SOCIAL LINKS */}
          <div style={{ animation: "fadeUp 0.6s ease 0.3s both" }}>
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderBottom: `1px solid ${THEME.border}`,
                    padding: "26px 0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    textDecoration: "none",
                    color: THEME.text,
                    transition: "padding-left 0.25s ease, color 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.paddingLeft = "8px";
                    e.currentTarget.style.color = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.paddingLeft = "0px";
                    e.currentTarget.style.color = THEME.text;
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <Icon size={20} strokeWidth={1.5} color={THEME.subtle} />
                    <div>
                      <div
                        style={{
                          fontFamily:
                            "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                          fontSize: "1.2rem",
                          fontWeight: 500,
                          letterSpacing: "-0.02em",
                          marginBottom: 4,
                        }}
                      >
                        {link.label}
                      </div>
                      <div
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.78rem",
                          letterSpacing: "0.04em",
                          color: THEME.subtle,
                        }}
                      >
                        {link.handle}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight size={18} strokeWidth={1.5} color={THEME.muted} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
