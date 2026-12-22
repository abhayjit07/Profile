import { BookOpen, Coffee, Headphones } from "lucide-react";
import NavBar from "../components/NavBar";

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
    overflow-x: clip !important;

    background: #000000 !important;
    color: #f5f5f5 !important;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(18px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .beyond-tile {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 36px;
    align-items: center;
    background: #141414;
    border: 1px solid #1f1f1f;
    border-radius: 20px;
    padding: 24px;
    transition: border-color 0.25s ease, transform 0.25s ease;
  }

  .beyond-tile:hover {
    border-color: #3a3a3a;
    transform: translateY(-2px);
  }

  .beyond-tile--reverse {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  }

  .beyond-tile--reverse .beyond-tile-media {
    order: 2;
  }

  .beyond-tile--reverse .beyond-tile-copy {
    order: 1;
  }

  @media (max-width: 760px) {
    .beyond-tile,
    .beyond-tile--reverse {
      grid-template-columns: 1fr;
      gap: 24px;
      padding: 20px;
    }

    .beyond-tile--reverse .beyond-tile-media {
      order: 1;
    }

    .beyond-tile--reverse .beyond-tile-copy {
      order: 2;
    }
  }
`;

/* ───────────────── THEME ───────────────── */
const THEME = {
  bg: "#000000",
  text: "#f5f5f5",
  muted: "#a1a1a1",
  subtle: "#6b6b6b",
  border: "#1f1f1f",
};

/* ───────────────── DATA ───────────────── */
// NOTE: Draft placeholder content — swap in your real hobbies, text, and imported photos anytime.
const HOBBIES = [
  {
    icon: Coffee,
    tag: "01 · Fuel",
    title: "Sports",
    description:
      "Draft: Trying local coffee spots, dialing in a morning brew, and pretending caffeine counts as a debugging tool. Replace this with whatever you actually enjoy most.",
    image: null, // e.g., import coffeeImg from "../assets/coffee.jpg"
    imageLabel: "Add photo 01",
  },
  {
    icon: BookOpen,
    tag: "02 · Reading",
    title: "Entertainment",
    description:
      "Draft: Tech history, math curiosities, sci-fi, and late-night Wikipedia deep dives. Replace this with your favorite reads, topics, or hobbies.",
    image: null,
    imageLabel: "Add photo 02",
  },
  {
    icon: Headphones,
    tag: "03 · Soundtrack",
    title: "Music",
    description:
      "Draft: Always curating playlists for coding sessions, long walks, and flights. Replace this with whatever keeps you energized outside of work.",
    image: null,
    imageLabel: "Add photo 03",
  },
];


/* ───────────────── PAGE ───────────────── */
export default function BeyondPage() {
  return (
    <>
      <style>{GLOBAL_STYLE}</style>

      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          background: THEME.bg,
          color: THEME.text,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <NavBar />

        <main
          style={{
            width: "100%",
            maxWidth: 1120,
            margin: "0 auto",
            padding: "120px 28px 120px",
          }}
        >
          {/* INTRO */}
          <section
            style={{ animation: "fadeUp 0.6s ease both", marginBottom: 48 }}
          >


            <p
              style={{
                margin: 0,
                maxWidth: 620,
                fontSize: "1.1rem",
                lineHeight: 1.75,
                color: THEME.muted,
              }}
            >

              OFF THE CLOCK
            </p>
          </section>

          {/* THREE FULL-WIDTH ALTERNATING TILES */}
          <section
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              marginBottom: 80,
              animation: "fadeUp 0.6s ease 0.1s both",
            }}
          >
            {HOBBIES.map((item, idx) => {
              const Icon = item.icon;
              const isReversed = idx === 1;

              return (
                <article
                  key={item.title}
                  className={`beyond-tile${isReversed ? " beyond-tile--reverse" : ""}`}
                >
                  {/* PHOTO SLOT */}
                  <div
                    className="beyond-tile-media"
                    style={{
                      width: "100%",
                      aspectRatio: "4 / 3",
                      borderRadius: 14,
                      background: "#0b0b0b",
                      border: item.image ? "none" : "1px dashed #2a2a2a",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.7rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: THEME.subtle,
                        }}
                      >
                        {item.imageLabel}
                      </span>
                    )}
                  </div>

                  {/* TEXT */}
                  <div
                    className="beyond-tile-copy"
                    style={{
                      padding: "8px 16px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <Icon size={18} strokeWidth={1.6} color={THEME.muted} />
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.7rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: THEME.subtle,
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h2
                      style={{
                        margin: 0,
                        fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                        fontWeight: 600,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.15,
                        color: THEME.text,
                      }}
                    >
                      {item.title}
                    </h2>

                    <p
                      style={{
                        margin: 0,
                        maxWidth: 500,
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        color: THEME.muted,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>
    </>
  );
}
