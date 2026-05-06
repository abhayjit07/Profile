import React from "react";
import { Link } from "react-router-dom";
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
  muted: "#a1a1a1",
};

/* ───────────────── DATA ───────────────── */
const PROJECTS = [
  {
    title: "Project Donut",
    desc: "This donut finally spins.",
    link: "/FunProjects/donut",
    gradient: "linear-gradient(135deg, #0f2027, #101c1f, #2c5364)",
  },
  {
    title: "Blog",
    desc: "Coming Soon",
    link: null,
    gradient: "linear-gradient(135deg, #000000, #0a0a0a)",
  },
];

/* ───────────────── SCROLL REVEAL ───────────────── */
function useReveal() {
  const ref = React.useRef();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
  }, []);

  return [ref, visible];
}

/* ───────────────── TILE ───────────────── */
function ProjectTile({ project, index }) {
  const [hovered, setHovered] = React.useState(false);
  const [ref, visible] = useReveal();

  const content = (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        height: "320px",
        overflow: "hidden",
        borderRadius: "6px",
        background: project.gradient,

        border: "1px solid rgba(255,255,255,0.08)",

        boxShadow: hovered
          ? "0 20px 60px rgba(0,0,0,0.7)"
          : "0 10px 30px rgba(0,0,0,0.5)",

        transform: hovered
          ? "translateY(-6px) scale(1.01)"
          : visible
          ? "translateY(0)"
          : "translateY(40px)",

        opacity: visible ? 1 : 0,

        transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1)`,
        transitionDelay: `${index * 0.1}s`,
        cursor: project.link ? "pointer" : "default",
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.06), transparent 60%)",
          opacity: hovered ? 1 : 0.5,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.1))",
        }}
      />

      {/* Text */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 24,
          right: 24,
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          transition: "all 0.4s ease",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "1.2rem",
            fontWeight: 500,
            color: "#ffffff",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            marginTop: 6,
            fontSize: "0.85rem",
            color: "#cfcfcf",
            lineHeight: 1.6,
            maxWidth: 260,
          }}
        >
          {project.desc}
        </p>
      </div>
    </div>
  );

  return project.link ? (
    <Link to={project.link} style={{ textDecoration: "none" }}>
      {content}
    </Link>
  ) : (
    content
  );
}

/* ───────────────── PAGE ───────────────── */
export default function FunProjects() {
  return (
    <>
    
    <style>{GLOBAL_STYLE}</style>
   

    <div
      style={{
        background: THEME.bg,
        minHeight: "100vh",
        color: THEME.text,
        fontFamily: "Georgia, serif",
      }}
    >
      <NavBar />

      {/* Remove divider from PageHeader via override */}
      <div
        style={{
          borderBottom: "none",
        }}
      >
        <PageHeader title="Selected Work" />
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "40px 20px 100px",
        }}
      >
        {/* GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "18px",
            marginBottom: "80px",
          }}
        >
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              style={{
                gridColumn: i === 0 ? "span 2" : "span 1",
                gridRow: i === 0 ? "span 2" : "span 1",
              }}
            >
              <ProjectTile project={p} index={i} />
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div style={{ maxWidth: 520 }}>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.8,
              color: THEME.muted,
            }}
          >
            A collection of experiments, ideas, and things I built while
            trying to understand systems better.
          </p>
        </div>
      </div>
    </div>
     </>
  );
}