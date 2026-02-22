import { useState, useEffect, useRef, useCallback } from "react";
import MatrixRain from "../components/MatrixRain";
import NavBar from "../components/NavBar";

// ─── Shared CSS ───────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #000; color: #00ff41; overflow-x: hidden; font-family: 'Share Tech Mono', monospace; }
  ::selection { background: rgba(0,255,65,0.3); color: #fff; }

  .glitch { position: relative; display: inline-block; }
  .glitch::before, .glitch::after {
    content: attr(data-text);
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  }
  .glitch::before {
    left: 2px; text-shadow: -1px 0 #ff00c1;
    animation: glitch-a 4s infinite linear alternate-reverse;
  }
  .glitch::after {
    left: -2px; text-shadow: -1px 0 #00fff9;
    animation: glitch-b 4s infinite linear alternate-reverse;
  }
  @keyframes glitch-a {
    0%{clip:rect(4px,9999px,14px,0)} 20%{clip:rect(60px,9999px,80px,0)}
    40%{clip:rect(20px,9999px,40px,0)} 60%{clip:rect(80px,9999px,100px,0)}
    80%{clip:rect(10px,9999px,30px,0)} 100%{clip:rect(50px,9999px,70px,0)}
  }
  @keyframes glitch-b {
    0%{clip:rect(70px,9999px,90px,0)} 20%{clip:rect(5px,9999px,25px,0)}
    40%{clip:rect(40px,9999px,60px,0)} 60%{clip:rect(15px,9999px,35px,0)}
    80%{clip:rect(55px,9999px,75px,0)} 100%{clip:rect(30px,9999px,50px,0)}
  }

  .glitch-hard::before { animation: glitch-a 0.4s infinite linear alternate-reverse; }
  .glitch-hard::after  { animation: glitch-b 0.4s infinite linear alternate-reverse; }

  .cursor { animation: blink 0.8s step-end infinite; }
  @keyframes blink { 50% { opacity: 0; } }

  @keyframes pulse-red {
    0%, 100% { opacity: 0.7; box-shadow: 0 0 40px rgba(220,0,0,0.5); }
    50%       { opacity: 1;   box-shadow: 0 0 80px rgba(220,0,0,0.8), 0 0 120px rgba(220,0,0,0.3); }
  }
  @keyframes pulse-green {
    0%, 100% { box-shadow: 0 0 20px rgba(0,255,65,0.2); }
    50%       { box-shadow: 0 0 40px rgba(0,255,65,0.5); }
  }
  @keyframes scanline {
    0%   { top: -100%; }
    100% { top: 100%; }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes card-in {
    from { opacity: 0; transform: translateY(20px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes flicker {
    0%,19%,21%,23%,25%,54%,56%,100% { opacity: 1; }
    20%,24%,55% { opacity: 0.4; }
  }
  @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes redpill-drop {
    0%   { transform: translateY(-60px) rotate(-15deg); opacity: 0; }
    60%  { transform: translateY(6px) rotate(3deg); opacity: 1; }
    100% { transform: translateY(0) rotate(0deg); opacity: 1; }
  }

  body::after {
    content: '';
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px);
    pointer-events: none; z-index: 9999;
  }
  button { cursor: pointer; font-family: 'Share Tech Mono', monospace; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #000; }
  ::-webkit-scrollbar-thumb { background: #008f11; }
`;

// ─── Typed Line ───────────────────────────────────────────────────────────────
function TypedLine({ text, speed = 35, delay = 0, onDone, style = {} }) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      let i = 0;
      const iv = setInterval(() => {
        setOut(text.slice(0, ++i));
        if (i >= text.length) { clearInterval(iv); setDone(true); onDone && onDone(); }
      }, speed);
      return () => clearInterval(iv);
    }, delay);
    return () => clearTimeout(t);
  }, [text, speed, delay]);
  return <span style={style}>{out}{!done && <span className="cursor">█</span>}</span>;
}

// ─── Pill Shape ───────────────────────────────────────────────────────────────
function Pill({ variant, onClick }) {
  const [hover, setHover] = useState(false);
  const isRed = variant === "red";
  const c1 = isRed ? "#ff9999" : "#93c5fd";
  const c2 = isRed ? "#cc2222" : "#2563eb";
  const c3 = isRed ? "#5a0000" : "#0f2060";
  const glow = isRed ? "rgba(220,30,30,0.8)" : "rgba(59,130,246,0.8)";
  const glowSoft = isRed ? "rgba(200,0,0,0.3)" : "rgba(37,99,235,0.3)";
  const label = isRed ? "Red Pill" : "Blue Pill";
  const labelColor = isRed ? "#f87171" : "#60a5fa";
  const sublabel = isRed ? "Access classified vault" : "Return to home";
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "none", border: "none", cursor: "pointer",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "14px",
        transform: hover ? "translateY(-8px) scale(1.08)" : "translateY(0) scale(1)",
        transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      <div style={{
        width: "32px", height: "84px", borderRadius: "16px",
        background: hover
          ? `radial-gradient(ellipse at 30% 20%, ${c1}, ${c2}, ${c3})`
          : `radial-gradient(ellipse at 30% 20%, ${c2}, ${c3}, #000)`,
        boxShadow: hover
          ? `0 0 40px ${glow}, 0 0 80px ${glowSoft}, inset 0 2px 0 rgba(255,255,255,0.25)`
          : `0 0 16px ${glowSoft}, inset 0 1px 0 rgba(255,255,255,0.12)`,
        transition: "all 0.3s",
        position: "relative", overflow: "hidden",
        animation: hover ? `redpill-drop 0.4s ease` : "none",
      }}>
        <div style={{ position: "absolute", top: 8, left: 8, width: 10, height: 24, borderRadius: 5, background: "rgba(255,255,255,0.18)", transform: "rotate(-12deg)" }} />
        <div style={{ position: "absolute", bottom: 9, right: 7, width: 6, height: 16, borderRadius: 3, background: "rgba(255,255,255,0.07)" }} />
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{
          fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase",
          color: hover ? labelColor : "#2a4d33",
          textShadow: hover ? `0 0 14px ${glow}` : "none",
          transition: "all 0.25s", marginBottom: "4px",
        }}>{label}</div>
        <div style={{
          fontSize: "0.58rem", letterSpacing: "0.1em",
          color: hover ? "#4a7c59" : "#1a2e1e",
          transition: "color 0.25s",
        }}>{sublabel}</div>
      </div>
    </button>
  );
}

// ─── Pill Modal ───────────────────────────────────────────────────────────────
function PillModal({ onClose, onRedPill, onBluePill }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 20); return () => clearTimeout(t); }, []);
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 800,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.93)", backdropFilter: "blur(6px)",
      opacity: vis ? 1 : 0, transition: "opacity 0.4s",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        maxWidth: "560px", width: "92%",
        border: "1px solid rgba(0,255,65,0.18)",
        background: "rgba(0,0,0,0.98)",
        padding: "52px 44px", textAlign: "center", position: "relative",
        transform: vis ? "translateY(0)" : "translateY(24px)",
        transition: "transform 0.5s",
      }}>
        {/* Corner brackets */}
        {[[0,0,"Top","Left"],[0,1,"Top","Right"],[1,0,"Bottom","Left"],[1,1,"Bottom","Right"]].map(([r,c,v,h],i) => (
          <div key={i} style={{
            position:"absolute",
            [v === "Top" ? "top" : "bottom"]: 0,
            [h === "Left" ? "left" : "right"]: 0,
            width:20, height:20,
            [`border${v}`]: "1px solid #00ff41",
            [`border${h}`]: "1px solid #00ff41",
            opacity: 0.5,
          }}/>
        ))}

        <p style={{ color: "#2a4d33", fontSize: "0.62rem", letterSpacing: "0.3em", marginBottom: "24px" }}>
          &gt; MORPHEUS_PROTOCOL.exe
        </p>
        <h2 style={{
          color: "#00ff41", fontSize: "1.4rem", fontWeight: 400,
          lineHeight: 1.6, marginBottom: "18px",
          textShadow: "0 0 20px rgba(0,255,65,0.4)",
        }}>
          "This is your last chance."
        </h2>
        <p style={{ color: "#4a7c59", fontSize: "0.8rem", lineHeight: 2.1, marginBottom: "48px" }}>
          After this, there is no turning back.<br />
          You take the <span style={{ color: "#60a5fa", textShadow: "0 0 8px rgba(59,130,246,0.5)" }}>blue pill</span> — you return home.<br />
          You take the <span style={{ color: "#f87171", textShadow: "0 0 8px rgba(248,113,113,0.5)" }}>red pill</span> — the vault opens,<br />
          and you see how deep this rabbit hole goes.
        </p>
        <div style={{ display: "flex", gap: "72px", justifyContent: "center", alignItems: "flex-end", flexWrap: "wrap" }}>
          <Pill variant="blue" onClick={onBluePill} />
          <Pill variant="red" onClick={onRedPill} />
        </div>
        <p style={{ color: "#1a2e1e", fontSize: "0.58rem", letterSpacing: "0.15em", marginTop: "32px" }}>
          Remember — all I'm offering is the truth. Nothing more.
        </p>
      </div>
    </div>
  );
}

// ─── Project Data ─────────────────────────────────────────────────────────────
const CATEGORIES = ["ALL", "AI / ML", "SYSTEMS", "WEB", "SECURITY"];

const PROJECTS = [
  {
    id: "PRJ-001", cat: "AI / ML", status: "DEPLOYED",
    title: "NeuralArchSearch",
    desc: "Differentiable NAS framework that reduces ImageNet search cost by 40×. Combines gradient-based optimization with hardware-aware pruning.",
    stack: ["PyTorch", "CUDA", "JAX", "Python"],
    year: "2024", lines: "12.4K", stars: "847",
    link: "#",
  },
  {
    id: "PRJ-002", cat: "SYSTEMS", status: "ACTIVE",
    title: "µKernel-RV",
    desc: "Formally verified micro-kernel targeting RISC-V heterogeneous multi-core systems. Proof obligations discharged via Isabelle/HOL.",
    stack: ["C", "RISC-V ASM", "Isabelle", "CMake"],
    year: "2023", lines: "38.2K", stars: "312",
    link: "#",
  },
  {
    id: "PRJ-003", cat: "SECURITY", status: "DEPLOYED",
    title: "ZK-Compiler",
    desc: "High-level constraint language that compiles to optimized R1CS circuits. Achieves 3× reduction in constraint count vs hand-written circuits.",
    stack: ["Rust", "circom", "snarkjs", "WASM"],
    year: "2024", lines: "9.1K", stars: "523",
    link: "#",
  },
  {
    id: "PRJ-004", cat: "WEB", status: "DEPLOYED",
    title: "DistributedOS Dashboard",
    desc: "Real-time observability platform for distributed OS cluster management. Sub-10ms WebSocket latency, Kubernetes-native.",
    stack: ["React", "Rust", "gRPC", "K8s"],
    year: "2024", lines: "21.7K", stars: "194",
    link: "#",
  },
  {
    id: "PRJ-005", cat: "AI / ML", status: "RESEARCH",
    title: "RL-Chip Placer",
    desc: "Reinforcement learning agent for VLSI chip floorplanning. Matches human expert performance on standard benchmarks in under 6 hours.",
    stack: ["PyTorch", "OpenAI Gym", "C++", "CUDA"],
    year: "2023", lines: "15.8K", stars: "430",
    link: "#",
  },
  {
    id: "PRJ-006", cat: "SECURITY", status: "ACTIVE",
    title: "FormalVerify-TLS",
    desc: "Automated formal verification of TLS 1.3 implementations using symbolic execution and model checking with ProVerif extensions.",
    stack: ["ProVerif", "Python", "C", "Tamarin"],
    year: "2023", lines: "6.4K", stars: "278",
    link: "#",
  },
  {
    id: "PRJ-007", cat: "SYSTEMS", status: "DEPLOYED",
    title: "RTOS-Scheduler",
    desc: "Hard real-time scheduler with formal worst-case execution time analysis. Deployed on 3 embedded products shipping to production.",
    stack: ["C", "ARM", "FreeRTOS", "Python"],
    year: "2022", lines: "8.9K", stars: "167",
    link: "#",
  },
  {
    id: "PRJ-008", cat: "WEB", status: "ACTIVE",
    title: "EdgeSync",
    desc: "CRDT-based collaborative state synchronization engine for edge-first web apps. Works fully offline, syncs on reconnect with zero conflicts.",
    stack: ["TypeScript", "Rust", "WASM", "IndexedDB"],
    year: "2024", lines: "17.3K", stars: "641",
    link: "#",
  },
];

// Classified vault projects (red pill only)
const CLASSIFIED_PROJECTS = [
  {
    id: "CLF-Ω01", clearance: "EYES ONLY",
    title: "[REDACTED] — Autonomous Exploit Synthesizer",
    desc: "Experimental LLM-guided system that generates proof-of-concept exploits from CVE descriptions. Never deployed. Research use only.",
    stack: ["Python", "GPT-4", "Ghidra", "LLVM"],
    year: "2024", status: "ARCHIVED",
  },
  {
    id: "CLF-Ω02", clearance: "CLASSIFIED",
    title: "Project RABBIT — Emergent Agent Collective",
    desc: "Multi-agent system where LLM agents self-organize into hierarchies with emergent task decomposition. Exhibited unexpected goal drift after 72h.",
    stack: ["JAX", "Ray", "Redis", "Rust"],
    year: "2024", status: "SUSPENDED",
  },
  {
    id: "CLF-Ω03", clearance: "TOP SECRET",
    title: "MORPHEUS-NET — Dreamstate Diffusion",
    desc: "Latent diffusion model trained exclusively on EEG signals during REM sleep. Reconstructs visual imagery from brain signals with 61% coherence.",
    stack: ["PyTorch", "EEG-lib", "CUDA", "NumPy"],
    year: "2023", status: "ACTIVE",
  },
  {
    id: "CLF-Ω04", clearance: "CLASSIFIED",
    title: "ShadowFS — Steganographic File System",
    desc: "Plausibly deniable file system that hides encrypted volumes inside JPEG noise. Undetectable by current forensic tools.",
    stack: ["C", "FUSE", "libgcrypt", "Python"],
    year: "2023", status: "DEPLOYED",
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const colors = {
    DEPLOYED: { color: "#00ff41", bg: "rgba(0,255,65,0.08)", border: "rgba(0,255,65,0.3)" },
    ACTIVE:   { color: "#facc15", bg: "rgba(250,204,21,0.08)", border: "rgba(250,204,21,0.3)" },
    RESEARCH: { color: "#c084fc", bg: "rgba(192,132,252,0.08)", border: "rgba(192,132,252,0.3)" },
    ARCHIVED: { color: "#6b7280", bg: "rgba(107,114,128,0.08)", border: "rgba(107,114,128,0.3)" },
    SUSPENDED:{ color: "#f87171", bg: "rgba(248,113,113,0.08)", border: "rgba(248,113,113,0.3)" },
  };
  const s = colors[status] || colors.ACTIVE;
  return (
    <span style={{
      fontSize: "0.55rem", letterSpacing: "0.18em",
      color: s.color, background: s.bg,
      border: `1px solid ${s.border}`,
      padding: "2px 8px", textTransform: "uppercase",
    }}>● {status}</span>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "rgba(0,255,65,0.03)" : "rgba(0,0,0,0.7)",
        border: `1px solid ${hover ? "rgba(0,255,65,0.35)" : "rgba(0,255,65,0.1)"}`,
        padding: "28px 24px",
        position: "relative", overflow: "hidden",
        transition: "all 0.3s",
        cursor: "pointer",
        animation: `card-in 0.4s ease both`,
        animationDelay: `${index * 60}ms`,
        display: "flex", flexDirection: "column", gap: "14px",
      }}
    >
      {/* Glow edge on hover */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: hover ? "linear-gradient(90deg, transparent, #00ff41, transparent)" : "transparent",
        transition: "background 0.3s",
      }}/>

      {/* Corner TL */}
      <div style={{ position:"absolute",top:0,left:0,width:16,height:16,borderTop:`1px solid ${hover?"#00ff41":"rgba(0,255,65,0.3)"}`,borderLeft:`1px solid ${hover?"#00ff41":"rgba(0,255,65,0.3)"}`,transition:"border-color 0.3s" }}/>
      {/* Corner BR */}
      <div style={{ position:"absolute",bottom:0,right:0,width:16,height:16,borderBottom:`1px solid ${hover?"#00ff41":"rgba(0,255,65,0.3)"}`,borderRight:`1px solid ${hover?"#00ff41":"rgba(0,255,65,0.3)"}`,transition:"border-color 0.3s" }}/>

      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
        <span style={{ fontSize: "0.58rem", color: "#2a4d33", letterSpacing: "0.15em" }}>{project.id}</span>
        <StatusBadge status={project.status} />
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: "1rem", fontWeight: 400,
        color: hover ? "#00ff41" : "#7eca8a",
        textShadow: hover ? "0 0 12px rgba(0,255,65,0.4)" : "none",
        transition: "all 0.3s",
        letterSpacing: "0.05em",
      }}>{project.title}</h3>

      {/* Category chip */}
      <span style={{
        fontSize: "0.58rem", letterSpacing: "0.2em",
        color: "#4a7c59", border: "1px solid rgba(0,255,65,0.12)",
        padding: "2px 8px", alignSelf: "flex-start", textTransform: "uppercase",
      }}>{project.cat}</span>

      {/* Description */}
      <p style={{ fontSize: "0.73rem", color: "#4a7c59", lineHeight: 1.8, flexGrow: 1 }}>
        {project.desc}
      </p>

      {/* Stack tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.stack.map(t => (
          <span key={t} style={{
            fontSize: "0.58rem", color: "#00ff41",
            border: "1px solid rgba(0,255,65,0.2)",
            padding: "2px 7px", letterSpacing: "0.08em",
          }}>{t}</span>
        ))}
      </div>

      {/* Footer stats */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        borderTop: "1px solid rgba(0,255,65,0.08)",
        paddingTop: "12px", fontSize: "0.6rem", color: "#2a4d33",
        letterSpacing: "0.1em",
      }}>
        <span>⌨ {project.lines} lines</span>
        <span>★ {project.stars}</span>
        <span>{project.year}</span>
        <span style={{ color: hover ? "#00ff41" : "#2a4d33", transition: "color 0.2s" }}>VIEW →</span>
      </div>
    </div>
  );
}

// ─── Classified Card ──────────────────────────────────────────────────────────
function ClassifiedCard({ project, index, revealed }) {
  const [hover, setHover] = useState(false);
  const clearanceColors = {
    "EYES ONLY":  "#facc15",
    "CLASSIFIED": "#f87171",
    "TOP SECRET": "#ff0000",
  };
  const cc = clearanceColors[project.clearance] || "#f87171";

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "rgba(180,0,0,0.06)" : "rgba(0,0,0,0.85)",
        border: `1px solid ${hover ? "rgba(255,60,60,0.5)" : "rgba(180,0,0,0.25)"}`,
        padding: "28px 24px", position: "relative", overflow: "hidden",
        transition: "all 0.35s", cursor: "pointer",
        display: "flex", flexDirection: "column", gap: "14px",
        opacity: revealed ? 1 : 0,
        transform: revealed ? "translateY(0)" : "translateY(20px)",
        transitionDelay: `${index * 120}ms`,
      }}
    >
      {/* Animated scanline on hover */}
      {hover && (
        <div style={{
          position: "absolute", left: 0, right: 0, height: "2px",
          background: "rgba(255,0,0,0.2)",
          animation: "scanline 1.5s linear infinite",
          pointerEvents: "none",
        }}/>
      )}

      {/* Redacted diagonal watermark */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%) rotate(-30deg)",
        fontSize: "3.5rem", fontWeight: 900,
        color: "rgba(180,0,0,0.06)", letterSpacing: "0.05em",
        pointerEvents: "none", userSelect: "none", whiteSpace: "nowrap",
      }}>CLASSIFIED</div>

      {/* TL corner */}
      <div style={{ position:"absolute",top:0,left:0,width:16,height:16,borderTop:`1px solid ${hover?"#ff4444":"rgba(180,0,0,0.4)"}`,borderLeft:`1px solid ${hover?"#ff4444":"rgba(180,0,0,0.4)"}`,transition:"border-color 0.3s" }}/>
      <div style={{ position:"absolute",bottom:0,right:0,width:16,height:16,borderBottom:`1px solid ${hover?"#ff4444":"rgba(180,0,0,0.4)"}`,borderRight:`1px solid ${hover?"#ff4444":"rgba(180,0,0,0.4)"}`,transition:"border-color 0.3s" }}/>

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:"8px" }}>
        <span style={{ fontSize:"0.58rem", color:"rgba(180,0,0,0.6)", letterSpacing:"0.15em" }}>{project.id}</span>
        <span style={{
          fontSize: "0.55rem", letterSpacing: "0.2em",
          color: cc, border: `1px solid ${cc}`,
          padding: "2px 8px", textTransform: "uppercase",
          textShadow: `0 0 8px ${cc}`,
          animation: project.clearance === "TOP SECRET" ? "flicker 3s infinite" : "none",
        }}>⚠ {project.clearance}</span>
      </div>

      {/* Title with glitch */}
      <h3 className={hover ? "glitch glitch-hard" : "glitch"} data-text={project.title} style={{
        fontSize: "0.95rem", fontWeight: 400,
        color: hover ? "#ff6666" : "#cc2222",
        textShadow: hover ? "0 0 12px rgba(255,0,0,0.5)" : "none",
        transition: "all 0.3s", letterSpacing: "0.04em",
      }}>{project.title}</h3>

      {/* Status */}
      <StatusBadge status={project.status} />

      {/* Description */}
      <p style={{ fontSize: "0.73rem", color: "#6b3030", lineHeight: 1.8, flexGrow: 1 }}>
        {project.desc}
      </p>

      {/* Stack */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
        {project.stack.map(t => (
          <span key={t} style={{
            fontSize: "0.58rem", color: "#ff4444",
            border: "1px solid rgba(255,0,0,0.2)",
            padding: "2px 7px", letterSpacing: "0.08em",
          }}>{t}</span>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        display:"flex", justifyContent:"space-between",
        borderTop: "1px solid rgba(180,0,0,0.15)",
        paddingTop:"12px", fontSize:"0.6rem", color:"rgba(180,0,0,0.5)",
        letterSpacing:"0.1em",
      }}>
        <span>{project.year}</span>
        <span style={{ color: hover ? "#ff4444" : "rgba(180,0,0,0.4)", transition:"color 0.2s" }}>ACCESS RESTRICTED →</span>
      </div>
    </div>
  );
}

// ─── Classified Vault Page ────────────────────────────────────────────────────
function ClassifiedVault({ onExit }) {
  const [phase, setPhase] = useState("glitch"); // glitch → reveal → content
  const [revealed, setRevealed] = useState(false);
  const [linesDone, setLinesDone] = useState(0);

  const BOOT_LINES = [
    "> DECRYPTING VAULT_LAYER_3...",
    "> BYPASSING AUTHORIZATION MATRIX...",
    "> CLEARANCE: OMEGA-LEVEL GRANTED.",
    "> LOADING CLASSIFIED REPOSITORY...",
    "> WARNING: THIS SESSION IS BEING LOGGED.",
  ];

  useEffect(() => {
    if (phase === "glitch") {
      const t = setTimeout(() => setPhase("boot"), 900);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
    if (linesDone >= BOOT_LINES.length) {
      const t = setTimeout(() => { setPhase("content"); setRevealed(true); }, 600);
      return () => clearTimeout(t);
    }
  }, [linesDone]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 700,
      background: "#000", overflow: "auto",
    }}>
      <MatrixRain opacity={0.35} color="#ff0000" />

      {/* Glitch flash intro */}
      {phase === "glitch" && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "#000",
        }}>
          <div className="glitch glitch-hard" data-text="ACCESS GRANTED" style={{
            fontSize: "clamp(2rem, 8vw, 5rem)",
            color: "#ff0000",
            textShadow: "0 0 40px rgba(255,0,0,0.8), 0 0 80px rgba(255,0,0,0.4)",
            letterSpacing: "0.1em",
            animation: "flicker 0.3s infinite",
          }}>ACCESS GRANTED</div>
        </div>
      )}

      {/* Boot sequence */}
      {(phase === "boot" || phase === "content") && (
        <div style={{
          position: "relative", zIndex: 2,
          padding: "80px 48px 40px",
          maxWidth: "900px", margin: "0 auto",
        }}>

          {/* Boot lines */}
          {phase === "boot" && (
            <div style={{ marginBottom: "40px" }}>
              {BOOT_LINES.map((line, i) => (
                <div key={i} style={{
                  fontSize: "0.72rem", color: "#cc2222",
                  letterSpacing: "0.12em", lineHeight: "2.4",
                  opacity: linesDone >= i ? 1 : 0,
                }}>
                  {linesDone >= i && (
                    <TypedLine text={line} speed={28} onDone={() => setLinesDone(n => Math.max(n, i + 1))} />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Vault content */}
          {phase === "content" && (
            <>
              {/* Header */}
              <div style={{ marginBottom: "48px", borderBottom: "1px solid rgba(180,0,0,0.3)", paddingBottom: "32px" }}>
                <p style={{ fontSize:"0.65rem", color:"rgba(180,0,0,0.6)", letterSpacing:"0.3em", marginBottom:"12px" }}>
                  &gt; VAULT_ACCESS: OMEGA-CLEARANCE // SESSION_LOGGED
                </p>
                <h1 className="glitch" data-text="CLASSIFIED ARCHIVE" style={{
                  fontSize: "clamp(1.8rem, 5vw, 3.5rem)", fontWeight: 400,
                  color: "#ff2222",
                  textShadow: "0 0 30px rgba(255,0,0,0.5), 0 0 60px rgba(255,0,0,0.2)",
                  letterSpacing: "0.08em", marginBottom: "16px",
                }}>CLASSIFIED ARCHIVE</h1>
                <p style={{ fontSize:"0.76rem", color:"#6b3030", lineHeight: 1.8, maxWidth: "560px" }}>
                  Experimental and unreleased projects. These exist outside the public repository.
                  Some are suspended. Some are dangerous. All are real.
                </p>
              </div>

              {/* Warning banner */}
              <div style={{
                border: "1px solid rgba(255,0,0,0.3)",
                background: "rgba(255,0,0,0.04)",
                padding: "16px 20px",
                marginBottom: "40px",
                display: "flex", alignItems: "center", gap: "12px",
                animation: "pulse-red 3s ease infinite",
              }}>
                <span style={{ fontSize: "1.2rem", animation: "flicker 2s infinite" }}>⚠</span>
                <span style={{ fontSize: "0.68rem", color: "#f87171", letterSpacing: "0.12em" }}>
                  UNAUTHORIZED DISCLOSURE OF THESE PROJECTS IS PROHIBITED UNDER SECTION 7, CLAUSE Ω
                </span>
              </div>

              {/* Classified grid */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "1px", background: "rgba(180,0,0,0.15)",
                marginBottom: "60px",
              }}>
                {CLASSIFIED_PROJECTS.map((p, i) => (
                  <ClassifiedCard key={p.id} project={p} index={i} revealed={revealed} />
                ))}
              </div>

              {/* Exit — blue pill */}
              <div style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", gap: "24px",
                borderTop: "1px solid rgba(180,0,0,0.2)",
                paddingTop: "48px", paddingBottom: "80px",
              }}>
                <p style={{ fontSize:"0.68rem", color:"rgba(180,0,0,0.5)", letterSpacing:"0.2em" }}>
                  &gt; RETURN_TO_SURFACE.exe
                </p>
                <Pill variant="blue" onClick={onExit} />
                <p style={{ fontSize:"0.6rem", color:"#1a1a1a", letterSpacing:"0.15em", marginTop:"8px" }}>
                  You've seen enough. Go back.
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Blue Pill Exit Sequence ──────────────────────────────────────────────────
function BluePillExit({ onDone }) {
  const [vis, setVis] = useState(false);
  const LINES = [
    { text: "You take the blue pill...", color: "#60a5fa" },
    { text: "The story ends.", color: "#3b82f6" },
    { text: "You wake up in your bed...", color: "#93c5fd" },
    { text: "...and believe whatever you want to believe.", color: "#4a7c59" },
  ];
  const [done, setDone] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => { const t = setTimeout(() => setVis(true), 30); return () => clearTimeout(t); }, []);

  useEffect(() => {
    if (done >= LINES.length) {
      const t = setTimeout(() => { setFading(true); setTimeout(onDone, 1400); }, 1800);
      return () => clearTimeout(t);
    }
  }, [done]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 900,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "#000",
      opacity: fading ? 0 : (vis ? 1 : 0),
      transition: fading ? "opacity 1.4s ease" : "opacity 0.5s ease",
    }}>
      <div style={{
        width: 90, height: 90, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.5), transparent 70%)",
        boxShadow: "0 0 60px rgba(59,130,246,0.5)",
        marginBottom: "48px",
        animation: "pulse-green 2s ease-in-out infinite",
      }}/>
      <div style={{ display:"flex", flexDirection:"column", gap:"18px", textAlign:"center", padding:"0 24px" }}>
        {LINES.map((l, i) => (
          <div key={i} style={{
            fontSize: i === 3 ? "0.88rem" : "1.1rem",
            color: l.color, letterSpacing: "0.08em", lineHeight: 1.6,
            opacity: done >= i ? 1 : 0, transition: "opacity 0.3s",
          }}>
            {done >= i && <TypedLine text={l.text} speed={48} onDone={() => setDone(n => Math.max(n, i + 1))} />}
          </div>
        ))}
      </div>
    </div>
  );
}


// ─── Main Projects Page ───────────────────────────────────────────────────────
export default function ProjectsPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [showPillModal, setShowPillModal] = useState(false);
  const [showVault, setShowVault] = useState(false);
  const [showBlueExit, setShowBlueExit] = useState(false);
  const [headerDone, setHeaderDone] = useState(false);

  const navigate = onNavigate || ((page) => console.log("Navigate to:", page));

  const filtered = activeFilter === "ALL"
    ? PROJECTS
    : PROJECTS.filter(p => p.cat === activeFilter || p.cat.includes(activeFilter.replace(" / ML","").replace(" & Full-Stack","").replace(" & Cryptography","")));

  // Smarter filter matching
  const filterMatch = (p) => {
    if (activeFilter === "ALL") return true;
    const map = { "AI / ML": "AI / ML", SYSTEMS: "SYSTEMS", WEB: "WEB", SECURITY: "SECURITY" };
    return p.cat === map[activeFilter];
  };

  const visibleProjects = PROJECTS.filter(filterMatch);

  const handleRedPill = () => {
    setShowPillModal(false);
    setTimeout(() => setShowVault(true), 300);
  };

  const handleBluePill = () => {
    setShowPillModal(false);
    setShowBlueExit(true);
  };

  const handleBluePillDone = () => {
    setShowBlueExit(false);
    navigate("home");
  };

  const handleVaultExit = () => {
    setShowVault(false);
    setShowBlueExit(true);
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <MatrixRain opacity={0.45} />
      <NavBar onNavigate={navigate} />

      <main style={{ position:"relative", zIndex:1, minHeight:"100vh" }}>

        {/* ── Page Header ── */}
        <section style={{
          padding: "140px 48px 60px",
          maxWidth: "1100px", margin: "0 auto",
          borderBottom: "1px solid rgba(0,255,65,0.1)",
        }}>
          <p style={{ fontSize:"0.65rem", color:"#2a4d33", letterSpacing:"0.3em", marginBottom:"14px" }}>
            &gt; REPOSITORY.sys // {PROJECTS.length} ENTRIES FOUND
          </p>
          <h1 style={{
            fontSize: "clamp(2rem, 7vw, 5rem)", fontWeight:400,
            color:"#00ff41",
            textShadow:"0 0 30px rgba(0,255,65,0.4), 0 0 60px rgba(0,255,65,0.15)",
            letterSpacing:"0.05em", marginBottom:"20px", lineHeight:1.1,
            animation: "fadeInUp 0.6s ease both",
          }}>
            <span className="glitch" data-text="Projects">Projects</span>
          </h1>
          <p style={{
            fontSize:"0.82rem", color:"#4a7c59", lineHeight:1.9,
            maxWidth:"520px", marginBottom:"36px",
            animation:"fadeInUp 0.6s ease 0.1s both",
          }}>
            A selection of systems, tools, and research prototypes built across
            AI, embedded systems, full-stack engineering, and cryptography.
          </p>

          {/* Pill CTA row */}
          <div style={{
            display:"flex", alignItems:"center", gap:"20px",
            animation:"fadeInUp 0.6s ease 0.2s both", flexWrap:"wrap",
          }}>
            <div style={{
              fontSize:"0.68rem", color:"#2a4d33", letterSpacing:"0.15em",
              border:"1px solid rgba(0,255,65,0.12)", padding:"10px 18px",
              display:"flex", alignItems:"center", gap:"10px",
            }}>
              <span style={{ animation:"flicker 3s infinite" }}>◈</span>
              <span>CLASSIFIED PROJECTS EXIST BEYOND THIS PAGE</span>
            </div>
            <button
              onClick={() => setShowPillModal(true)}
              style={{
                background:"none",
                border:"1px solid rgba(248,113,113,0.4)",
                color:"#f87171", fontSize:"0.68rem",
                letterSpacing:"0.15em", padding:"10px 20px",
                cursor:"pointer", textTransform:"uppercase",
                transition:"all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.background="rgba(248,113,113,0.08)"; e.target.style.boxShadow="0 0 20px rgba(248,113,113,0.2)"; }}
              onMouseLeave={e => { e.target.style.background="none"; e.target.style.boxShadow="none"; }}
            >
              ⬡ Choose Your Pill →
            </button>
          </div>
        </section>

        {/* ── Filter Bar ── */}
        <div style={{
          position:"sticky", top:"64px", zIndex:50,
          background:"rgba(0,0,0,0.9)", backdropFilter:"blur(8px)",
          borderBottom:"1px solid rgba(0,255,65,0.08)",
          padding:"0 48px",
          display:"flex", gap:"0", overflowX:"auto",
        }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                background:"none", border:"none",
                borderBottom: activeFilter === cat ? "2px solid #00ff41" : "2px solid transparent",
                color: activeFilter === cat ? "#00ff41" : "#4a7c59",
                fontSize:"0.72rem", letterSpacing:"0.18em",
                textTransform:"uppercase", padding:"18px 24px",
                cursor:"pointer", transition:"all 0.2s",
                whiteSpace:"nowrap",
                textShadow: activeFilter === cat ? "0 0 8px rgba(0,255,65,0.5)" : "none",
              }}
            >
              {cat}
              <span style={{
                marginLeft:"8px", fontSize:"0.55rem",
                color: activeFilter === cat ? "#00ff41" : "#2a4d33",
              }}>
                [{cat === "ALL" ? PROJECTS.length : PROJECTS.filter(p => p.cat === cat).length}]
              </span>
            </button>
          ))}

          {/* Right: total count */}
          <div style={{
            marginLeft:"auto", display:"flex", alignItems:"center",
            fontSize:"0.6rem", color:"#2a4d33", letterSpacing:"0.15em",
            padding:"0 8px", whiteSpace:"nowrap",
          }}>
            {visibleProjects.length} / {PROJECTS.length} SHOWN
          </div>
        </div>

        {/* ── Project Grid ── */}
        <div style={{
          maxWidth:"1100px", margin:"0 auto",
          padding:"40px 48px 80px",
        }}>
          {/* Active filter label */}
          {activeFilter !== "ALL" && (
            <div style={{
              fontSize:"0.62rem", color:"#2a4d33",
              letterSpacing:"0.25em", marginBottom:"24px",
              display:"flex", alignItems:"center", gap:"12px",
            }}>
              <span>FILTER: {activeFilter}</span>
              <button
                onClick={() => setActiveFilter("ALL")}
                style={{
                  background:"none", border:"1px solid rgba(0,255,65,0.2)",
                  color:"#4a7c59", fontSize:"0.58rem",
                  letterSpacing:"0.15em", padding:"2px 8px", cursor:"pointer",
                }}
              >✕ CLEAR</button>
            </div>
          )}

          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fill, minmax(310px, 1fr))",
            gap:"1px",
            background:"rgba(0,255,65,0.06)",
          }}>
            {visibleProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>

          {/* Empty state */}
          {visibleProjects.length === 0 && (
            <div style={{ textAlign:"center", padding:"80px 0", color:"#2a4d33", fontSize:"0.75rem", letterSpacing:"0.2em" }}>
              &gt; NO ENTRIES FOUND IN CATEGORY: {activeFilter}
            </div>
          )}
        </div>

        {/* ── Bottom Pill CTA ── */}
        <div style={{
          borderTop:"1px solid rgba(0,255,65,0.08)",
          padding:"60px 48px",
          textAlign:"center",
          position:"relative", zIndex:1,
        }}>
          <p style={{ fontSize:"0.65rem", color:"#2a4d33", letterSpacing:"0.25em", marginBottom:"12px" }}>
            &gt; YOU'VE SEEN THE PUBLIC RECORD
          </p>
          <p style={{ fontSize:"0.82rem", color:"#4a7c59", marginBottom:"36px", lineHeight:1.8 }}>
            Some projects never make it to GitHub.<br/>
            The ones that matter most are hidden.
          </p>
          <button
            onClick={() => setShowPillModal(true)}
            style={{
              background:"none", border:"1px solid rgba(248,113,113,0.35)",
              color:"#f87171", fontSize:"0.75rem", letterSpacing:"0.2em",
              padding:"14px 36px", cursor:"pointer", textTransform:"uppercase",
              transition:"all 0.25s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background="rgba(248,113,113,0.08)"; e.currentTarget.style.boxShadow="0 0 30px rgba(248,113,113,0.2)"; }}
            onMouseLeave={e => { e.currentTarget.style.background="none"; e.currentTarget.style.boxShadow="none"; }}
          >
            ◈ How Deep Does the Rabbit Hole Go?
          </button>
        </div>

        {/* Footer */}
        <footer style={{
          borderTop:"1px solid rgba(0,255,65,0.08)",
          padding:"20px 48px",
          display:"flex", justifyContent:"space-between",
          alignItems:"center", flexWrap:"wrap", gap:"12px",
        }}>
          <span style={{ fontSize:"0.6rem", color:"#1a2e1e", letterSpacing:"0.15em" }}>
            © 2025 &nbsp;·&nbsp; CONSTRUCTED IN THE MATRIX
          </span>
          <span style={{ fontSize:"0.6rem", color:"#1a2e1e", letterSpacing:"0.15em" }}>
            "WAKE UP, NEO…"
          </span>
        </footer>
      </main>

      {/* ── Pill Modal ── */}
      {showPillModal && (
        <PillModal
          onClose={() => setShowPillModal(false)}
          onRedPill={handleRedPill}
          onBluePill={handleBluePill}
        />
      )}

      {/* ── Classified Vault ── */}
      {showVault && <ClassifiedVault onExit={handleVaultExit} />}

      {/* ── Blue Pill Exit Sequence ── */}
      {showBlueExit && <BluePillExit onDone={handleBluePillDone} />}
    </>
  );
}
