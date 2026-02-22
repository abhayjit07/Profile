
import MatrixRain from "../components/MatrixRain";
import { useState, useEffect, useCallback, useRef } from "react";
import NavBar from "../components/NavBar";

// ─── Glitch Text ──────────────────────────────────────────────────────────────
function GlitchText({ text }) {
  return <span className="glitch" data-text={text}>{text}</span>;
}

// ─── Typed Line ───────────────────────────────────────────────────────────────
function TypedLine({ text, delay = 0, speed = 40, onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
          onDone && onDone();
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay, speed]);

  return (
    <span>
      {displayed}
      {!done && <span className="cursor">█</span>}
    </span>
  );
}

// ─── Matrix Button ────────────────────────────────────────────────────────────
function MatrixButton({ children, onClick, variant = "primary" }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-block",
        padding: "12px 32px",
        border: `1px solid ${variant === "primary" ? "#00ff41" : "#008f11"}`,
        background: hover
          ? variant === "primary" ? "rgba(0,255,65,0.15)" : "rgba(0,143,17,0.1)"
          : "transparent",
        color: variant === "primary" ? "#00ff41" : "#008f11",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "0.85rem", letterSpacing: "0.15em",
        textTransform: "uppercase", cursor: "pointer",
        transition: "all 0.2s", outline: "none",
        boxShadow: hover ? "0 0 20px rgba(0,255,65,0.3)" : "none",
      }}
    >
      {children}
    </button>
  );
}

// ─── PILL CHOICE MODAL ────────────────────────────────────────────────────────
function PillChoiceModal({ onClose, onRedPill, onBluePill }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,0.92)",
        backdropFilter: "blur(4px)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.4s ease",
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "580px", width: "90%",
          border: "1px solid rgba(0,255,65,0.2)",
          background: "rgba(0,0,0,0.97)",
          padding: "56px 48px",
          textAlign: "center",
          position: "relative",
          transform: visible ? "translateY(0)" : "translateY(28px)",
          transition: "transform 0.5s ease",
        }}
      >
        {/* Corner brackets */}
        <div style={{ position:"absolute",top:0,left:0,width:22,height:22,borderTop:"1px solid #00ff41",borderLeft:"1px solid #00ff41",opacity:0.5 }}/>
        <div style={{ position:"absolute",top:0,right:0,width:22,height:22,borderTop:"1px solid #00ff41",borderRight:"1px solid #00ff41",opacity:0.5 }}/>
        <div style={{ position:"absolute",bottom:0,left:0,width:22,height:22,borderBottom:"1px solid #00ff41",borderLeft:"1px solid #00ff41",opacity:0.5 }}/>
        <div style={{ position:"absolute",bottom:0,right:0,width:22,height:22,borderBottom:"1px solid #00ff41",borderRight:"1px solid #00ff41",opacity:0.5 }}/>

        <p style={{
          fontFamily: "'Share Tech Mono', monospace",
          color: "#2a4d33", fontSize: "0.65rem",
          letterSpacing: "0.3em", marginBottom: "28px",
          textTransform: "uppercase",
        }}>
          &gt; MORPHEUS_PROTOCOL.exe
        </p>

        <h2 style={{
          fontFamily: "'Share Tech Mono', monospace",
          color: "#00ff41", fontSize: "1.5rem",
          fontWeight: 400, lineHeight: 1.5,
          marginBottom: "20px",
          textShadow: "0 0 20px rgba(0,255,65,0.4)",
        }}>
          "This is your last chance."
        </h2>

        <p style={{
          fontFamily: "'Share Tech Mono', monospace",
          color: "#4a7c59", fontSize: "0.82rem",
          lineHeight: 2.1, marginBottom: "52px",
        }}>
          After this, there is no turning back.<br />
          You take the{" "}
          <span style={{ color: "#60a5fa", textShadow: "0 0 8px rgba(59,130,246,0.5)" }}>blue pill</span>
          {" "}— the story ends.<br />
          You take the{" "}
          <span style={{ color: "#f87171", textShadow: "0 0 8px rgba(248,113,113,0.5)" }}>red pill</span>
          {" "}— you stay in Wonderland,<br />
          and I show you how deep the rabbit hole goes.
        </p>

        {/* The Pills */}
        <div style={{
          display: "flex", gap: "64px",
          justifyContent: "center", alignItems: "flex-end",
          flexWrap: "wrap",
        }}>
          <BluePillButton onClick={onBluePill} />
          <RedPillButton onClick={onRedPill} />
        </div>

        <p style={{
          fontFamily: "'Share Tech Mono', monospace",
          color: "#1a2e1e", fontSize: "0.6rem",
          letterSpacing: "0.15em", marginTop: "36px",
        }}>
          Remember — all I'm offering is the truth. Nothing more.
        </p>
      </div>
    </div>
  );
}

function PillBase({ color1, color2, color3, glowColor, labelColor, glowColorHover, label, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "none", border: "none", cursor: "pointer",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "16px",
        transform: hover ? "translateY(-6px) scale(1.05)" : "translateY(0) scale(1)",
        transition: "transform 0.25s ease",
      }}
    >
      {/* Pill body */}
      <div style={{
        width: "30px", height: "78px",
        borderRadius: "15px",
        background: hover
          ? `radial-gradient(ellipse at 35% 25%, ${color1}, ${color2}, ${color3})`
          : `radial-gradient(ellipse at 35% 25%, ${color2}, ${color3}, #000)`,
        boxShadow: hover
          ? `0 0 35px ${glowColorHover}, 0 0 70px ${glowColor}, inset 0 2px 0 rgba(255,255,255,0.2)`
          : `0 0 14px ${glowColor}, inset 0 1px 0 rgba(255,255,255,0.1)`,
        transition: "all 0.3s",
        position: "relative", overflow: "hidden",
      }}>
        {/* Top shine */}
        <div style={{
          position: "absolute", top: 7, left: 7,
          width: 9, height: 22, borderRadius: 5,
          background: "rgba(255,255,255,0.18)",
          transform: "rotate(-12deg)",
        }}/>
        {/* Bottom reflection */}
        <div style={{
          position: "absolute", bottom: 8, right: 6,
          width: 6, height: 14, borderRadius: 3,
          background: "rgba(255,255,255,0.07)",
        }}/>
      </div>
      <span style={{
        fontFamily: "'Share Tech Mono', monospace",
        color: hover ? labelColor : "#2a4d33",
        fontSize: "0.68rem", letterSpacing: "0.18em",
        textTransform: "uppercase",
        textShadow: hover ? `0 0 12px ${glowColorHover}` : "none",
        transition: "all 0.25s",
      }}>
        {label}
      </span>
    </button>
  );
}

function RedPillButton({ onClick }) {
  return (
    <PillBase
      onClick={onClick}
      color1="#ff9999" color2="#cc2222" color3="#5a0000"
      glowColor="rgba(200,0,0,0.35)" glowColorHover="rgba(255,80,80,0.75)"
      labelColor="#f87171"
      label="Red Pill"
    />
  );
}

function BluePillButton({ onClick }) {
  return (
    <PillBase
      onClick={onClick}
      color1="#93c5fd" color2="#2563eb" color3="#0f2060"
      glowColor="rgba(37,99,235,0.35)" glowColorHover="rgba(96,165,250,0.75)"
      labelColor="#60a5fa"
      label="Blue Pill"
    />
  );
}

// ─── BLUE PILL SEQUENCE ───────────────────────────────────────────────────────
const BLUE_LINES = [
  { text: "You take the blue pill...", color: "#60a5fa" },
  { text: "The story ends.", color: "#3b82f6" },
  { text: "You wake up in your bed...", color: "#93c5fd" },
  { text: "...and believe whatever you want to believe.", color: "#4a7c59" },
];

function BluePillSequence({ onDone }) {
  const [phase, setPhase] = useState("fade-in");
  const [linesDone, setLinesDone] = useState(0);

  useEffect(() => {
    if (phase === "fade-in") {
      const t = setTimeout(() => setPhase("text"), 600);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
    if (linesDone >= BLUE_LINES.length) {
      const t = setTimeout(() => setPhase("fade-out"), 2000);
      return () => clearTimeout(t);
    }
  }, [linesDone]);

  useEffect(() => {
    if (phase === "fade-out") {
      const t = setTimeout(() => onDone(), 1400);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "#000",
      opacity: phase === "fade-out" ? 0 : 1,
      transition: phase === "fade-out" ? "opacity 1.4s ease" : "opacity 0.6s ease",
    }}>
      {/* Pulsing blue orb */}
      <div style={{
        width: 100, height: 100, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)",
        boxShadow: "0 0 60px rgba(59,130,246,0.5), 0 0 120px rgba(59,130,246,0.15)",
        marginBottom: "52px",
        animation: "pulse-blue 2s ease-in-out infinite",
      }}/>

      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        textAlign: "center",
        maxWidth: "520px",
        padding: "0 24px",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
      }}>
        {phase === "text" && BLUE_LINES.map((line, i) => (
          <div
            key={i}
            style={{
              fontSize: i === 3 ? "0.9rem" : "1.15rem",
              color: line.color,
              opacity: linesDone >= i ? 1 : 0,
              letterSpacing: "0.08em",
              lineHeight: 1.6,
              transition: "opacity 0.3s",
            }}
          >
            {linesDone >= i && (
              <TypedLine
                text={line.text}
                speed={50}
                onDone={() => setLinesDone((n) => Math.max(n, i + 1))}
              />
            )}
          </div>
        ))}
      </div>

      {/* Separator line that appears at end */}
      {linesDone >= BLUE_LINES.length && (
        <div style={{
          marginTop: "40px",
          width: "200px", height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)",
          animation: "fade-in-line 0.8s ease",
        }}/>
      )}
    </div>
  );
}

// ─── Nav Bar ─────────────────────────────────────────────────────────────────

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection({ onOpenPillModal }) {
  const [phase, setPhase] = useState(0);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center",
        textAlign: "center", position: "relative",
        zIndex: 1, padding: "0 24px",
      }}
    >
      {/* Boot sequence */}
      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        color: "#008f11", fontSize: "0.75rem",
        letterSpacing: "0.1em", marginBottom: "60px",
        lineHeight: "2", textAlign: "left",
        maxWidth: "500px", width: "100%",
      }}>
        {phase >= 0 && (
          <div><TypedLine text="> SYSTEM BOOT... OK" delay={300} speed={30} onDone={() => setPhase(1)} /></div>
        )}
        {phase >= 1 && (
          <div><TypedLine text="> LOADING PORTFOLIO_NODE v3.0" delay={0} speed={30} onDone={() => setPhase(2)} /></div>
        )}
        {phase >= 2 && (
          <div><TypedLine text="> DECRYPTION COMPLETE. WELCOME, NEO." delay={0} speed={30} onDone={() => setPhase(3)} /></div>
        )}
      </div>

      {/* Main title */}
      <div style={{
        opacity: phase >= 3 ? 1 : 0,
        transform: phase >= 3 ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s ease",
      }}>
        <h1 style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "clamp(2.5rem, 8vw, 6rem)",
          fontWeight: 400, color: "#00ff41",
          textShadow: "0 0 30px rgba(0,255,65,0.5), 0 0 60px rgba(0,255,65,0.2)",
          letterSpacing: "0.05em", margin: "0 0 8px 0", lineHeight: 1.1,
        }}>
          <GlitchText text="ABHAYJIT SINGH GULATI" />
        </h1>

        <div style={{
          width: "100%", height: "1px",
          background: "linear-gradient(90deg, transparent, #00ff41, transparent)",
          margin: "20px 0",
          boxShadow: "0 0 10px rgba(0,255,65,0.4)",
        }} />

        <p style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "clamp(0.85rem, 2vw, 1.1rem)",
          color: "#4a7c59", letterSpacing: "0.25em",
          textTransform: "uppercase", margin: "0 0 12px 0",
        }}>
          Computer Engineer &nbsp;/&nbsp; Researcher &nbsp;/&nbsp; Enthusiast
        </p>

        <p style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "0.75rem", color: "#2a4d33",
          letterSpacing: "0.2em", margin: "0 0 48px 0",
        }}>
          "There is no spoon."
        </p>

        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
          {/* Opens the pill modal */}
          <MatrixButton onClick={onOpenPillModal} variant="primary">
            Take the Red Pill
          </MatrixButton>
          <MatrixButton onClick={() => {}} variant="secondary">
            View Projects
          </MatrixButton>
        </div>
      </div>
    </section>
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

// ─── Skill Cards ──────────────────────────────────────────────────────────────
const SKILLS = [
  { icon: "◈", title: "Systems Engineering", desc: "Low-level architecture, OS kernels, embedded systems, hardware-software co-design.", tags: ["C/C++", "RISC-V", "Linux", "RTOS"] },
  { icon: "◉", title: "AI / ML Research", desc: "Deep learning, reinforcement learning, computer vision, and cutting-edge model architectures.", tags: ["PyTorch", "Transformers", "CUDA", "JAX"] },
  { icon: "◈", title: "Full-Stack Dev", desc: "Scalable distributed systems, cloud-native apps, and modern frontend frameworks.", tags: ["React", "Node", "K8s", "Rust"] },
  { icon: "◉", title: "Security & Cryptography", desc: "Threat modeling, zero-knowledge proofs, penetration testing, and secure protocol design.", tags: ["ZK-SNARKs", "Formal Verification", "Red Team"] },
];

function SkillCard({ skill }) {
  const [hover, setHover] = useState(false);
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


// ─── CTA Section ─────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <div style={{ position:"relative",zIndex:1,padding:"80px 48px",textAlign:"center",borderTop:"1px solid rgba(0,255,65,0.1)" }}>
      <p style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.7rem",letterSpacing:"0.3em",marginBottom:"16px" }}>&gt; INITIATE_CONTACT.exe</p>
      <h2 style={{ fontFamily:"'Share Tech Mono', monospace",color:"#00ff41",fontSize:"clamp(1.5rem, 4vw, 2.8rem)",fontWeight:400,margin:"0 0 16px 0",textShadow:"0 0 25px rgba(0,255,65,0.4)" }}>Ready to build something extraordinary?</h2>
      <p style={{ fontFamily:"'Share Tech Mono', monospace",color:"#4a7c59",fontSize:"0.85rem",maxWidth:"480px",margin:"0 auto 40px",lineHeight:1.8 }}>The Matrix has you. Let's find a way out—together.</p>
      <MatrixButton variant="primary">Send Transmission →</MatrixButton>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [showPillModal, setShowPillModal] = useState(false);
  const [showBluePillSequence, setShowBluePillSequence] = useState(false);

  const onNav = useCallback((section) => {
    setActiveSection(section);
    console.log("Navigate to:", section);
  }, []);

  const handleRedPill = () => {
    setShowPillModal(false);
    // Smooth scroll to content below the hero
    setTimeout(() => {
      const target = document.getElementById("content-start");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  const handleBluePill = () => {
    setShowPillModal(false);
    setShowBluePillSequence(true);
  };

  const handleBluePillDone = () => {
    setShowBluePillSequence(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #000; color: #00ff41; overflow-x: hidden; }
        ::selection { background: rgba(0,255,65,0.3); color: #fff; }

        .glitch { position: relative; display: inline-block; }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        }
        .glitch::before {
          left: 2px; text-shadow: -1px 0 #ff00c1;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim 5s infinite linear alternate-reverse;
        }
        .glitch::after {
          left: -2px; text-shadow: -1px 0 #00fff9;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim2 5s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim {
          0%{clip:rect(2px,9999px,12px,0)} 10%{clip:rect(54px,9999px,98px,0)}
          20%{clip:rect(33px,9999px,44px,0)} 30%{clip:rect(0px,9999px,5px,0)}
          40%{clip:rect(80px,9999px,95px,0)} 50%{clip:rect(17px,9999px,30px,0)}
          60%{clip:rect(60px,9999px,70px,0)} 70%{clip:rect(42px,9999px,60px,0)}
          80%{clip:rect(10px,9999px,25px,0)} 90%{clip:rect(70px,9999px,90px,0)}
          100%{clip:rect(37px,9999px,50px,0)}
        }
        @keyframes glitch-anim2 {
          0%{clip:rect(65px,9999px,80px,0)} 10%{clip:rect(20px,9999px,35px,0)}
          20%{clip:rect(75px,9999px,90px,0)} 30%{clip:rect(5px,9999px,20px,0)}
          40%{clip:rect(45px,9999px,60px,0)} 50%{clip:rect(90px,9999px,100px,0)}
          60%{clip:rect(30px,9999px,50px,0)} 70%{clip:rect(55px,9999px,75px,0)}
          80%{clip:rect(15px,9999px,32px,0)} 90%{clip:rect(0px,9999px,15px,0)}
          100%{clip:rect(68px,9999px,82px,0)}
        }

        .cursor { animation: blink 0.8s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }

        .scroll-arrow {
          width: 12px; height: 12px;
          border-right: 1px solid #2a4d33;
          border-bottom: 1px solid #2a4d33;
          transform: rotate(45deg);
          animation: bounce 1.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: rotate(45deg) translateY(0); }
          50%       { transform: rotate(45deg) translateY(4px); }
        }

        @keyframes pulse-blue {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.1); }
        }

        body::after {
          content: '';
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px);
          pointer-events: none; z-index: 9999;
        }

        button { cursor: pointer; }
      `}</style>

      <MatrixRain opacity={0.6} />
      <NavBar activeSection={activeSection} onNav={onNav} />

      <main>
        <HeroSection onOpenPillModal={() => setShowPillModal(true)} />

        {/* Scroll anchor for red pill */}
        <div id="content-start" />

        <StatsBar />

        <div style={{ position:"relative",zIndex:1,padding:"80px 48px",maxWidth:"1100px",margin:"0 auto" }}>
          <div style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.7rem",letterSpacing:"0.3em",marginBottom:"8px" }}>&gt; CAPABILITIES.sys</div>
          <h2 style={{ fontFamily:"'Share Tech Mono', monospace",color:"#00ff41",fontSize:"clamp(1.5rem, 4vw, 2.5rem)",fontWeight:400,margin:"0 0 48px 0",textShadow:"0 0 20px rgba(0,255,65,0.3)" }}>Core Capabilities</h2>
          <div style={{ display:"flex",gap:"1px",background:"rgba(0,255,65,0.08)",flexWrap:"wrap" }}>
            {SKILLS.map((s, i) => <SkillCard key={i} skill={s} />)}
          </div>
        </div>

        

        <footer style={{
          position:"relative",zIndex:1,
          borderTop:"1px solid rgba(0,255,65,0.1)",
          padding:"24px 48px",
          display:"flex",justifyContent:"space-between",
          alignItems:"center",flexWrap:"wrap",gap:"16px",
        }}>
          <span style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.65rem",letterSpacing:"0.15em" }}>© 2025 &nbsp;·&nbsp; CONSTRUCTED IN THE MATRIX</span>
          <span style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.65rem",letterSpacing:"0.15em" }}>"WAKE UP, NEO…"</span>
        </footer>
      </main>

      {/* ── Pill Choice Modal ── */}
      {showPillModal && (
        <PillChoiceModal
          onClose={() => setShowPillModal(false)}
          onRedPill={handleRedPill}
          onBluePill={handleBluePill}
        />
      )}

      {/* ── Blue Pill Cinematic Sequence ── */}
      {showBluePillSequence && (
        <BluePillSequence onDone={handleBluePillDone} />
      )}
    </>
  );
}