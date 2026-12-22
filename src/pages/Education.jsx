import React, { useEffect, useRef, useState } from "react";
import NavBar from "../components/NavBar";
import umichLogo from "../assets/umich.png";
import nitkLogo from "../assets/nitk.png";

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
  border: "#1f1f1f",
};


/* ───────────────── EDUCATION DATA ───────────────── */
const EDUCATION = [
  {
    meta: "August 2026 — May 2028",
    university: "University of Michigan, Ann Arbor",
    logo: umichLogo,
    title: "Master of Science in Computer Science",
    description:
      "",
  },
  {
    meta: "December 2021 — May 2025",
    university: "National Institute of Technology Karnataka, Surathkal",
    logo: nitkLogo,
    logoStyle: { background: "#ffffff", padding: "0.08em" },
    title: "Bachelor of Technology in Information Technology",
    description:"",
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


/* ───────────────── EDUCATION BLOCK ───────────────── */
function EducationBlock({ exp, index }) {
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
          fontSize: "0.8rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",

          color: THEME.muted,

          marginBottom: 18,

          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {exp.meta}
      </div>

      {/* UNIVERSITY */}
      <div
        style={{
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, sans-serif",

          fontSize: "clamp(1.0rem, 4vw, 2.5rem)",

          fontWeight: 600,

          letterSpacing: "-0.05em",

          lineHeight: 1.15,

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
            alt={`${exp.university} logo`}
            style={{
              width: "1.1em",
              height: "1.1em",
              objectFit: "contain",
              borderRadius: "0.14em",
              flexShrink: 0,
              ...exp.logoStyle,
            }}
          />
        )}
        <span>{exp.university}</span>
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
export default function EducationPage() {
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
          {EDUCATION.map((exp, i) => (
            <EducationBlock key={i} exp={exp} index={i} />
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