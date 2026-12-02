"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const LINK_DISTANCE = 145;
const MOUSE_DISTANCE = 180;
const BASE_SPEED = 0.55;
const MAX_SPEED = 1.25;

export function LoginBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;

    const mouse: { x: number | null; y: number | null } = {
      x: null,
      y: null,
    };

    const createParticles = (w: number, h: number): Particle[] => {
      const targetCount = Math.min(
        80,
        Math.max(65, Math.round((w * h) / 16000))
      );

      return Array.from({ length: targetCount }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * BASE_SPEED,
        vy: (Math.random() - 0.5) * BASE_SPEED,
        radius: 1.5 + Math.random() * 2.0,
        color:
          idx % 3 === 0
            ? "rgba(255, 255, 255, 0.8)"
            : "rgba(186, 230, 253, 0.75)",
      }));
    };

    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupCanvas();
    let particles = createParticles(width, height);

    const handleResize = () => {
      setupCanvas();
      particles = createParticles(width, height);
      if (prefersReducedMotion) {
        drawFrame();
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          if (mouse.x !== null && mouse.y !== null) {
            const dxMouse = mouse.x - p.x;
            const dyMouse = mouse.y - p.y;
            const distMouse = Math.hypot(dxMouse, dyMouse);

            if (distMouse > 12 && distMouse < MOUSE_DISTANCE) {
              const pull = (1 - distMouse / MOUSE_DISTANCE) * 0.015;
              p.vx += (dxMouse / distMouse) * pull;
              p.vy += (dyMouse / distMouse) * pull;
            }
          }

          // Batasi kecepatan agar gerakan tetap halus
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > MAX_SPEED) {
            p.vx = (p.vx / speed) * MAX_SPEED;
            p.vy = (p.vy / speed) * MAX_SPEED;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) {
            p.x = 0;
            p.vx *= -1;
          } else if (p.x > width) {
            p.x = width;
            p.vx *= -1;
          }

          if (p.y < 0) {
            p.y = 0;
            p.vy *= -1;
          } else if (p.y > height) {
            p.y = height;
            p.vy *= -1;
          }
        }

        // Gambar garis konstelasi antar partikel berdekatan
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < LINK_DISTANCE) {
            const opacity = (1 - dist / LINK_DISTANCE) * 0.38;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(147, 197, 253, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Gambar garis cahaya lembut ke kursor
        if (mouse.x !== null && mouse.y !== null) {
          const dxM = p.x - mouse.x;
          const dyM = p.y - mouse.y;
          const distM = Math.hypot(dxM, dyM);

          if (distM < MOUSE_DISTANCE) {
            const opacity = (1 - distM / MOUSE_DISTANCE) * 0.45;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(147, 197, 253, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Gambar titik cahaya partikel di atas garis
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    const renderLoop = () => {
      drawFrame();
      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      renderLoop();
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-900 to-blue-700"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
