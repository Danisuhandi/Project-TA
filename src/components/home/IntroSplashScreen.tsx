"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Cpu } from "lucide-react";

let hasIntroPlayed = false;

type SplashPhase = "enter" | "loading" | "splitting" | "done";

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

function getBootStatusText(progress: number): string {
  if (progress < 30) return "INITIALIZING SMART ADMISSION CORE...";
  if (progress < 60) return "LOADING NEURAL KNOWLEDGE BASE...";
  if (progress < 90) return "SYNCING AI ASSISTANT & GATEWAY...";
  return "SYSTEM READY • PORTAL SPMB 2027";
}

export function IntroSplashScreen() {
  const pathname = usePathname();
  const isLoginRoute = pathname?.startsWith("/login") ?? false;
  const [isVisible, setIsVisible] = useState<boolean>(
    () => !hasIntroPlayed && !isLoginRoute
  );
  const [phase, setPhase] = useState<SplashPhase>("enter");
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    hasIntroPlayed = true;
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    document.body.style.overflow = "hidden";

    let progressRafId = 0;

    const loadingTimer = window.setTimeout(() => {
      setPhase("loading");
      const startTime = performance.now();
      const durationMs = 2200;

      const tickProgress = (now: number) => {
        const elapsed = now - startTime;
        const ratio = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - ratio, 2);
        setProgress(Math.round(eased * 100));
        if (ratio < 1) {
          progressRafId = window.requestAnimationFrame(tickProgress);
        }
      };

      progressRafId = window.requestAnimationFrame(tickProgress);
    }, 150);

    const splittingTimer = window.setTimeout(() => {
      setProgress(100);
      setPhase("splitting");
    }, 2550);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 3350);

    return () => {
      window.clearTimeout(loadingTimer);
      window.clearTimeout(splittingTimer);
      window.clearTimeout(doneTimer);
      window.cancelAnimationFrame(progressRafId);
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible || phase === "done") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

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

    const createNodes = (w: number, h: number): NeuralNode[] => {
      const count = Math.min(68, Math.max(48, Math.round((w * h) / 18000)));
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius: 1.4 + Math.random() * 1.8,
        color:
          idx % 3 === 0
            ? "rgba(34, 211, 238, 0.85)"
            : "rgba(186, 230, 253, 0.78)",
      }));
    };

    setupCanvas();
    let nodes = createNodes(width, height);

    const handleResize = () => {
      setupCanvas();
      nodes = createNodes(width, height);
    };

    const drawNeuralNetwork = () => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = 135;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = n.x - other.x;
          const dy = n.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDist) {
            const opacity = (1 - dist / linkDist) * 0.34;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawNeuralNetwork);
    };

    window.addEventListener("resize", handleResize);
    drawNeuralNetwork();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isVisible, phase]);

  if (!isVisible || phase === "done") {
    return null;
  }

  const isSplitting = phase === "splitting";
  const isEnter = phase === "enter";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${
        isSplitting ? "pointer-events-none" : ""
      }`}
    >
      {/* Tirai Gerbang Cahaya Kiri */}
      <div
        className={`pointer-events-none fixed inset-y-0 left-0 w-1/2 overflow-hidden border-r border-cyan-300/35 bg-gradient-to-br from-[#060E2B] via-[#0F1E57] to-[#09143B] shadow-[4px_0_30px_rgba(34,211,238,0.18)] transition-transform duration-[750ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_55%)]" />
      </div>

      {/* Tirai Gerbang Cahaya Kanan */}
      <div
        className={`pointer-events-none fixed inset-y-0 right-0 w-1/2 overflow-hidden border-l border-cyan-300/35 bg-gradient-to-bl from-[#060E2B] via-[#0F1E57] to-[#09143B] shadow-[-4px_0_30px_rgba(34,211,238,0.18)] transition-transform duration-[750ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.12),transparent_55%)]" />
      </div>

      {/* Garis Cahaya Pembelah Gerbang Tengah */}
      <div
        className={`pointer-events-none fixed inset-y-0 left-1/2 z-[2] w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-300/75 to-transparent transition-opacity duration-300 ${
          isSplitting ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Neural Network Canvas Layer */}
      <canvas
        ref={canvasRef}
        className={`pointer-events-none fixed inset-0 z-[1] h-full w-full transition-opacity duration-300 ${
          isSplitting ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Pendar Cahaya AI di Tengah */}
      <div
        className={`pointer-events-none absolute z-[3] flex items-center justify-center transition-opacity duration-300 ${
          isSplitting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute h-44 w-44 rounded-full bg-blue-500/20 blur-2xl" />
      </div>

      {/* Konten Tengah AI HUD, Optical Scan, Boot Status & Persentase */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 text-center transition-all duration-300 ${
          isSplitting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Area HUD + Sonar + AI Optical Scan Logo */}
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          {/* Gelombang Sonar Ganda */}
          <span className="animate-ai-sonar pointer-events-none absolute h-28 w-28 rounded-full border border-cyan-300/45" />
          <span className="animate-ai-sonar-delayed pointer-events-none absolute h-28 w-28 rounded-full border border-sky-300/35" />

          {/* Cincin HUD Luar */}
          <div className="animate-ai-hud pointer-events-none absolute inset-0 rounded-full border border-dashed border-sky-400/40">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sky-300" />
          </div>

          {/* Cincin HUD Dalam */}
          <div className="animate-ai-hud-reverse pointer-events-none absolute inset-5 rounded-full border border-cyan-300/30">
            <span className="absolute top-1/2 -left-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan-300" />
            <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-sky-300" />
          </div>

          {/* Kotak Logo dengan AI Optical Scan */}
          <div
            className={`relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-cyan-300/50 bg-[#0B1742]/60 p-0 shadow-[0_0_50px_rgba(34,211,238,0.3)] backdrop-blur-sm transition-all duration-500 sm:h-28 sm:w-28 ${
              isEnter ? "scale-90 opacity-85" : "scale-100 opacity-100"
            }`}
          >
            <Image
              src="/images/P1RB.png"
              alt="Logo SD My Dolphin Christian School"
              width={80}
              height={80}
              unoptimized
              priority
              className="h-full w-full scale-[1.08] object-contain drop-shadow-[0_0_16px_rgba(56,189,248,0.65)]"
            />

            {/* Garis Laser Pemindai AI */}
            <div className="animate-ai-scanline pointer-events-none absolute inset-x-0 z-10">
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
              <div className="h-3 w-full bg-gradient-to-b from-cyan-400/25 to-transparent" />
            </div>
          </div>
        </div>

        {/* Lencana Sistem AI */}
        <div
          className={`inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-cyan-200 uppercase transition-all duration-500 ${
            isEnter ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <Cpu className="h-3.5 w-3.5 text-cyan-300" strokeWidth={1.75} />
          <span>Smart Admission AI System</span>
        </div>

        <h2
          className={`mt-3 text-lg font-extrabold tracking-wider text-white uppercase drop-shadow-xs transition-all duration-500 sm:text-2xl ${
            isEnter ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          SD MY DOLPHIN CHRISTIAN SCHOOL
        </h2>

        <p
          className={`mt-1 text-xs font-medium tracking-wide text-blue-200/85 transition-all delay-75 duration-500 sm:text-sm ${
            isEnter ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          Terakreditasi A • Kota Bandar Lampung, Provinsi Lampung
        </p>

        {/* Status Boot AI Bertahap + Persentase */}
        <div
          className={`mt-5 w-60 transition-opacity duration-300 sm:w-72 ${
            isEnter ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-cyan-200/90 tabular-nums sm:text-[11px]">
            <span className="truncate">{getBootStatusText(progress)}</span>
            <span className="shrink-0 font-bold text-cyan-300">
              {progress}%
            </span>
          </div>

          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-300 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-[width] duration-75 ease-out"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
