import { useState, useEffect, useRef } from "react";

function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const chars = "Kachowwwww";
    const fontSize = 14;
    let cols = Math.floor(canvas.width / fontSize);
    // 30% of columns, spaced evenly across the screen
    let activeIndices = Array.from({length: cols}, (_, i) => i).filter(() => Math.random() < 0.3);
    let drops = activeIndices.map(() => Math.random() * -200);

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < activeIndices.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = activeIndices[i] * fontSize;
        const y = drops[i] * fontSize;

        // Bright leading character
        ctx.fillStyle = "rgba(0, 255, 65, 0.9)";
        ctx.font = `bold ${fontSize}px monospace`;
        ctx.fillText(char, x, y);

        // Dimmer trail character just behind
        ctx.fillStyle = "rgba(0, 180, 40, 0.35)";
        ctx.font = `${fontSize}px monospace`;
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, y - fontSize * 2);

        if (y > canvas.height && Math.random() > 0.98) drops[i] = 0;
        drops[i] += 0.4;
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", top: 0, left: 0,
        width: "100%", height: "100%",
        opacity: 0.2,
        zIndex: 0, pointerEvents: "none",
      }}
    />
  );
}

export default MatrixRain;