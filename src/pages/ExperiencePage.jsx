import React, { useEffect, useRef, useState } from "react";
import NavBar from "../components/NavBar";
import paypalLogo from "../assets/paypal.png";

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
      transform: translateY(24px);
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

/* ───────────────── EXPERIENCE DATA ───────────────── */
const EXPERIENCES = [
  {
    meta: "Jul 2025 — Aug 2026 · Chennai, Tamil Nadu",
    company: "PayPal",
    logo: paypalLogo,
    title: "Software Engineer",
    bullets: [
      "Architected core infrastructure for PayPal’s central AI agent harness Pal, delivering a self-service deployment pipeline that reduced agent provisioning time by 80%.",
      "Enabled 50+ cross-functional teams to independently develop and deploy agents and workflows through Pal.",
      "Built an agent-driven documentation system for PayPal’s BigQuery datasets, reducing dataset onboarding time by over 99.3%, from 24+ hours to 10 minutes.",
    ],
    techStack: "Python, Java, Slack SDK, Google Vertex AI, PayPal internal tools",
  },

  {
    meta: "May 2024 — Aug 2024 · Hyderabad, Telangana",
    company: "PayPal",
    logo: paypalLogo,
    title: "Software Engineer Intern",
    bullets: [
      "Led the full-stack development of an internal diagnostic chatbot leveraging Java and React, directly driving a 30% reduction in Mean Time To Resolution (MTTR) for PayPal live-issues.",
      "Increased conversational accuracy and contextual relevance by 45% by engineering a Retrieval-Augmented Generation (RAG) architecture, successfully bridging real-time enterprise data with LLM inference.",
    ],
    techStack: "Python, Java, LangChain, PayPal internal tools",
  },
];

/* ───────────────── SCROLL REVEAL HOOK ───────────────── */
function useReveal() {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

/* ───────────────── EXPERIENCE BLOCK ───────────────── */
function ExperienceBlock({ exp, index }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      style={{
        marginBottom: 100,

        opacity: visible ? 1 : 0,

        transform: visible
          ? "translateY(0px)"
          : "translateY(40px)",

        transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1)`,

        transitionDelay: `${index * 0.1}s`,
      }}
    >
      {/* META */}
      <div
        style={{
          fontSize: "0.68rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",

          color: THEME.subtle,

          marginBottom: 18,

          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {exp.meta}
      </div>

      {/* COMPANY */}
      <div
        style={{
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, sans-serif",

          fontSize: "clamp(2.2rem, 6vw, 3.2rem)",

          fontWeight: 600,

          letterSpacing: "-0.05em",

          lineHeight: 1,

          color: THEME.text,

          marginBottom: 14,

          display: "flex",
          alignItems: "center",
          gap: "0.35em",
        }}
      >
        {exp.logo && (
          <img
            src={exp.logo}
            alt={`${exp.company} logo`}
            style={{
              width: "0.85em",
              height: "0.85em",
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
        )}
        <span>{exp.company}</span>
      </div>

      {/* TITLE */}
      <h2
        style={{
          fontSize: "1rem",

          fontWeight: 500,

          lineHeight: 1.5,

          color: "#d4d4d4",

          margin: "0 0 22px",

          letterSpacing: "0.01em",
        }}
      >
        {exp.title}
      </h2>

      {/* DESCRIPTION / BULLETS */}
      {exp.bullets ? (
        <ul
          style={{
            margin: 0,
            paddingLeft: 18,
            maxWidth: 640,
            fontSize: "1rem",
            lineHeight: 1.85,
            color: THEME.muted,
            fontWeight: 400,
          }}
        >
          {exp.bullets.map((item, i) => (
            <li key={i} style={{ marginBottom: 12 }}>
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p
          style={{
            margin: 0,

            maxWidth: 580,

            fontSize: "1rem",

            lineHeight: 1.95,

            color: THEME.muted,

            fontWeight: 400,
          }}
        >
          {exp.description}
        </p>
      )}

      {/* TECH STACK */}
      {exp.techStack && (
        <div
          style={{
            marginTop: 18,
            maxWidth: 640,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem",
            letterSpacing: "0.08em",
            lineHeight: 1.7,
            color: THEME.subtle,
          }}
        >
          TECH STACK: {exp.techStack}
        </div>
      )}
    </div>
  );
}

/* ───────────────── PAGE ───────────────── */
export default function ExperiencePage() {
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

        {/* CONTENT */}
        <div
          style={{
            width: "100%",

            maxWidth: 760,

            margin: "0 auto",

            padding: "120px 24px 140px",
          }}
        >
          {EXPERIENCES.map((exp, i) => (
            <ExperienceBlock key={i} exp={exp} index={i} />
          ))}

          {/* FOOTER NOTE */}
          <div
            style={{
              marginTop: 120,

              paddingTop: 40,

              borderTop: `1px solid ${THEME.border}`,

              maxWidth: 560,
            }}
          >
            <p
              style={{
                margin: 0,

                fontSize: "1rem",

                lineHeight: 1.9,

                color: THEME.muted,
              }}
            >

            </p>
          </div>
        </div>
      </div>
    </>
  );
}