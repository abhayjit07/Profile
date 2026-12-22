import { useState, useEffect, useRef } from "react";

export default function CircleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const r = 50;

    ctx.clearRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(44,36,22,0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Axes
    ctx.strokeStyle = "rgba(44,36,22,0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 20); ctx.lineTo(cx, H - 20); ctx.stroke();

    // Axis labels
    ctx.fillStyle = "#7a6a54";
    ctx.font = "italic 14px 'Inter', sans-serif";
    ctx.fillText("x", W - 24, cy - 10);
    ctx.fillText("y", cx + 10, 28);
    ctx.fillText("O", cx + 6, cy + 18);

    // Dashed radius guide
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#c49a2c";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#c49a2c";
    ctx.font = "italic 13px 'Inter', sans-serif";
    ctx.fillText("r", cx + r / 2 - 4, cy - 8);

    // Circle: x = r*cos(t), y = r*sin(t)
    ctx.beginPath();
    for (let i = 0; i <= 360; i++) {
      const theta = (i * Math.PI) / 180;
      const x = cx + r * Math.cos(theta);
      const y = cy - r * Math.sin(theta);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = "#2c2416";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "rgba(196,154,44,0.07)";
    ctx.fill();

    // Cardinal points
    [0, 90, 180, 270].forEach(function(deg) {
      const theta = (deg * Math.PI) / 180;
      const x = cx + r * Math.cos(theta);
      const y = cy - r * Math.sin(theta);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = "#8b4a4a"; ctx.fill();
      ctx.strokeStyle = "#f0ebe0"; ctx.lineWidth = 1.5; ctx.stroke();
      const labels = { 0: "(r,0)", 90: "(0,r)", 180: "(-r,0)", 270: "(0,-r)" };
      const offsets = { 0: [8, 4], 90: [6, -10], 180: [-46, 4], 270: [6, 16] };
      ctx.fillStyle = "#4a3c2c";
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillText(labels[deg], x + offsets[deg][0], y + offsets[deg][1]);
    });

    ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, 2 * Math.PI);
    ctx.fillStyle = "#2c2416"; ctx.fill();
  }, []);

  return (

      <canvas ref={canvasRef} width={200} height={160}
        style={{ display: "block", width: "100%", height: "auto" }} />

  );
}