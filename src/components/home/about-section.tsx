import React from "react";
import Link from "next/link";
import {
  Award,
  ArrowRight,
  Calendar,
  CheckCircle2,
  FolderGit2,
  Github,
} from "lucide-react";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/ui/reveal";

const STAT_ICONS = {
  Calendar,
  FolderGit2,
  CheckCircle2,
  Github,
  Award,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-canopy-bg text-canopy-text border-y border-canopy-border overflow-hidden"
    >
      <Container>
        <Reveal>
          <SectionHeading
            tone="canopy"
            monoLabel="01 / ABOUT"
            title="Đôi nét về mình"
            description="Tư duy phát triển phần mềm, học vấn và định hướng nghề nghiệp."
          />

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            {/* Left Column: Narrative Biography */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-canopy-text leading-snug">
                Chú trọng nền tảng kỹ thuật vững chắc và trải nghiệm người dùng rõ ràng
              </h3>

              <div className="space-y-4 text-base text-canopy-muted leading-relaxed max-w-[62ch]">
                {profile.about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/projects"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-canopy-accent px-5 py-2.5 text-sm font-semibold text-[#10203A] shadow-sm transition-all duration-fast hover:brightness-105 hover:-translate-y-[1px] active:translate-y-[1px] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canopy-bg"
                >
                  <span>Khám phá các Case Study</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-fast group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Column: Collectible Developer Pass Card (PASS #2026) */}
            <div className="lg:col-span-6">
              <div className="pass-shine rounded-2xl border border-canopy-border bg-canopy-surface p-5 sm:p-6 shadow-[0_22px_48px_-18px_rgba(0,0,0,0.45)]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-canopy-border">
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-canopy-accent">
                      PASS #2026 · THẺ HỒ SƠ KỸ SƯ
                    </div>
                    <div className="font-display text-base font-bold text-canopy-text mt-0.5">
                      {siteConfig.name} (PTIT K2024–2029)
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-canopy-accent px-3 py-1 text-[11px] font-bold text-[#10203A]">
                    Sẵn sàng Intern
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-5">
                  {profile.stats.map((stat, index) => {
                    const IconComponent =
                      STAT_ICONS[stat.icon as keyof typeof STAT_ICONS] ?? Calendar;

                    return (
                      <div
                        key={index}
                        className="rounded-xl border border-canopy-border bg-canopy-bg p-5 flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="font-mono text-[11px] font-semibold text-canopy-accent tabular-nums">
                            0{index + 1}
                          </span>
                          <span className="flex h-8 w-8 shrink-0 aspect-square items-center justify-center rounded-full border border-canopy-border bg-canopy-surface">
                            <IconComponent
                              className="h-4 w-4 shrink-0 text-canopy-accent"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                        <div>
                          <div className="font-mono text-2xl font-bold tracking-tight tabular-nums text-canopy-text">
                            {stat.value}
                          </div>
                          <div className="font-display text-sm font-semibold text-canopy-text mt-1">
                            {stat.label}
                          </div>
                          <div className="text-xs text-canopy-muted mt-1 leading-relaxed">
                            {stat.subtext}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-canopy-border font-mono text-[11px] text-canopy-muted">
                  <span>Hồ sơ xác thực qua dự án thực tế</span>
                  <span className="font-semibold text-canopy-text">@{siteConfig.shortName}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
