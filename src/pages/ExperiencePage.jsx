import React, { useEffect, useRef, useState } from "react";
import NavBar from "../components/NavBar";
import PageHeader from "../components/PageHeader";

/* ───────────────── DARK GLOBAL STYLE ───────────────── */
const GLOBAL_STYLE = `
  *, *::before, *::after { box-sizing: border-box !important; }

  html, body, #root {
    width: 100% !important;
    max-width: 100% !important;
    min-height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow-x: hidden !important;
    background: #12100c !important;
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
  muted: "#8a8a8a",
  subtle: "#6b6b6b",
};

/* ───────────────── DATA (NARRATIVE) ───────────────── */
const EXPERIENCES = [
  {
    meta: "Jul 2025 — Present · Chennai",
    title: "Building internal systems at PayPal",
    description:
      "Working on backend workflows and data pipelines using Python and Airflow. Focused on improving reliability and reducing manual overhead across internal systems.",
  },
  {
    meta: "May 2024 — Aug 2024 · Hyderabad",
    title: "Making support smarter with AI",
    description:
      "Built an internal chatbot that helps employees identify similar issues using a context-aware LLM. Reduced resolution time by surfacing relevant historical cases instantly.",
  },
  {
    meta: "Jun 2023 — Aug 2023 · Remote",
    title: "Collecting data at scale",
    description:
      "Developed web crawlers and scraping systems for structured data acquisition. Worked on scalable pipelines and platform integrations for high-volume extraction.",
  },
  {
    meta: "2021 — 2025",
    title: "Learning how to think in systems",
    description:
      "At NITK, explored machine learning, research, and system design. Gradually shifted focus toward real-world AI systems in healthcare and intelligent automation.",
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
      { threshold: 0.2 },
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
        marginBottom: 80,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(40px)",
        transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1)`,
        transitionDelay: `${index * 0.12}s`,
      }}
    >
      {/* META */}
      <div
        style={{
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: THEME.subtle,
          marginBottom: 12,
        }}
      >
        {exp.meta}
      </div>

      {/* TITLE */}
      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: 500,
          margin: "0 0 14px",
          lineHeight: 1.4,
          color: THEME.text,
        }}
      >
        {exp.title}
      </h2>

      {/* DESCRIPTION */}
      <p
        style={{
          fontSize: "1rem",
          lineHeight: 1.9,
          color: THEME.muted,
          margin: 0,
          maxWidth: 520,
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
          background: THEME.bg,
          color: THEME.text,
          fontFamily: "Georgia, serif",
        }}
      >
        <NavBar />
        <PageHeader title="Experience" />

        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            padding: "40px 20px 120px",
          }}
        >
          {EXPERIENCES.map((exp, i) => (
            <ExperienceBlock key={i} exp={exp} index={i} />
          ))}

          {/* CTA (very important for this style) */}
          <div
            style={{
              marginTop: 100,
              opacity: 0.9,
            }}
          >
          </div>
        </div>
      </div>
    </>
  );
}
