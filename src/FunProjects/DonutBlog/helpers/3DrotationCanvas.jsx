import { useEffect, useRef } from "react";

export default function ThreeDRotationCanvas() {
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
  const cameraDist = 300;

  let angleX = 0;
  let angleY = 0;
  let raf;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    ctx.beginPath();

    for (let i = 0; i <= 360; i++) {
      const theta = (i * Math.PI) / 180;

      let x = r * Math.cos(theta);
      let y = r * Math.sin(theta);
      let z = 0;

      let y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
      let z1 = y * Math.sin(angleX) + z * Math.cos(angleX);


      let x2 = x * Math.cos(angleY) + z1 * Math.sin(angleY);
      let z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY);


      const scale = cameraDist / (cameraDist - z2);
      const sx = cx + x2 * scale;
      const sy = cy - y1 * scale;

      i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
    }

    ctx.closePath();
    ctx.strokeStyle = "#8b4a4a";
    ctx.lineWidth = 2.5;
    ctx.stroke();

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