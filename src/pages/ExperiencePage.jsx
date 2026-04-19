import React, { useState } from "react";
import NavBar from "../components/NavBar";
import PageLayout from "../components/PageLayout";
import PageHeader from "../components/PageHeader";
import PageFooter from "../components/PageFooter";
 
// --- Data and helper components ---
const PHASE_COLORS = { Academia: "#a8c4b8", Industry: "#c4a8c8" };
const EXPERIENCES = [
   {
    role: "Software Engineer",
    company: "PayPal",
    location: "Chennai, India",
    period: "Jul 2025 — Present",
    type: "Industry",
    color: "#c4a8c8",
    skills: ["Python", "Airflow", "CI/CD", "Cross-functional Collaboration"],
    bullets: [
      "",
    ],
  },
  {
    role: "Intern",
    company: "PayPal",
    location: "Hyderabad, India",
    period: "May 2024 — Aug 2024",
    type: "Industry",
    color: "#c4a8c8",
    skills: ["Python", "RAG", ],
    bullets: [
      " Developed a chatbot to help employees identify similar issues",
      " Improved the chatbot’s performance by integrating context-aware capabilities of PayPal’s internal Large Language Model, reducing hallucinations and delivering more accurate solutions.",
      " Worked as a full-stack developer, building the UI using React and implementing REST-based APIs using Java."
    ],
  },
  {
    role: "Intern",
    company: "InSyncAI",
    location: "Remote",
    period: "Jun 2023 — Aug 2023",
    type: "Industry",
    color: "#c4a8c8",
    skills: ["Web Scraping", "Javascript"],
    bullets: [
      " Built web crawlers to solve data acquisition challenges.",
      " Tested the BrightData platform for seamless integration with the company’s data extraction pipeline.",
      " Extracted data utilizing sitemaps for comprehensive data collection."
    ],
  },
  {
    role: "Undergraduate",
    company: "National Institute of Technology Karnataka, Surathkal",
    location: "Surathkal, India",
    period: "2021 — 2025",
    type: "Academia",
    color: "#a8c4b8",
    skills: [
      "Machine Learning",
      "LaTeX",
      "MATLAB",
      "Grant Writing",
      "Mild Despair",
    ],
    bullets: [
      " Built web crawlers to solve data acquisition challenges for an India-based startup.",
      " Tested the BrightData platform for seamless integration with the company’s data extraction pipeline.",
      " Extracted data utilizing sitemaps for comprehensive data collection."
    ],
  },
];

function PhaseLabel({ type }) {
  return (
    <div
      style={{
        fontFamily: "'Courier New', monospace",
        fontSize: "0.55rem",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#f0ebe0",
        background: "#2c2416",
        padding: "3px 10px",
        display: "inline-block",
      }}
    >
      {type}
    </div>
  );
}

function ExperienceCard({
  exp,
  index,
  active,
  onClick,
  showPhaseLabel,
  isLast,
}) {
  return (
    <div style={{ display: "flex", gap: 0 }}>
      {/* Timeline spine */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 28,
          flexShrink: 0,
        }}
      >
        {/* Dot */}
        <div
          style={{
            width: 13,
            height: 13,
            borderRadius: "50%",
            background: active ? "#2c2416" : "#f0ebe0",
            border: "2px solid #2c2416",
            flexShrink: 0,
            boxShadow: active ? `0 0 0 3px ${exp.color}` : "none",
            transition: "all 0.25s",
            marginTop: showPhaseLabel ? 28 : 4,
          }}
        />
        {!isLast && (
          <div
            style={{
              flex: 1,
              width: "1.5px",
              background: "rgba(44,36,22,0.2)",
              marginTop: 4,
            }}
          />
        )}
      </div>
      {/* Right side */}
      <div style={{ flex: 1, marginLeft: 18, marginBottom: 28 }}>
        {/* Phase label above card */}
        {showPhaseLabel && (
          <div style={{ marginBottom: 10 }}>
            <PhaseLabel type={exp.type} />
          </div>
        )}
        {/* Card */}
        <div
          onClick={onClick}
          style={{
            border: `2px solid ${active ? "#2c2416" : "rgba(44,36,22,0.22)"}`,
            background: active ? "#faf7f0" : "rgba(250,247,240,0.5)",
            boxShadow: active ? "4px 4px 0 #2c2416" : "none",
            cursor: "pointer",
            transition: "all 0.25s ease",
            overflow: "hidden",
          }}
        >
          {/* Color bar */}
          <div
            style={{
              height: 6,
              background: exp.color,
              borderBottom: "2px solid #2c2416",
            }}
          />
          {/* Header */}
          <div style={{ padding: "16px 20px 14px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 10,
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "'Georgia',serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#2c2416",
                    margin: 0,
                    letterSpacing: "0.02em",
                  }}
                >
                  {exp.role}
                </h3>
                <div
                  style={{
                    fontFamily: "'Georgia',serif",
                    fontStyle: "italic",
                    fontSize: "0.82rem",
                    color: "#7a6a54",
                    marginTop: 3,
                  }}
                >
                  {exp.company}
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div
                  style={{
                    fontFamily: "'Courier New',monospace",
                    fontSize: "0.6rem",
                    color: "#2c2416",
                    letterSpacing: "0.1em",
                    fontWeight: 700,
                  }}
                >
                  {exp.period}
                </div>
                <div
                  style={{
                    fontFamily: "'Courier New',monospace",
                    fontSize: "0.55rem",
                    color: "#9a8a74",
                    letterSpacing: "0.08em",
                    marginTop: 2,
                  }}
                >
                  {exp.location}
                </div>
              </div>
            </div>
            {/* Skills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {exp.skills.map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: "'Courier New',monospace",
                    fontSize: "0.53rem",
                    letterSpacing: "0.07em",
                    color: "#2c2416",
                    border: "1.5px solid rgba(44,36,22,0.2)",
                    background: exp.color + "44",
                    padding: "2px 8px",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          {/* Expandable bullets */}
          <div
            style={{
              maxHeight: active ? 300 : 0,
              overflow: "hidden",
              transition: "max-height 0.35s ease",
            }}
          >
            <div
              style={{
                borderTop: "1.5px solid rgba(44,36,22,0.15)",
                padding: "14px 20px 18px",
              }}
            >
              {exp.bullets.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 10,
                    marginBottom: i < exp.bullets.length - 1 ? 10 : 0,
                  }}
                >
                  <span
                    style={{
                      color: "#c49a2c",
                      flexShrink: 0,
                      fontSize: "0.75rem",
                      marginTop: 1,
                    }}
                  >
                    §
                  </span>
                  <p
                    style={{
                      fontFamily: "'Georgia',serif",
                      fontSize: "0.82rem",
                      color: "#4a3c2c",
                      lineHeight: 1.75,
                      margin: 0,
                    }}
                  >
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



export default function ExperiencePage() {
  const [activeIndex, setActiveIndex] = useState(null);
  return (
    <>
      <NavBar />
      <PageLayout>
        <PageHeader title="Experience" />
        {/* Phase legend */}
        <div style={{ display: "flex", gap: 16, marginBottom: 36 }}>
          {Object.keys(PHASE_COLORS).map((phase) => (
            <div
              key={phase}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  background: PHASE_COLORS[phase],
                  border: "1.5px solid #2c2416",
                }}
              />
              <span
                style={{
                  fontFamily: "'Courier New',monospace",
                  fontSize: "0.58rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#7a6a54",
                }}
              >
                {phase}
              </span>
            </div>
          ))}
        </div>
        {/* Timeline */}
        <div>
          {EXPERIENCES.map((exp, i) => {
            const showPhaseLabel =
              i === 0 || exp.type !== EXPERIENCES[i - 1].type;
            return (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                index={i}
                active={activeIndex === i}
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                showPhaseLabel={showPhaseLabel}
                isLast={i === EXPERIENCES.length - 1}
              />
            );
          })}
        </div>
        <PageFooter />
      </PageLayout>
    </>
  );
}
