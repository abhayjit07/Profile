import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CLASSIFIED_PROJECTS = [
  {
    id: "CLF-Ω01", clearance: "EYES ONLY",
    title: "Blog",
    subtitle: "[REDACTED]",
    desc: "You have travelled far neo, mayve this is the oracle you were looking for",
    stack: ["Python", "GPT-4", "Ghidra", "LLVM"],
    year: "2026", status: "ARCHIVED",
    color: "#e8c4a0",
  },
  {
    id: "CLF-Ω02", clearance: "CLASSIFIED",
    title: "Project Donut",
    subtitle: "This donut finally spins after making my head spin for ages",
    desc: "Who said donuts were sweet? Making this donut took me for ever. ",
    stack: ["Maths", "Patience", "Coffee", "JavaScript"],
    year: "2026", status: "SUSPENDED",
    color: "#a8c4b8",
  },
  {
    id: "CLF-Ω03", clearance: "TOP SECRET",
    title: "MORPHEUS-NET",
    subtitle: "Dreamstate Diffusion",
    desc: "Latent diffusion model trained exclusively on EEG signals during REM sleep. Reconstructs visual imagery from brain signals with 61% coherence.",
    stack: ["PyTorch", "EEG-lib", "CUDA", "NumPy"],
    year: "2026", status: "ACTIVE",
    color: "#c4a8c8",
  },
  {
    id: "CLF-Ω04", clearance: "CLASSIFIED",
    title: "ShadowFS",
    subtitle: "Steganographic File System",
    desc: "Plausibly deniable file system that hides encrypted volumes inside JPEG noise. Undetectable by current forensic tools.",
    stack: ["C", "FUSE", "libgcrypt", "Python"],
    year: "2023", status: "DEPLOYED",
    color: "#c4b8a0",
  },
];

const STATUS_CONFIG = {
  DEPLOYED:  { label: "Deployed",  bg: "#4a7c5e", text: "#f0ede4" },
  SUSPENDED: { label: "Suspended", bg: "#c49a2c", text: "#fffbe8" },
  ACTIVE:    { label: "Active",    bg: "#2c2416", text: "#f0ede4" },
  ARCHIVED:  { label: "Archived",  bg: "#b0a090", text: "#fffbe8" },
};

const CLEARANCE_CONFIG = {
  "EYES ONLY": { bg: "#c49a2c", text: "#fffbe8" },
  "CLASSIFIED": { bg: "#a8c4b8", text: "#2c2416" },
  "TOP SECRET": { bg: "#c4a8c8", text: "#2c2416" },
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const status = STATUS_CONFIG[project.status] || STATUS_CONFIG.ACTIVE;
  const clearance = CLEARANCE_CONFIG[project.clearance];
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
          boxShadow: hovered
            ? "8px 8px 0px #2c2416"
            : "4px 4px 0px #2c2416",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          height: "420px",
          cursor: isDonut ? "pointer" : undefined,
          textDecoration: "none"
        }}
      >
        {/* Colored top bar */}
        <div style={{
          background: project.color,
          height: "8px",
          borderBottom: "2px solid #2c2416",
        }} />

        {/* Clearance banner */}
        <div style={{
          background: clearance.bg,
          color: clearance.text,
          fontFamily: "'Courier New', monospace",
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.25em",
          textAlign: "center",
          padding: "5px 12px",
          borderBottom: "2px solid #2c2416",
          textTransform: "uppercase",
        }}>
          ⚑ {project.clearance} ⚑
        </div>

        {/* Card body */}
        <div style={{ padding: "24px 22px 20px", flexGrow: 1, display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* ID + Year row */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Courier New', monospace",
            fontSize: "0.62rem",
            color: "#7a6a54",
            letterSpacing: "0.12em",
          }}>
            <span>{project.id}</span>
            <span>{project.year}</span>
          </div>

          {/* Title block — symmetrically centered */}
          <div style={{ textAlign: "center", borderTop: "1.5px solid #2c2416", borderBottom: "1.5px solid #2c2416", padding: "14px 0" }}>
            <div style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "0.62rem",
              color: "#7a6a54",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginBottom: "6px",
            }}>
              {project.subtitle}
            </div>
            <h3 style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "#2c2416",
              letterSpacing: "0.06em",
              margin: 0,
              lineHeight: 1.3,
            }}>
              {project.title}
            </h3>
          </div>
          {/* Status pill */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <span style={{
              background: status.bg,
              color: status.text,
              fontFamily: "'Courier New', monospace",
              fontSize: "0.55rem",
              letterSpacing: "0.2em",
              padding: "3px 12px",
              textTransform: "uppercase",
              border: "1.5px solid #2c2416",
            }}>
              {status.label}
            </span>
          </div>
          {/* Description */}
          <p style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "0.75rem",
            color: "#4a3c2c",
            lineHeight: 1.85,
            textAlign: "center",
            flexGrow: 1,
            margin: 0,
          }}>
            {project.desc}
          </p>
          {/* Decorative divider */}
          <div style={{ textAlign: "center", color: "#b0a090", fontSize: "0.7rem", letterSpacing: "0.3em" }}>
            · · · · ·
          </div>
          {/* Stack tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "center" }}>
            {project.stack.map(t => (
              <span key={t} style={{
                fontFamily: "'Courier New', monospace",
                fontSize: "0.58rem",
                color: "#2c2416",
                border: "1.5px solid #2c2416",
                background: project.color + "55",
                padding: "2px 9px",
                letterSpacing: "0.08em",
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{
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
        }}>
          Access Restricted →
        </div>
      </div>
    );
    return isDonut ? (
      <Link to="/FunProjects/donut" style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
        {cardContent}
      </Link>
    ) : cardContent;
}

export default function FunProjects() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
    document.documentElement.style.cssText = "width:100%;margin:0;padding:0;overflow-x:hidden;";
    document.body.style.cssText = "width:100%;margin:0;padding:0;overflow-x:hidden;";
  }, []);

  return (
    <div style={{
      background: "#f0ebe0",
      minHeight: "100vh",
      width: "100vw",
      maxWidth: "100vw",
      boxSizing: "border-box",
      margin: 0,
      padding: 0,
      fontFamily: "'Georgia', serif",
      overflowX: "hidden",
      backgroundImage: `
        repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(44,36,22,0.06) 39px, rgba(44,36,22,0.06) 40px),
        repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(44,36,22,0.06) 39px, rgba(44,36,22,0.06) 40px)
      `,
    }}>

      {/* Top rule */}
      <div style={{ height: "6px", background: "#2c2416" }} />
      <div style={{ height: "2px", background: "#c49a2c", marginTop: "4px" }} />

      <div style={{ width: "100%", boxSizing: "border-box", padding: "0 5vw 60px" }}>

        {/* Header */}
        <header style={{
          textAlign: "center",
          padding: "52px 0 44px",
          borderBottom: "2px solid #2c2416",
          marginBottom: "52px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "none" : "translateY(-16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}>
          <div style={{
            fontFamily: "'Courier New', monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.4em",
            color: "#7a6a54",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}>
            The Royal Archive of Experimental Endeavours
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", marginBottom: "16px" }}>
            <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
            <div style={{ fontSize: "1.1rem", color: "#c49a2c" }}>✦</div>
            <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
          </div>

          <h1 style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "2.8rem",
            fontWeight: 700,
            color: "#2c2416",
            margin: "0 0 8px",
            letterSpacing: "0.04em",
            lineHeight: 1.15,
          }}>
            Fun &amp; Classified Projects
          </h1>

          <div style={{
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            fontSize: "0.85rem",
            color: "#7a6a54",
            letterSpacing: "0.06em",
          }}>
            "Each one more peculiar than the last."
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", marginTop: "16px" }}>
            <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
            <div style={{ fontSize: "1.1rem", color: "#c49a2c" }}>✦</div>
            <div style={{ height: "1px", background: "#2c2416", width: "60px" }} />
          </div>
        </header>

        {/* Metadata row */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
          fontFamily: "'Courier New', monospace",
          fontSize: "0.62rem",
          color: "#7a6a54",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.6s ease 0.2s",
        }}>
          <span>Vol. IV — Projects Dossier</span>
          <span>Clearance Required: Level 3+</span>
          <span>Catalogued: {new Date().getFullYear()}</span>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "28px",
          marginBottom: "60px",
        }}>
          {CLASSIFIED_PROJECTS.map((p, i) => (
            <div key={p.id} style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(24px)",
              transition: `opacity 0.5s ease ${i * 100 + 300}ms, transform 0.5s ease ${i * 100 + 300}ms`,
            }}>
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer style={{
          borderTop: "2px solid #2c2416",
          paddingTop: "28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'Courier New', monospace",
          fontSize: "0.6rem",
          color: "#9a8a74",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}>
          <span>Property of The Archive</span>
          <span>✦ Do Not Duplicate ✦</span>
          <span>All Rights Withheld</span>
        </footer>
      </div>

      {/* Bottom rule */}
      <div style={{ height: "2px", background: "#c49a2c" }} />
      <div style={{ height: "6px", background: "#2c2416" }} />
    </div>
  );
}