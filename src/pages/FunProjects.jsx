import React from "react";
import { Link } from "react-router-dom";

import NavBar from "../components/NavBar";
import PageHeader from "../components/PageHeader";

import donutGif from "../assets/donut.gif";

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
      transform: translateY(0px);
    }
  }
`;

/* ───────────────── THEME ───────────────── */

const THEME = {
  bg: "#000000",

  text: "#f5f5f5",

  muted: "#a1a1a1",

  subtle: "#6b6b6b",

  border: "#262626",
};

/* ───────────────── DATA ───────────────── */

const PROJECTS = [
  {
    title: "Project Donut",

    desc: "A spinning torus built using trigonometry, rotation matrices, projections, and far too much coffee.",

    link: "/FunProjects/donut",

    image: donutGif,
  },

  {
    title: "Blog",

    desc: "Coming Soon",

    link: null,
  },
];

/* ───────────────── REVEAL HOOK ───────────────── */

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
      {
        threshold: 0.2,
      },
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

        height: "420px",

        overflow: "hidden",

        borderRadius: "4px",

        background: "#0b0b0b",

        border: "1px solid rgba(255,255,255,0.04)",

        transform: hovered
          ? "translateY(-3px)"
          : visible
            ? "translateY(0px)"
            : "translateY(40px)",

        opacity: visible ? 1 : 0,

        transition:
          "transform 0.5s ease, opacity 0.8s ease, box-shadow 0.5s ease",

        transitionDelay: `${index * 0.08}s`,

        boxShadow: hovered
          ? "0 20px 60px rgba(0,0,0,0.7)"
          : "0 10px 30px rgba(0,0,0,0.45)",

        cursor: project.link ? "pointer" : "default",
      }}
    >
      {/* IMAGE */}

      {project.image && (
        <img
          src={project.image}
          alt={project.title}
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
      )}

      {/* OVERLAY */}

      <div
        style={{
          position: "absolute",

          inset: 0,

          background:
            "linear-gradient(to top, rgba(0,0,0,0.92), rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.04))",
        }}
      />

      {/* CONTENT */}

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
        {/* LABEL */}

        <div
          style={{
            fontSize: "0.65rem",

            letterSpacing: "0.18em",

            textTransform: "uppercase",

            color: "rgba(255,255,255,0.45)",

            marginBottom: 12,

            fontFamily: "'Courier New', monospace",
          }}
        >
          Experimental Project
        </div>

        {/* TITLE */}

        <h3
          style={{
            margin: 0,

            fontSize: "1.9rem",

            fontWeight: 500,

            letterSpacing: "-0.04em",

            lineHeight: 1.02,

            color: "#ffffff",
          }}
        >
          {project.title}
        </h3>

        {/* DESCRIPTION */}

        <p
          style={{
            marginTop: 12,

            fontSize: "0.92rem",

            lineHeight: 1.8,

            color: "rgba(255,255,255,0.75)",

            maxWidth: 340,
          }}
        >
          {project.desc}
        </p>
      </div>
    </div>
  );

  return project.link ? (
    <Link
      to={project.link}
      style={{
        textDecoration: "none",
      }}
    >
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

        <PageHeader title="Selected Work" />

        <div
          style={{
            maxWidth: 1100,

            margin: "0 auto",

            padding: "28px 20px 120px",
          }}
        >
          {/* GRID */}

          <div
            style={{
              display: "grid",

              gridTemplateColumns: "repeat(3, 1fr)",

              gap: "8px",

              marginBottom: "90px",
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

          {/* FOOTER NOTE */}

          <div
            style={{
              maxWidth: 540,
            }}
          >
            <p
              style={{
                fontSize: "1rem",

                lineHeight: 1.9,

                color: THEME.muted,
              }}
            >
              A collection of experiments, ideas, and things I built while
              trying to understand systems a little better.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
