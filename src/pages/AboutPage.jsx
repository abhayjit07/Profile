import React from "react";
import { useState, useCallback } from "react";
import NavBar from "../components/NavBar";

const SKILLS = [
  { icon: "◈", title: "Systems Engineering", desc: "Low-level architecture, OS kernels, embedded systems, hardware-software co-design.", tags: ["C/C++", "RISC-V", "Linux", "RTOS"] },
  { icon: "◉", title: "AI / ML Research", desc: "Deep learning, reinforcement learning, computer vision, and cutting-edge model architectures.", tags: ["PyTorch", "Transformers", "CUDA", "JAX"] },
  { icon: "◈", title: "Full-Stack Dev", desc: "Scalable distributed systems, cloud-native apps, and modern frontend frameworks.", tags: ["React", "Node", "K8s", "Rust"] },
  { icon: "◉", title: "Security & Cryptography", desc: "Threat modeling, zero-knowledge proofs, penetration testing, and secure protocol design.", tags: ["ZK-SNARKs", "Formal Verification", "Red Team"] },
];

function SkillCard({ skill }) {
  const [hover, setHover] = React.useState(false);
  return (

    
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        flex: "1 1 220px",
        border: `1px solid ${hover ? "rgba(0,255,65,0.4)" : "rgba(0,255,65,0.1)"}`,
        background: hover ? "rgba(0,255,65,0.04)" : "rgba(0,0,0,0.4)",
        padding: "32px 24px", transition: "all 0.3s",
        cursor: "default", position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ position:"absolute",top:0,left:0,width:20,height:20,borderTop:"2px solid #00ff41",borderLeft:"2px solid #00ff41",opacity:hover?1:0.3,transition:"opacity 0.3s" }}/>
      <div style={{ position:"absolute",bottom:0,right:0,width:20,height:20,borderBottom:"2px solid #00ff41",borderRight:"2px solid #00ff41",opacity:hover?1:0.3,transition:"opacity 0.3s" }}/>
      <div style={{ fontFamily:"'Share Tech Mono', monospace",fontSize:"1.8rem",color:"#00ff41",marginBottom:"12px",textShadow:hover?"0 0 15px rgba(0,255,65,0.6)":"none",transition:"text-shadow 0.3s" }}>{skill.icon}</div>
      <h3 style={{ fontFamily:"'Share Tech Mono', monospace",color:"#00ff41",fontSize:"0.9rem",letterSpacing:"0.1em",margin:"0 0 12px 0",textTransform:"uppercase" }}>{skill.title}</h3>
      <p style={{ fontFamily:"'Share Tech Mono', monospace",color:"#4a7c59",fontSize:"0.75rem",lineHeight:"1.8",margin:"0 0 20px 0" }}>{skill.desc}</p>
      <div style={{ display:"flex",flexWrap:"wrap",gap:"6px" }}>
        {skill.tags.map((t) => (
          <span key={t} style={{ fontFamily:"'Share Tech Mono', monospace",fontSize:"0.6rem",color:"#00ff41",border:"1px solid rgba(0,255,65,0.3)",padding:"2px 8px",letterSpacing:"0.1em" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}


// ─── Stats Bar ────────────────────────────────────────────────────────────────
const STATS = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Shipped", value: "30+" },
  { label: "Papers Published", value: "12" },
  { label: "Cups of Coffee", value: "∞" },
];

function StatsBar() {
  return (
    <div style={{
      position: "relative", zIndex: 1,
      background: "rgba(0,255,65,0.03)",
      borderTop: "1px solid rgba(0,255,65,0.1)",
      borderBottom: "1px solid rgba(0,255,65,0.1)",
      display: "flex", justifyContent: "center", flexWrap: "wrap",
    }}>
      {STATS.map((s, i) => (
        <div key={i} style={{
          padding: "32px 48px", textAlign: "center",
          borderRight: i < STATS.length - 1 ? "1px solid rgba(0,255,65,0.1)" : "none",
          flex: "1 1 160px",
        }}>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "2rem", color: "#00ff41",
            textShadow: "0 0 15px rgba(0,255,65,0.4)", marginBottom: "6px",
          }}>{s.value}</div>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "0.65rem", color: "#4a7c59",
            letterSpacing: "0.2em", textTransform: "uppercase",
          }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}


export default function AboutPage() {
    const [activeSection, setActiveSection] = useState("home");
    const onNav = useCallback((section) => {
      setActiveSection(section);
      console.log("Navigate to:", section);
    }, []);
  
  return (
    <>
      <NavBar activeSection={activeSection} onNav={onNav} />
      <StatsBar />
      <div style={{ position:"relative",zIndex:1,padding:"80px 48px",maxWidth:"1100px",margin:"0 auto" }}>
        <div style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.7rem",letterSpacing:"0.3em",marginBottom:"8px" }}>&gt; CAPABILITIES.sys</div>
        <h2 style={{ fontFamily:"'Share Tech Mono', monospace",color:"#00ff41",fontSize:"clamp(1.5rem, 4vw, 2.5rem)",fontWeight:400,margin:"0 0 48px 0",textShadow:"0 0 20px rgba(0,255,65,0.3)" }}>Core Capabilities</h2>
        <div style={{ display:"flex",gap:"1px",background:"rgba(0,255,65,0.08)",flexWrap:"wrap" }}>
          {SKILLS.map((s, i) => <SkillCard key={i} skill={s} />)}
        </div>
      </div>
    </>
  );
}
