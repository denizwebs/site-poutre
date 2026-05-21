import { useEffect, useRef } from "react";
import { ThreeDecor } from "./ThreeDecor";

type NodePoint = { x: number; y: number; ox: number; oy: number; vx: number; vy: number };

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let points: NodePoint[] = [];
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const spacing = window.innerWidth < 700 ? 96 : 72;
      points = [];
      for (let y = -spacing; y < window.innerHeight + spacing; y += spacing) {
        for (let x = -spacing; x < window.innerWidth + spacing; x += spacing) {
          const jitterX = (Math.random() - 0.5) * spacing * 0.45;
          const jitterY = (Math.random() - 0.5) * spacing * 0.45;
          points.push({ x: x + jitterX, y: y + jitterY, ox: x + jitterX, oy: y + jitterY, vx: 0, vy: 0 });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const forceRadius = window.innerWidth < 700 ? 74 : 118;

      for (const point of points) {
        if (!reduceMotion) {
          point.vx += (point.ox - point.x) * 0.0025 + Math.sin(performance.now() * 0.00012 + point.oy) * 0.0008;
          point.vy += (point.oy - point.y) * 0.0025 + Math.cos(performance.now() * 0.0001 + point.ox) * 0.0008;
          point.vx *= 0.965;
          point.vy *= 0.965;
          point.x += point.vx;
          point.y += point.vy;
        }
      }

      for (const point of points) {
        const cursorDistance = Math.hypot(point.x - mouse.x, point.y - mouse.y);
        if (cursorDistance < forceRadius) {
          const alpha = (1 - cursorDistance / forceRadius) * 0.18;
          ctx.strokeStyle = `rgba(232, 238, 247, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(point.x, point.y);
          ctx.stroke();
        }
      }

      for (const point of points) {
        const nearMouse = Math.max(0, 1 - Math.hypot(point.x - mouse.x, point.y - mouse.y) / 220);
        ctx.fillStyle = `rgba(232, 238, 247, ${0.22 + nearMouse * 0.28})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian">
      <ThreeDecor />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
      <div className="technical-grid absolute inset-0 opacity-32" />
      <div className="absolute left-1/2 top-24 h-[470px] w-[min(760px,88vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),rgba(125,231,255,0.06)_38%,transparent_72%)] blur-3xl" />
      <div className="absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.035] blur-3xl [left:var(--cursor-x,50%)] [top:var(--cursor-y,30%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,6,8,0.08)_0%,rgba(5,6,8,0.32)_48%,rgba(5,6,8,0.9)_100%)]" />
    </div>
  );
}
