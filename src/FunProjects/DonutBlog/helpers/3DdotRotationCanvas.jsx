import { useEffect, useRef } from "react";

export default function ThreeDDotRotationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;

    const R = 70;  // distance from centre to tube centre
    const r = 25;  // tube radius
    const cameraDist = 300;

    const THETA_STEPS = 24; // steps around the big ring
    const PHI_STEPS = 12;   // steps around the tube

    let angleX = 0;
    let angleY = 0;
    let raf;

    function draw() {
      ctx.clearRect(0, 0, W, H);

      const dots = [];

      for (let i = 0; i < THETA_STEPS; i++) {
        const theta = (i / THETA_STEPS) * 2 * Math.PI;

        for (let j = 0; j < PHI_STEPS; j++) {
          const phi = (j / PHI_STEPS) * 2 * Math.PI;

          // Torus parametric equations
          let x = (R + r * Math.cos(phi)) * Math.cos(theta);
          let y = (R + r * Math.cos(phi)) * Math.sin(theta);
          let z = r * Math.sin(phi);

          // Rotate around X
          let y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
          let z1 = y * Math.sin(angleX) + z * Math.cos(angleX);

          // Rotate around Y
          let x2 = x * Math.cos(angleY) + z1 * Math.sin(angleY);
          let z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY);

          // Perspective project
          const scale = cameraDist / (cameraDist - z2);
          const sx = cx + x2 * scale;
          const sy = cy - y1 * scale;

          dots.push({ sx, sy, z2 });
        }
      }

      // Painter's algorithm: draw far dots first
      dots.sort((a, b) => a.z2 - b.z2);

      dots.forEach(({ sx, sy }) => {
        ctx.beginPath();
        ctx.arc(sx, sy, 1, 0, 2 * Math.PI);
        ctx.fillStyle = "#8b4a4a";
        ctx.fill();
      });

      angleX += 0.01;
      angleY += 0.013;
      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", color: "#2c2416" }}>
      <div style={{
        border: "2px solid #2c2416",
        background: "#faf7f0",
        boxShadow: "4px 4px 0 #2c2416",
        width: "100%",
      }}>
        <canvas
          ref={canvasRef}
          width={440}
          height={340}
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      </div>
    </div>
  );
}