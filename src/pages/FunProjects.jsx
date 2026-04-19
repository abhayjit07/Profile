import React from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import PageLayout from "../components/PageLayout";
import PageHeader from "../components/PageHeader";
import PageFooter from "../components/PageFooter";

const CLASSIFIED_PROJECTS = [
  {
    id: "CLF-Α01",
    clearance: "EYES ONLY",
    title: "Blog",
    subtitle: "[REDACTED]",
    desc: "You have travelled far neo, mayve this is the oracle you were looking for",
    stack: ["Python", "GPT-4", "Ghidra", "LLVM"],
    year: "2026",
    status: "ARCHIVED",
    color: "#e8c4a0",
  },
  {
    id: "CLF-Α02",
    clearance: "CLASSIFIED",
    title: "Project Donut",
    subtitle: "This donut finally spins after making my head spin for ages",
    desc: "Who said donuts were sweet? Making this donut took me for ever. ",
    stack: ["Maths", "Patience", "Coffee", "JavaScript"],
    year: "2026",
    status: "SUSPENDED",
    color: "#a8c4b8",
  },
];


function ProjectCard({ project, index }) {
  const [hovered, setHovered] = React.useState(false);
  const isDonut = project.title === "Project Donut";
  const cardContent = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#f5f0e8",
        border: "3px solid #2c2416",
        position: "relative",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "8px 8px 0px #2c2416" : "4px 4px 0px #2c2416",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        height: "420px",
        cursor: isDonut ? "pointer" : undefined,
        textDecoration: "none",
      }}
    >
      {/* Colored top bar */}
      <div
        style={{
          background: project.color,
          height: "8px",
          borderBottom: "2px solid #2c2416",
        }}
      />

      {/* Card body */}
      <div
        style={{
          padding: "24px 22px 20px",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* ID + Year row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Courier New', monospace",
            fontSize: "0.62rem",
            color: "#7a6a54",
            letterSpacing: "0.12em",
          }}
        >
          <span>{project.id}</span>
          <span>{project.year}</span>
        </div>

        {/* Title block — symmetrically centered */}
        <div
          style={{
            textAlign: "center",
            borderTop: "1.5px solid #2c2416",
            borderBottom: "1.5px solid #2c2416",
            padding: "14px 0",
          }}
        >
          <div
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "0.62rem",
              color: "#7a6a54",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginBottom: "6px",
            }}
          >
            {project.subtitle}
          </div>
          <h3
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "#2c2416",
              letterSpacing: "0.06em",
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            {project.title}
          </h3>
        </div>
        {/* Description */}
        <p
          style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "0.75rem",
            color: "#4a3c2c",
            lineHeight: 1.85,
            textAlign: "center",
            flexGrow: 1,
            margin: 0,
          }}
        >
          {project.desc}
        </p>
        {/* Decorative divider */}
        <div
          style={{
            textAlign: "center",
            color: "#b0a090",
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
          }}
        >
          · · · · ·
        </div>
        {/* Stack tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            justifyContent: "center",
          }}
        >
          {project.stack.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'Courier New', monospace",
                fontSize: "0.58rem",
                color: "#2c2416",
                border: "1.5px solid #2c2416",
                background: project.color + "55",
                padding: "2px 9px",
                letterSpacing: "0.08em",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          background: "#ece7db",
          borderTop: "2px solid #2c2416",
          padding: "8px 16px",
          textAlign: "center",
          fontFamily: "'Courier New', monospace",
          fontSize: "0.55rem",
          color: hovered ? "#2c2416" : "#9a8a74",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          transition: "color 0.2s",
        }}
      >
        Access Restricted →
      </div>
    </div>
  );
  return isDonut ? (
    <Link
      to="/FunProjects/donut"
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
        height: "100%",
      }}
    >
      {cardContent}
    </Link>
  ) : (
    cardContent
  );
}

export default function FunProjects() {
  return (
    <>
      <NavBar />
      <PageLayout>
        <PageHeader title="Fun & Classified Projects" />
        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "28px",
            marginBottom: "60px",
          }}
        >
          {CLASSIFIED_PROJECTS.map((p, i) => (
            <div key={p.id}>
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
        <PageFooter />
      </PageLayout>
    </>
  );
}
