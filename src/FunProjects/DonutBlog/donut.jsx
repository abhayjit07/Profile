import React, { use } from "react";
import { useState, useEffect, useRef } from "react";
import Ornament from "./helpers/ornament";
import SectionDivider from "./helpers/sectoindivider";
import Section from "./helpers/section";
import CircleCanvas from "./helpers/circleCanvas";
import RotationCanvas from "./helpers/rotationCanvas";

const GLOBAL_STYLE = `
  *, *::before, *::after { box-sizing: border-box !important; }
  html, body, #root {
    width: 100% !important;
    max-width: 100% !important;
    min-height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow-x: hidden !important;
    background: #f0ebe0 !important;
  }
`;

export default function DonutBlog() {
  return (
    <>
      <style>{GLOBAL_STYLE}</style>
      <div style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f0ebe0",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        color: "#2c2416",
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(44,36,22,0.06) 39px, rgba(44,36,22,0.06) 40px),
          repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(44,36,22,0.06) 39px, rgba(44,36,22,0.06) 40px)
        `,
      }}>
        {/* Full-width top rules */}
        <div style={{ height: "5px", background: "#2c2416" }} />
        <div style={{ height: "2px", background: "#c49a2c" }} />

        {/* Centered readable content */}
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "48px 40px 80px" }}>

          {/* Archive label */}
          <div style={{
            textAlign: "center",
            fontFamily: "'Courier New', monospace",
            fontSize: "0.58rem",
            letterSpacing: "0.38em",
            color: "#7a6a54",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}>
            The Royal Archive of Experimental Endeavours — Technical Dispatch
          </div>

          {/* Title block */}
          <div style={{ textAlign: "center", marginBottom: "12px" }}>
            <Ornament />
            <h1 style={{
              fontSize: "2.4rem",
              fontWeight: 700,
              color: "#2c2416",
              letterSpacing: "0.03em",
              lineHeight: 1.2,
              margin: "0 0 14px",
            }}>
              Building a Spinning Donut<br />in React
            </h1>
            <p style={{
              fontStyle: "italic",
              fontSize: "0.9rem",
              color: "#7a6a54",
              letterSpacing: "0.06em",
              margin: 0,
            }}>
              "A meditation on trigonometry and patience"
            </p>
            <Ornament />
          </div>

          {/* Meta row */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Courier New', monospace",
            fontSize: "0.6rem",
            color: "#9a8a74",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            borderTop: "1.5px solid #2c2416",
            borderBottom: "1.5px solid #2c2416",
            padding: "10px 0",
            margin: "32px 0 44px",
          }}>
            <span>Vol. IV — Technical Dispatch</span>
            <span>Project: CLF-Ω01</span>
            <span>Status: Active</span>
          </div>

          {/* Intro */}
          <p style={{
            fontSize: "1.05rem",
            color: "#4a3c2c",
            lineHeight: 1.9,
            marginBottom: "40px",
            textAlign: "justify",
          }}>
            Saw this ages ago on Joma Tech but never picked it up for the fear of failing.
            Finally got motivated by my senior to try it out and here I am breaking my head this afternoon trying to get this to run.
          </p>

          <SectionDivider number="1" />
          <Section title="Round and Round">
            The maths is quite elegant actually and forced me to revisit quite a few of my highschool mathematics. 
            I took inspiration from https://www.a1k0n.net/2011/07/20/donut-math.html

            To start with we need to plot a circle. The parametric equations for a circle of radius r centered at the origin are:
            <br/><br/>
            x = r * cos(θ)
            <br/>
            y = r * sin(θ)
            <br/><br/>
             where θ is the angle parameter that varies from 0 to 2π. https://www.youtube.com/shorts/-eXkjOvKNZo

            <CircleCanvas />
          </Section>

          <SectionDivider number="2" />
          <Section title="Answer to the universe: Rotation Matrices">
                To make the donut spin, we need to rotate the points in 3D space. This is where rotation matrices come in.
                A rotation in 3D can be represented by a 3x3 matrix. For example, a rotation around the X-axis by an angle α can be represented as:
                <br/><br/>
                | 1      0           0     |
                <br/>
                | 0   cos(α)   -sin(α) |
                <br/>
                | 0   sin(α)    cos(α) |
                <br/><br/>
                Similarly, we can define rotation matrices for the Y and Z axes. By applying these rotations to the points of our donut, we can create the illusion of it spinning in 3D space.
                <RotationCanvas />
            {/* adding canvas to show rotation matrices here */}
    
          </Section>

          <SectionDivider number="3" />
          <Section title="Animation and Interactivity">

          </Section>

          {/* Conclusion */}
          <div style={{
            background: "rgba(232,196,160,0.15)",
            border: "2px solid #2c2416",
            padding: "28px 32px",
            marginTop: "52px",
            textAlign: "center",
          }}>
            <div style={{
              fontFamily: "'Courier New', monospace",
              fontSize: "0.58rem",
              letterSpacing: "0.28em",
              color: "#7a6a54",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}>
              Conclusion
            </div>
            <p style={{
              fontStyle: "italic",
              fontSize: "0.9rem",
              color: "#4a3c2c",
              lineHeight: 1.8,
              margin: 0,
            }}>
              Stay tuned for the full breakdown, annotated code, and a live spinning donut demonstration. It will be, in all likelihood, the finest donut you have ever witnessed rendered in ASCII.
            </p>
          </div>

          {/* Bottom ornament */}
          <div style={{ marginTop: "52px" }}>
            <Ornament />
            <div style={{
              textAlign: "center",
              fontFamily: "'Courier New', monospace",
              fontSize: "0.55rem",
              letterSpacing: "0.2em",
              color: "#9a8a74",
              textTransform: "uppercase",
            }}>
              Property of The Archive · Do Not Duplicate · All Rights Withheld
            </div>
          </div>
        </div>

        {/* Full-width bottom rules */}
        <div style={{ height: "2px", background: "#c49a2c" }} />
        <div style={{ height: "5px", background: "#2c2416" }} />
      </div>
    </>
  );
}
