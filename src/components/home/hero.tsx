"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  AtSign,
  Briefcase,
  Download,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const CORE_TECHS = [
  { slug: "java", label: "Java" },
  { slug: "springboot", label: "Spring Boot" },
  { slug: "react", label: "React" },
  { slug: "typescript", label: "TypeScript" },
  { slug: "mysql", label: "MySQL" },
  { slug: "tailwindcss", label: "Tailwind CSS" },
  { slug: "docker", label: "Docker" },
] as const;

type HeroSceneId = "fullstack" | "frontend" | "backend" | "creative";

interface HeroScene {
  id: HeroSceneId;
  label: string;
  speaker: string;
  description: string;
  calloutTop: string;
  calloutBottom: string;
}

const HERO_SCENES: readonly HeroScene[] = [
  {
    id: "fullstack",
    label: "Full-stack Lab",
    speaker: "Khánh · Full-stack Mode",
    description: siteConfig.tagline,
    calloutTop: "PTIT Năm 3 · Hà Nội",
    calloutBottom: "2 Dự án Live",
  },
  {
    id: "frontend",
    label: "Frontend Craft",
    speaker: "Khánh · Frontend Mode",
    description:
      "Chú trọng giao diện React, TypeScript & Tailwind CSS phản hồi nhanh, chuẩn WCAG 2.1 AA, đầy đủ 7 trạng thái tương tác và giữ dung lượng tải trang gọn nhẹ.",
    calloutTop: "React · TypeScript",
    calloutBottom: "UI 7 Trạng thái",
  },
  {
    id: "backend",
    label: "Backend Java",
    speaker: "Khánh · Backend Mode",
    description:
      "Xây dựng nền tảng REST API sạch với Java Spring Boot, Node.js / Express, MySQL, kiểm thử luồng dữ liệu tự động và chống bot bằng Honeypot + HMAC.",
    calloutTop: "Spring Boot · MySQL",
    calloutBottom: "REST API & Security",
  },
  {
    id: "creative",
    label: "Creative Media",
    speaker: "Khánh · Creative Mode",
    description:
      "Kết hợp tư duy kỹ thuật với thiết kế ấn phẩm Adobe Illustrator và dựng video truyền thông giúp sản phẩm vừa chạy ổn định vừa truyền tải câu chuyện hấp dẫn.",
    calloutTop: "Adobe Illustrator",
    calloutBottom: "Dựng video truyền thông",
  },
];

export function Hero() {
  const [activeSceneId, setActiveSceneId] = useState<HeroSceneId>("fullstack");
  const workModesText = siteConfig.workModes.join(" / ");
  const activeScene =
    HERO_SCENES.find((scene) => scene.id === activeSceneId) ?? HERO_SCENES[0]!;

  return (
    <section className="skyline-hero-bg relative overflow-hidden border-b border-border py-8 sm:py-10 lg:py-12 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center">
      {/* Subtle static dot grid (no flying ambient particles per user choice) */}
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-[0.14]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Title + Frosted Glass Interactive Greeting Dialog */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {siteConfig.openToWork && (
              <div
                style={{ "--enter-delay": "0ms" } as React.CSSProperties}
                className="animate-enter glass-surface inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-[11px] sm:text-xs font-mono font-medium text-accent leading-snug shadow-xs"
              >
                <span
                  className="h-2 w-2 shrink-0 aspect-square rounded-full bg-warm"
                  aria-hidden="true"
                />
                <span>{siteConfig.openToWorkLabel}</span>
              </div>
            )}

            <h1
              style={{ "--enter-delay": "60ms" } as React.CSSProperties}
              className="animate-enter mt-4 font-display text-4xl font-extrabold tracking-[-0.035em] text-text sm:text-5xl lg:text-[3.5rem] leading-[1.05] text-balance"
            >
              {siteConfig.name}
            </h1>

            <p
              style={{ "--enter-delay": "110ms" } as React.CSSProperties}
              className="animate-enter mt-2.5 text-base sm:text-xl font-bold text-accent text-balance"
            >
              {siteConfig.role} — Frontend React / Tailwind CSS &amp; Backend Java Spring Boot, MySQL
            </p>

            {/* PokeNexus-inspired Frosted Glass Dialog Card */}
            <div
              key={activeScene.id}
              className="animate-pop glass-surface mt-5 w-full rounded-[22px] border border-border p-5 sm:p-6 shadow-[0_18px_40px_-20px_rgba(37,99,235,0.22)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center rounded-full bg-canopy-bg px-3 py-1 font-mono text-[11px] font-bold text-canopy-text whitespace-nowrap">
                  {activeScene.speaker}
                </span>
                <ul
                  aria-label="Thông tin tổng quan"
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-mono text-muted"
                >
                  <li className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-warm shrink-0" aria-hidden="true" />
                    <span>{siteConfig.location}</span>
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>{workModesText}</span>
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <AtSign className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>{siteConfig.shortName}</span>
                  </li>
                </ul>
              </div>

              <p className="text-sm sm:text-base text-text max-w-[60ch] leading-relaxed text-pretty">
                {activeScene.description}
              </p>

              {/* Primary CTA Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-fg shadow-sm transition-all duration-fast hover:bg-accent-hover hover:-translate-y-[1px] hover:shadow-md active:translate-y-[1px] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>Xem dự án</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={siteConfig.resumePath}
                  download={siteConfig.resumeFileName}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-2.5 text-sm font-semibold text-text transition-all duration-fast hover:border-accent hover:bg-accent-soft hover:text-accent hover:-translate-y-[1px] active:translate-y-[1px] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tải CV (PDF)</span>
                </a>
              </div>
            </div>

            {/* Direct Social & Email Links */}
            <nav
              aria-label="Liên kết hồ sơ trực tiếp"
              style={{ "--enter-delay": "220ms" } as React.CSSProperties}
              className="animate-enter mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1"
            >
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub của Nguyễn Quốc Khánh"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs sm:text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-accent active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn của Nguyễn Quốc Khánh"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs sm:text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-accent active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook của Nguyễn Quốc Khánh"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs sm:text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-accent active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={`Gửi email đến ${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs sm:text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-accent active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Email</span>
              </a>
            </nav>
          </div>

          {/* Right Column: Floating Frosted Portrait Frame + 2 Non-Overlapping Callout Pills */}
          <div
            style={{ "--enter-delay": "120ms" } as React.CSSProperties}
            className="animate-enter lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[375px] pt-4 pb-6 px-3">
              {/* Top-left floating callout */}
              <div
                key={`top-${activeScene.id}`}
                className="animate-chip glass-surface absolute top-0 left-0 z-20 rounded-xl border border-border-strong px-3 py-1.5 text-xs font-bold text-accent shadow-sm"
              >
                {activeScene.calloutTop}
              </div>

              {/* Bottom-right floating warm callout (clear below caption) */}
              <div
                key={`bot-${activeScene.id}`}
                className="animate-chip absolute bottom-0 right-0 z-20 rounded-xl bg-canopy-accent px-3 py-1.5 text-xs font-bold text-[#10203A] shadow-sm"
              >
                {activeScene.calloutBottom}
              </div>

              {/* Floating Portrait Card */}
              <div className="animate-float glass-surface relative rounded-[26px] border border-border p-2.5 shadow-[0_20px_44px_-18px_rgba(37,99,235,0.28)]">
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[18px] bg-surface-2">
                  <Image
                    src={siteConfig.avatarPath}
                    alt={siteConfig.name}
                    width={460}
                    height={368}
                    priority
                    sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 375px"
                    className="h-full w-full object-cover transition-transform duration-500 ease-organic hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center gap-2 px-1.5 pt-2.5 pb-0.5 font-mono text-[11px] text-muted">
                  <span>PTIT · 2024–2029</span>
                  <span aria-hidden="true" className="opacity-50">
                    ·
                  </span>
                  <span className="font-semibold text-accent">@{siteConfig.shortName}</span>
                </div>
              </div>

              {/* Ground shadow synced with float animation */}
              <div
                aria-hidden="true"
                className="animate-float-shadow mx-auto mt-3 h-2.5 w-48 rounded-full bg-accent"
              />
            </div>
          </div>
        </div>

        {/* Bottom Frosted Glass Bar: Scene Switcher + Core Stack Chips */}
        <div
          style={{ "--enter-delay": "260ms" } as React.CSSProperties}
          className="animate-enter glass-surface mt-8 rounded-[20px] border border-border p-4 sm:p-5 flex flex-col gap-3.5 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <p className="font-mono text-[11px] font-bold text-accent uppercase tracking-[0.08em] shrink-0">
              Chọn góc nhìn năng lực
            </p>
            <div
              role="group"
              aria-label="Chuyển đổi góc nhìn giới thiệu"
              className="flex flex-wrap items-center gap-2"
            >
              {HERO_SCENES.map((scene) => {
                const isActive = scene.id === activeSceneId;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-pressed={isActive}
                    data-state={isActive ? "selected" : "default"}
                    onClick={() => setActiveSceneId(scene.id)}
                    className={cn(
                      "inline-flex min-h-[40px] sm:min-h-[34px] items-center rounded-full border px-3.5 py-1 text-xs font-bold transition-all duration-fast active:translate-y-[1px] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
                      isActive
                        ? "border-canopy-accent bg-canopy-accent text-[#10203A] shadow-xs"
                        : "border-border-strong bg-surface text-text hover:border-accent hover:text-accent hover:-translate-y-[1px]",
                    )}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <p className="font-mono text-[11px] font-semibold text-muted uppercase tracking-[0.1em] shrink-0">
              Công nghệ trọng tâm
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CORE_TECHS.map((tech) => (
                <Link
                  key={tech.slug}
                  href={`/projects?tech=${tech.slug}`}
                  className="inline-flex min-h-[44px] sm:min-h-[34px] items-center rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-mono font-medium text-text transition-all duration-fast hover:border-accent hover:bg-accent-soft hover:text-accent hover:-translate-y-[1px] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
                >
                  {tech.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
