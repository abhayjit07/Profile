import React, { useEffect, useRef, useState } from "react";
import NavBar from "../components/NavBar";
import PageHeader from "../components/PageHeader";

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
    meta: "Jul 2025 — Present · Chennai",
    company: "PayPal",
    title: "Building internal systems",
    description:
      "Working on building enterprise-level agent harness 'Pal', allowing teams to bring their own tools and enhance agent capabilities in a self-serve manner. Also worked on backend workflows and data pipelines using Python and Airflow.",
  },

  {
    meta: "May 2024 — Aug 2024 · Hyderabad",
    company: "PayPal",
    title: "Making support smarter with AI",
    description:
      "Built an internal chatbot that helps employees identify similar issues using a context-aware LLM. Reduced resolution time by surfacing relevant historical incidents instantly.",
  },

  {
    meta: "Jun 2023 — Aug 2023 · Remote",
    company: "InSyncAI",
    title: "Collecting data at scale",
    description:
      "Developed web crawlers and scraping systems for structured data acquisition. Worked on scalable pipelines and platform integrations for high-volume extraction.",
  },

  {
    meta: "2021 — 2025",
    company: "NITK Surathkal",
    title: "Learning how to think in systems",
    description:
      "Explored machine learning, research, and system design while gradually shifting focus toward real-world AI systems in healthcare and intelligent automation.",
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

          fontFamily: "'Courier New', monospace",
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
        }}
      >
        {exp.company}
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

      {/* DESCRIPTION */}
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

          fontFamily: "'Georgia', serif",
        }}
      >
        <NavBar />

        <PageHeader title="Experience" />

        {/* CONTENT */}
        <div
          style={{
            width: "100%",

            maxWidth: 760,

            margin: "0 auto",

            padding: "60px 24px 140px",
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
              Interested in building intelligent systems, thoughtful products,
              and things that are actually useful.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}