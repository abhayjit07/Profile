import { useEffect, useRef } from "react";

export default function RotationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const r = 80;
    const offsetX = 90;
    let phi = 0;
    let raf;

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = "rgba(44,36,22,0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      // Axes
      ctx.strokeStyle = "rgba(44,36,22,0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 20); ctx.lineTo(cx, H - 20); ctx.stroke();
      ctx.fillStyle = "#7a6a54";
      ctx.font = "italic 13px 'Inter', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("x", W - 22, cy - 8);
      ctx.fillText("y", cx + 8, 26);

      // Y-axis mirror line
      ctx.strokeStyle = "#c49a2c";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, H - 16); ctx.stroke();
      ctx.setLineDash([]);

      // Original circle (faded)
      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const theta = (i * Math.PI) / 180;
        const sx = cx - offsetX + r * Math.cos(theta);
        const sy = cy - r * Math.sin(theta);
        i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.strokeStyle = "#2c2416";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Rotated circle — apply Rz(phi) to every point
      const ocx = -offsetX;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const theta = (i * Math.PI) / 180;
        const px = ocx + r * Math.cos(theta);
        const py = r * Math.sin(theta);
        const rx = px * Math.cos(phi) - py * Math.sin(phi);
        const ry = px * Math.sin(phi) + py * Math.cos(phi);
        const sx = cx + rx;
        const sy = cy - ry;
        i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.strokeStyle = "#8b4a4a";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "rgba(139,74,74,0.08)";
      ctx.fill();

      // Rotated centre dot
      const rcx = ocx * Math.cos(phi);
      const rcy = ocx * Math.sin(phi);
      ctx.beginPath();
      ctx.arc(cx + rcx, cy - rcy, 5, 0, 2 * Math.PI);
      ctx.fillStyle = "#8b4a4a";
      ctx.fill();

      // Phi arc
      ctx.strokeStyle = "#c49a2c";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, -phi, phi > 0);
      ctx.stroke();
      ctx.fillStyle = "#c49a2c";
      ctx.font = "italic 13px 'Inter', sans-serif";
      ctx.fillText("\u03c6 = " + Math.round((phi * 180) / Math.PI) % 360 + "\u00b0", cx + 34, cy - 8);

      phi += 0.012;
      if (phi > 2 * Math.PI) phi = 0;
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