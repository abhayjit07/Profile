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
  subtle: "#6b6b6b",
  border: "#1f1f1f",
};


/* ───────────────── EDUCATION DATA ───────────────── */
// NOTE: GPA values are confirmed. Coursework, highlights, and activities below
// are draft placeholders — update or remove before publishing.
const EDUCATION = [
  {
    meta: "August 2026 — May 2028 · Ann Arbor, MI",
    university: "University of Michigan, Ann Arbor",
    logo: umichLogo,
    title: "Master of Science in Computer Science",
    gpa: "4.0 / 4.0",
    coursework:
      "Foundations of Artificial Intelligence, Advanced Compilers",
    highlights: [
      ,
    ],
  },
  {
    meta: "December 2021 — May 2025 · Surathkal, Karnataka",
    university: "National Institute of Technology Karnataka, Surathkal",
    logo: nitkLogo,
    logoStyle: { background: "#ffffff", padding: "0.08em" },
    title: "Bachelor of Technology in Information Technology",
    gpa: "3.99 / 4.0",
    coursework:
      "Data Structures & Algorithms, Operating Systems, Computer Networks, Compiler Design, Machine Learning, DBMS",
    highlights: [
      "ACM, QUIZSOC",
      "Teaching Assitant for Foundations of Machine Learning",
    ],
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
        marginBottom: 72,
        paddingBottom: 72,
        borderBottom: `1px solid ${THEME.border}`,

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

      {/* TITLE & GPA */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          margin: "0 0 22px",
        }}
      >
        <h2
          style={{
            fontSize: "1rem",
            fontWeight: 500,
            lineHeight: 1.5,
            color: "#d4d4d4",
            margin: 0,
            letterSpacing: "0.01em",
          }}
        >
          {exp.title}
        </h2>

        {exp.gpa && (
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.08em",
              color: THEME.muted,
              border: `1px solid ${THEME.border}`,
              padding: "4px 10px",
              whiteSpace: "nowrap",
            }}
          >
            GPA {exp.gpa}
          </span>
        )}
      </div>

      {/* HIGHLIGHTS */}
      {exp.highlights && exp.highlights.length > 0 && (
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
          {exp.highlights.map((item, i) => (
            <li key={i} style={{ marginBottom: 10 }}>
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* COURSEWORK */}
      {exp.coursework && (
        <div
          style={{
            marginTop: 18,
            maxWidth: 640,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem",
            letterSpacing: "0.06em",
            lineHeight: 1.75,
            color: THEME.subtle,
          }}
        >
          COURSEWORK: {exp.coursework}
        </div>
      )}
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
        </div>
      </div>
    </>
  );
}