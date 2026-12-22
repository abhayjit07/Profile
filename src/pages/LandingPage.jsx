import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Github,
  Layers,
  Linkedin,
  Mail,
} from "lucide-react";
import NavBar from "../components/NavBar";
import personalPhoto from "../assets/personal.jpg";

/* ───────────────── GLOBAL STYLE ───────────────── */
const GLOBAL_STYLE = `
  *, *::before, *::after { box-sizing: border-box !important; }

  html, body, #root {
    width: 100% !important;
    max-width: 100% !important;
    min-height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow-x: clip !important;
    background: #000000 !important;
    color: #f5f5f5 !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .sawad-shell {
    max-width: 1180px;
    min-height: 100vh;
    margin: 0 auto;
    padding: 112px 32px 64px;
    display: grid;
    grid-template-columns: 330px minmax(0, 1fr);
    gap: 68px;
    align-items: center;
  }

  .sawad-sidebar {
    animation: fadeUp 0.6s ease both;
  }

  .sawad-stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .sawad-bento {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .sawad-card-hover {
    transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
  }

  .sawad-card-hover:hover {
    transform: translateY(-3px);
    border-color: #3f3f3f !important;
  }

  .sawad-social-btn {
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }

  .sawad-social-btn:hover {
    background: #262626 !important;
    border-color: #3f3f3f !important;
    color: #f5f5f5 !important;
    transform: translateY(-1px);
  }

  @media (max-width: 960px) {
    .sawad-shell {
      grid-template-columns: 1fr;
      gap: 48px;
      padding: 104px 20px 80px;
    }

    .sawad-sidebar {
      position: static;
      max-width: 420px;
      width: 100%;
      margin: 0 auto;
    }
  }

  @media (max-width: 560px) {
    .sawad-stats {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .sawad-bento {
      grid-template-columns: 1fr;
    }
  }
`;

/* ───────────────── THEME ───────────────── */
const THEME = {
  bg: "#000000",
  surfaceAlt: "#141414",
  text: "#f5f5f5",
  dimTitle: "#3f3f3f",
  muted: "#9a9a9a",
  subtle: "#666666",
  border: "#1f1f1f",
};

/* ───────────────── DATA ───────────────── */
const STATS = [
  { value: "50+", label: "Teams enabled on Pal" },
  { value: "80%", label: "Faster provisioning" },
  { value: "99.3%", label: "Dataset onboarding cut" },
];

/* ───────────────── PROFILE CARD ───────────────── */
function ProfileCard() {
  return (
    <aside className="sawad-sidebar">
      <div
        style={{
          background: "transparent",
          color: THEME.text,
          textAlign: "center",
        }}
      >
        {/* Photo */}
        <div
          style={{
            width: 210,
            aspectRatio: "4 / 5",
            borderRadius: 18,
            background: "#0e0e0e",
            overflow: "hidden",
            margin: "0 auto 24px",
          }}
        >
          <img
            src={personalPhoto}
            alt="Abhayjit Singh Gulati"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              display: "block",
            }}
          />
        </div>

        {/* Name */}
        <h2
          style={{
            fontFamily:
              "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "1.95rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            margin: "0 0 12px",
            color: THEME.text,
          }}
        >
          Abhayjit Singh Gulati
        </h2>

        {/* Short Bio */}
        <p
          style={{
            fontSize: "1.05rem",
            lineHeight: 1.55,
            color: THEME.muted,
            margin: "0 auto 24px",
            maxWidth: 300,
          }}
        >
          MS CS @ University of Michigan. Previously Software Engineer at
          PayPal.
        </p>

        {/* Social Links */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <a
            href="https://github.com/abhayjit07"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="sawad-social-btn"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: "1px solid #2a2a2a",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#d4d4d4",
              textDecoration: "none",
            }}
          >
            <Github size={17} strokeWidth={1.75} />
          </a>

          <a
            href="https://www.linkedin.com/in/abhayjit-singh-gulati"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="sawad-social-btn"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: "1px solid #2a2a2a",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#d4d4d4",
              textDecoration: "none",
            }}
          >
            <Linkedin size={17} strokeWidth={1.75} />
          </a>

          <Link
            to="/contact"
            aria-label="Contact"
            className="sawad-social-btn"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: "1px solid #2a2a2a",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#d4d4d4",
              textDecoration: "none",
            }}
          >
            <Mail size={17} strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </aside>
  );
}

/* ───────────────── PAGE ───────────────── */
export default function LandingPage() {
  return (
    <>
      <style>{GLOBAL_STYLE}</style>

      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: THEME.bg,
          color: THEME.text,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <NavBar />

        <main className="sawad-shell">
          <ProfileCard />

          {/* RIGHT COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {/* HERO */}
            <section style={{ animation: "fadeUp 0.6s ease 0.1s both" }}>

              <div
                style={{
                  margin: "0 0 44px",
                  maxWidth: 600,
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  color: THEME.muted,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "1.35rem",
                    fontWeight: 500,
                    lineHeight: 1.45,
                    letterSpacing: "-0.02em",
                    color: THEME.text,
                  }}
                >
                  Welcome to my corner of the internet.
                </p>

                <p style={{ margin: 0 }}>
                  I&apos;m Abhayjit Singh Gulati, a graduate student pursuing an MS in
                  Computer Science at the University of Michigan, Ann Arbor.
                  Previously, I worked as a Software Engineer at PayPal, where I
                  built core infrastructure for internal AI agent platforms and
                  data tooling used by dozens of engineering teams.
                </p>

                {/* <p style={{ margin: 0 }}>
                  Before that, I completed my B.Tech in Information Technology
                  at NITK Surathkal. I enjoy working on backend systems, AI
                  agents, and the occasional math-heavy side project just to see
                  how things work from scratch. Feel free to look around or
                  reach out if you&apos;d like to chat.
                </p> */}
              </div>

              {/* STATS
              <div className="sawad-stats" style={{ marginBottom: 44 }}>
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div
                      style={{
                        fontSize: "clamp(2.2rem, 4vw, 3rem)",
                        fontWeight: 700,
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        color: THEME.text,
                        marginBottom: 8,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.7rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: THEME.subtle,
                        lineHeight: 1.45,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div> */}

              {/* TWO FEATURE BENTO CARDS */}
              <div className="sawad-bento">
                <Link
                  to="/projects"
                  className="sawad-card-hover"
                  style={{
                    background: THEME.surfaceAlt,
                    color: THEME.text,
                    border: `1px solid ${THEME.border}`,
                    borderRadius: 18,
                    padding: "26px 24px",
                    textDecoration: "none",
                    minHeight: 180,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Layers size={24} strokeWidth={1.75} color={THEME.text} />
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      color={THEME.subtle}
                    />
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "1.12rem",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        textTransform: "uppercase",
                        lineHeight: 1.2,
                        marginBottom: 6,
                      }}
                    >
                      AI Agents &amp; Backend Systems
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.68rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: THEME.muted,
                      }}
                    >
                      View Experience
                    </div>
                  </div>
                </Link>

                <Link
                  to="/funprojects"
                  className="sawad-card-hover"
                  style={{
                    background: THEME.surfaceAlt,
                    color: THEME.text,
                    border: `1px solid ${THEME.border}`,
                    borderRadius: 18,
                    padding: "26px 24px",
                    textDecoration: "none",
                    minHeight: 180,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Code2 size={24} strokeWidth={1.75} color={THEME.text} />
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      color={THEME.subtle}
                    />
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "1.12rem",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        textTransform: "uppercase",
                        lineHeight: 1.2,
                        marginBottom: 6,
                      }}
                    >
                      Experiments &amp; Technical Writing
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.68rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: THEME.muted,
                      }}
                    >
                      Explore Projects
                    </div>
                  </div>
                </Link>
              </div>
            </section>

            {/* FOOTER */}
            <footer
              style={{
                borderTop: `1px solid ${THEME.border}`,
                paddingTop: 28,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                flexWrap: "wrap",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.06em",
                color: THEME.subtle,
              }}
            >
              <span>© {new Date().getFullYear()} Abhayjit Singh Gulati</span>
              <Link
                to="/contact"
                style={{
                  color: THEME.muted,
                  textDecoration: "none",
                }}
              >
                Get in touch →
              </Link>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
