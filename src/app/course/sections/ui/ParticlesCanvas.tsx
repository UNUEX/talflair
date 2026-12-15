//ui/ParticlesCanvas.tsx
"use client";
import React, { useEffect, useRef } from "react";

const ParticlesCanvas: React.FC<{ density?: number }> = ({ density = 70 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const resize = () => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    c.width = Math.floor(c.clientWidth * dpr);
    c.height = Math.floor(c.clientHeight * dpr);
  };

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d", { alpha: true })!;
    let raf = 0;
    let particles: { x: number; y: number; z: number; vx: number; vy: number }[] = [];

    const init = () => {
      resize();
      const count = Math.floor((c.width * c.height) / (12000 / (density / 50)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        z: Math.random() * 1 + 0.2,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);

      // faint radial lighting
      const grad = ctx.createRadialGradient(c.width * 0.6, c.height * 0.3, 0, c.width * 0.6, c.height * 0.3, c.width);
      grad.addColorStop(0, "rgba(80,120,255,0.12)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      particles.forEach((p) => {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        if (p.x < 0) p.x = c.width; if (p.x > c.width) p.x = 0;
        if (p.y < 0) p.y = c.height; if (p.y > c.height) p.y = 0;
        const r = 0.8 + p.z * 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(130,180,255,${0.35 * p.z})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", init);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full [filter:blur(0.2px)]"
      style={{ pointerEvents: "none" }}
    />
  );
};

export default ParticlesCanvas;