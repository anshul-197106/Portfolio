"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
  alpha: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

const COLORS = [
  "139, 92, 246",   // purple
  "6, 182, 212",    // cyan
  "236, 72, 153",   // pink
  "245, 158, 11",   // amber
  "16, 185, 129",   // emerald
  "99, 102, 241",   // indigo
  "244, 63, 94",    // rose
  "34, 211, 238",   // cyan-400
];

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const prevMouse = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);
  const isTouch = useRef(false);

  const createParticles = useCallback((x: number, y: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 0.5;
      const size = Math.random() * 4 + 2;
      const life = Math.random() * 40 + 20;

      particles.current.push({
        x,
        y,
        size,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 1,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        maxLife: life,
      });
    }
  }, []);

  useEffect(() => {
    // Hide on mobile/touch devices
    if ("ontouchstart" in window) {
      isTouch.current = true;
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      prevMouse.current = { ...mouse.current };
      mouse.current = { x: e.clientX, y: e.clientY };

      // Calculate mouse speed
      const dx = mouse.current.x - prevMouse.current.x;
      const dy = mouse.current.y - prevMouse.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      // Create more particles when moving faster
      const particleCount = Math.min(Math.floor(speed * 0.3), 5) + 1;
      createParticles(e.clientX, e.clientY, particleCount);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.current = particles.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.life--;
        p.alpha = p.life / p.maxLife;

        if (p.life <= 0) return false;

        // Draw particle with glow
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, p.size * 2
        );
        gradient.addColorStop(0, `rgba(${p.color}, ${p.alpha * 0.8})`);
        gradient.addColorStop(0.5, `rgba(${p.color}, ${p.alpha * 0.3})`);
        gradient.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Inner bright core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        return true;
      });

      rafId.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId.current);
    };
  }, [createParticles]);

  if (typeof window !== "undefined" && "ontouchstart" in window) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none hidden lg:block"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
