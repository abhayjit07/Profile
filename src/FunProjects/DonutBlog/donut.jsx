import React from "react";

import Ornament from "../../components/ornament";

import SectionDivider from "./helpers/sectoindivider";
import Section from "./helpers/section";

import CircleCanvas from "./helpers/circleCanvas";
import RotationCanvas from "./helpers/rotationCanvas";
import ThreeDRotationCanvas from "./helpers/3DrotationCanvas";
import ThreeDDotRotationCanvas from "./helpers/3DdotRotationCanvas";

import NavBar from "../../components/NavBar";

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

  a {
    color: #d4d4d4;
    transition: color 0.2s ease;
  }

  a:hover {
    color: #ffffff;
  }

  code {
    background: #111111;
    border: 1px solid #262626;
    padding: 2px 6px;
    border-radius: 4px;
  }

  ::selection {
    background: rgba(255,255,255,0.1);
  }
`;

/* ───────────────── THEME ───────────────── */

const THEME = {
  bg: "#000000",

  text: "#f5f5f5",

  muted: "#a1a1a1",

  subtle: "#6b6b6b",

  border: "#262626",

  surface: "#0b0b0b",
};

/* ───────────────── PAGE ───────────────── */

export default function DonutBlog() {
  return (
    <>
      <NavBar />
      <style>{GLOBAL_STYLE}</style>

      <div
        style={{
          width: "100%",

          minHeight: "100vh",

          background: THEME.bg,

          fontFamily: "'Georgia', 'Times New Roman', serif",

          color: THEME.text,

          position: "relative",
        }}
      >
        {/* subtle top line */}
        <div
          style={{
            height: "1px",
            background: "#1f1f1f",
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
          }}
        />

        {/* centered content */}
        <div
          style={{
            maxWidth: 860,

            margin: "0 auto",

            padding: "60px 24px 120px",
          }}
        >
          {/* archive label */}
          <div
            style={{
              textAlign: "center",

              fontFamily: "'Courier New', monospace",

              fontSize: "0.58rem",

              letterSpacing: "0.34em",

              color: THEME.subtle,

              textTransform: "uppercase",

              marginBottom: "24px",
            }}
          >
            Experimental Systems — Technical Dispatch
          </div>

          {/* title block */}
          <div
            style={{
              textAlign: "center",

              marginBottom: "12px",
            }}
          >
            <Ornament />

            <h1
              style={{
                fontSize: "clamp(2.6rem, 7vw, 4rem)",

                fontWeight: 600,

                color: THEME.text,

                letterSpacing: "-0.04em",

                lineHeight: 1.05,

                margin: "12px 0 18px",
              }}
            >
              Building a Spinning Donut
              <br />
              in React
            </h1>

            <p
              style={{
                fontStyle: "italic",

                fontSize: "0.95rem",

                color: THEME.muted,

                letterSpacing: "0.04em",

                margin: 0,
              }}
            >
              "A meditation on trigonometry and patience"
            </p>

            <div style={{ marginTop: "18px" }}>
              <Ornament />
            </div>
          </div>

          {/* intro */}
          <p
            style={{
              fontSize: "1.05rem",

              color: THEME.muted,

              lineHeight: 2,

              marginBottom: "46px",

              textAlign: "justify",
            }}
          >
            Saw this ages ago on Joma Tech but never picked it up for the fear
            of failing. Finally got motivated by my senior to hunt this down and
            here I am breaking my head this afternoon trying to get this to run.
          </p>

          {/* SECTION 1 */}

          <SectionDivider number="1" />

          <Section title="Round and Round">
            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              The maths is quite elegant actually and forced me to revisit quite
              a few of my highschool mathematics.
            </p>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              I took inspiration from{" "}
              <a
                href="https://www.a1k0n.net/2011/07/20/donut-math.html"
                target="_blank"
                rel="noreferrer"
              >
                this article
              </a>
              .
            </p>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              To start with we need to plot a circle. The parametric equations
              for a circle of radius <code>r</code> centered at the origin are:
            </p>

            <div
              style={{
                margin: "30px 0",

                padding: "24px",

                background: THEME.surface,

                border: `1px solid ${THEME.border}`,

                fontFamily: "'Courier New', monospace",

                fontSize: "0.95rem",

                lineHeight: 2,

                color: "#d4d4d4",
              }}
            >
              x = r × cos(θ)
              <br />y = r × sin(θ)
            </div>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              where θ is the angle parameter that varies from 0 to 2π.
            </p>

            <p>
              <a
                href="https://www.youtube.com/shorts/-eXkjOvKNZo"
                target="_blank"
                rel="noreferrer"
              >
                This video helped me visualize it a lot better.
              </a>
            </p>

            <CircleCanvas />
          </Section>

          {/* SECTION 2 */}

          <SectionDivider number="2" />

          <Section title="Answer to the Universe: Rotation Matrices">
            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              To make the donut spin, we need to rotate points in 3D space. This
              is where rotation matrices come in.
            </p>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              A rotation around the X-axis by an angle α can be represented as:
            </p>

            <div
              style={{
                margin: "28px 0",

                padding: "24px",

                background: THEME.surface,

                border: `1px solid ${THEME.border}`,

                fontFamily: "'Courier New', monospace",

                fontSize: "0.92rem",

                lineHeight: 2,

                color: "#d4d4d4",

                overflowX: "auto",
              }}
            >
              | 1 0 0 |
              <br />
              | 0 cos(α) -sin(α) |
              <br />| 0 sin(α) cos(α) |
            </div>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              Similarly, we can define rotation matrices for the Y and Z axes.
              By applying these rotations to the points of our donut, we can
              create the illusion of it spinning in 3D space.
            </p>

            <RotationCanvas />

            <p
              style={{
                marginTop: "34px",

                color: THEME.muted,

                lineHeight: 1.95,
              }}
            >
              And now to give it the 3D feel.
            </p>

            <p
              style={{
                color: THEME.text,

                fontStyle: "italic",
              }}
            >
              Tada.
            </p>

            <ThreeDRotationCanvas />
          </Section>

          {/* SECTION 3 */}

          <SectionDivider number="3" />

          <Section title="Projections">
            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              While what we wish to achieve exists in 3D, we are unfortunately
              limited by the technology of our time and need to project it onto
              a 2D screen.
            </p>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              The formula is surprisingly simple:
            </p>

            <div
              style={{
                margin: "28px 0",

                padding: "24px",

                background: THEME.surface,

                border: `1px solid ${THEME.border}`,

                fontFamily: "'Courier New', monospace",

                fontSize: "0.92rem",

                lineHeight: 2,

                color: "#d4d4d4",
              }}
            >
              sx = cx + (x × scale)
              <br />
              sy = cy - (y × scale)
            </div>

            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
              }}
            >
              where <code>(sx, sy)</code> are the screen coordinates,{" "}
              <code>(cx, cy)</code> is the center of the screen, and{" "}
              <code>scale</code> depends on the distance of the point from the
              viewer.
            </p>
          </Section>

          {/* SECTION 4 */}

          <SectionDivider number="4" />

          <Section title="Dots">
            <p
              style={{
                color: THEME.muted,
                lineHeight: 1.95,
                marginBottom: "28px",
              }}
            >
              Finally, instead of rendering surfaces, we approximate the torus
              using dots.
            </p>

            <ThreeDDotRotationCanvas />
          </Section>

          {/* footer */}

          <div
            style={{
              marginTop: "90px",

              paddingTop: "30px",

              borderTop: `1px solid ${THEME.border}`,
            }}
          >
            <Ornament />

            <div
              style={{
                textAlign: "center",

                fontFamily: "'Courier New', monospace",

                fontSize: "0.55rem",

                letterSpacing: "0.18em",

                color: THEME.subtle,

                textTransform: "uppercase",

                marginTop: "18px",
              }}
            >
              Built out of curiosity, caffeine, and questionable maths.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
