
import MatrixRain from "../components/MatrixRain";
import { useState, useEffect, useCallback} from "react";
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

      </div>
    </section>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [activeSection, setActiveSection] = useState("home");

  const onNav = useCallback((section) => {
    setActiveSection(section);
    console.log("Navigate to:", section);
  }, []);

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

        <footer style={{
          position:"relative",zIndex:1,
          borderTop:"1px solid rgba(0,255,65,0.1)",
          padding:"24px 48px",
          display:"flex",justifyContent:"space-between",
          alignItems:"center",flexWrap:"wrap",gap:"16px",
        }}>
          <span style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.65rem",letterSpacing:"0.15em" }}>© 2026 &nbsp;·&nbsp; CONSTRUCTED IN THE MATRIX</span>
          <span style={{ fontFamily:"'Share Tech Mono', monospace",color:"#2a4d33",fontSize:"0.65rem",letterSpacing:"0.15em" }}>"WAKE UP, NEO…"</span>
        </footer>
      </main>
    </>
  );
}