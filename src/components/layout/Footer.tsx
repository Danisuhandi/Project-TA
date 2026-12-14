"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

const PORTAL_LINKS = [
  { id: "portal-alur-syarat", label: "Alur & Syarat SPMB", href: "/alur-syarat" },
  { id: "portal-daftar", label: "Pendaftaran Wali Murid", href: "/daftar" },
  { id: "portal-cek-status", label: "Cek Status Berkas", href: "/cek-status" },
  { id: "portal-login-tu", label: "Login Staf Tata Usaha", href: "/login" },
  { id: "portal-login-kepsek", label: "Login Kepala Sekolah", href: "/login" },
] as const;

const SERVICE_LINKS = [
  { id: "service-profil", label: "Profil Sekolah", href: "/profil" },
  { id: "service-akademik", label: "Akademik & Kurikulum", href: "/akademik" },
  {
    id: "service-kesiswaan",
    label: "Kesiswaan & Ekstrakurikuler",
    href: "/kesiswaan",
  },
  { id: "service-guru-staf", label: "Dewan Guru & Staf", href: "/#guru-staf" },
  { id: "service-galeri-video", label: "Galeri Video", href: "/#galeri-video" },
  {
    id: "service-warta",
    label: "Warta & Pengumuman",
    href: "/#warta-pengumuman",
  },
] as const;

interface FooterParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const PARTICLE_LINK_DISTANCE = 120;
const CURSOR_LINK_RADIUS = 150;

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const footerEl = footerRef.current;
    const canvas = canvasRef.current;
    if (!footerEl || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = footerEl.clientWidth;
    let height = footerEl.clientHeight;
    let animationFrameId = 0;

    const createParticles = (w: number, h: number): FooterParticle[] => {
      const count = Math.min(65, Math.max(55, Math.round((w * h) / 9000)));
      return Array.from({ length: count }, (_, index) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: 1.5 + Math.random() * 1.5,
        color:
          index % 2 === 0
            ? "rgba(56, 189, 248, 0.85)"
            : "rgba(186, 230, 253, 0.8)",
      }));
    };

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = footerEl.clientWidth;
      height = footerEl.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    let particles = createParticles(width, height);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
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

        // Garis konstelasi antar partikel berdekatan
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < PARTICLE_LINK_DISTANCE) {
            const opacity = (1 - dist / PARTICLE_LINK_DISTANCE) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Garis interaksi ke titik kursor
        if (mouseRef.current.active) {
          const dxMouse = p.x - mouseRef.current.x;
          const dyMouse = p.y - mouseRef.current.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);

          if (distMouse < CURSOR_LINK_RADIUS) {
            const opacity = (1 - distMouse / CURSOR_LINK_RADIUS) * 0.45;
            ctx.beginPath();
            ctx.moveTo(mouseRef.current.x, mouseRef.current.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Pendar cahaya lembut di titik kursor
      if (mouseRef.current.active) {
        const glow = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          90
        );
        glow.addColorStop(0, "rgba(125, 211, 252, 0.25)");
        glow.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, 90, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }

      // Gambar partikel titik cahaya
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

    const handleResize = () => {
      syncCanvasSize();
      particles = createParticles(width, height);
      if (prefersReducedMotion) {
        drawFrame();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(footerEl);

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      renderLoop();
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#16265C] via-[#121F4B] to-[#0E183C] text-white"
    >
      {/* Lapisan Visual Latar Belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Garis Kilau Tepi Atas Footer */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent" />

        {/* Pendar Cahaya Aurora */}
        <div className="absolute -top-24 -left-20 h-72 w-72 animate-pulse rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -right-16 -bottom-24 h-80 w-80 animate-pulse rounded-full bg-cyan-400/15 blur-3xl" />

        {/* Canvas Konstelasi Cahaya Interaktif */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Bingkai Geometri Pelengkap (Sisi Kiri Tengah) */}
        <div className="pointer-events-none select-none absolute top-1/2 -left-10 z-0 h-36 w-36 -translate-y-1/2 rotate-12 rounded-[26px] border border-white/[0.05] bg-white/[0.025] sm:h-44 sm:w-44" />

        {/* Bingkai Watermark Logo My Dolphin (Sisi Kanan Tengah) */}
        <div className="pointer-events-none select-none absolute top-[44%] right-6 z-0 flex h-40 w-40 -translate-y-1/2 -rotate-12 items-center justify-center rounded-[28px] border border-white/[0.07] bg-white/[0.035] sm:right-10 sm:h-48 sm:w-48 lg:right-12">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.06] p-2.5 sm:h-28 sm:w-28">
            <Image
              src="/images/P1RB.png"
              alt=""
              width={112}
              height={112}
              unoptimized
              className="h-full w-full object-contain opacity-25 grayscale contrast-125"
            />
          </div>
        </div>
      </div>

      {/* Grid Konten Utama */}
      <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-8 px-4 py-8 sm:grid-cols-2 sm:px-6 sm:py-10 lg:grid-cols-[1.35fr_0.95fr_0.9fr_1.35fr] lg:gap-8 lg:px-8">
        {/* Kolom 1 — Identitas & Akreditasi Sekolah */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
              <Image
                src="/images/P1RB.png"
                alt="Logo SD My Dolphin Christian School"
                width={36}
                height={36}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm leading-snug font-bold text-white sm:text-base">
                SD My Dolphin Christian School
              </p>
              <p className="mt-0.5 text-xs text-blue-200/75">
                Kota Bandar Lampung
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-blue-100/80 sm:text-[13px]">
            Mewujudkan generasi unggul, berkarakter Kristiani, cerdas, dan
            menguasai teknologi melalui pendidikan dasar berkualitas di Kota
            Bandar Lampung.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-blue-100">
              <ShieldCheck
                className="h-3.5 w-3.5 text-blue-300"
                strokeWidth={1.75}
              />
              <span>Terakreditasi B</span>
            </span>
            <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-blue-100 tabular-nums">
              SPMB TA 2027/2028
            </span>
          </div>
        </div>

        {/* Kolom 2 — Portal Masuk Pengguna */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            PORTAL MASUK PENGGUNA
          </h3>
          <ul className="flex flex-col items-center space-y-2.5 sm:items-start">
            {PORTAL_LINKS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-blue-100/80 transition-colors hover:text-white sm:justify-start sm:text-[13px]"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-blue-300/80"
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3 — Tautan Layanan */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            TAUTAN LAYANAN
          </h3>
          <ul className="flex flex-col items-center space-y-2.5 sm:items-start">
            {SERVICE_LINKS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-blue-100/80 transition-colors hover:text-white sm:justify-start sm:text-[13px]"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-blue-300/80"
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4 — Sekretariat & Lokasi */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            SEKRETARIAT &amp; LOKASI
          </h3>
          <ul className="flex flex-col items-center space-y-2.5 sm:items-start">
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <MapPin
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span>
                Jl. Selat Malaka 3 Gg. Selat Sunda IV No. 9, Panjang Selatan,
                Kec. Panjang, Kota Bandar Lampung, Lampung
              </span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Phone
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">0812-7249-733</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Mail
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span>info@sdmydolphin.sch.id</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Globe
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span>sdmydolphin.sch.id</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Clock
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">
                Pelayanan: Senin - Jumat (07.30 - 15.00 WIB)
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bar Hak Cipta Paling Bawah */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A1128] py-3 text-center text-xs text-blue-200/75">
        <div className="mx-auto flex max-w-[1380px] items-center justify-center px-4 sm:px-6 lg:px-8">
          © 2026 SD My Dolphin Christian School. Hak Cipta Dilindungi
          Undang-Undang.
        </div>
      </div>
    </footer>
  );
}
