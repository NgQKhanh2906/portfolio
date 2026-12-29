"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillGroups, type SkillLevel } from "@/data/skills";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SkillGroup } from "./skill-group";
import { cn } from "@/lib/utils";

type LevelFilter = "all" | SkillLevel;

const LEVEL_FILTERS: readonly { value: LevelFilter; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "Đã làm dự án", label: "Đã làm dự án" },
  { value: "Cơ bản", label: "Cơ bản" },
  { value: "Bổ trợ", label: "Bổ trợ" },
];

const TECH_CONNECTOR = [
  { name: "React", matches: [0, 1], count: "2 bằng chứng" },
  { name: "Tailwind CSS", matches: [0, 1], count: "2 bằng chứng" },
  { name: "Spring Boot", matches: [0, 2], count: "2 bằng chứng" },
  { name: "MySQL", matches: [0, 2], count: "2 bằng chứng" },
  { name: "TypeScript", matches: [0, 1], count: "2 bằng chứng" },
  { name: "Docker & Git", matches: [1, 2], count: "2 bằng chứng" },
] as const;

const PROOF_TARGETS = [
  {
    title: "PokeNexus Web App",
    sub: "Tra cứu 1.025 Pokémon, bảng so sánh, đội hình VGC & chạy offline",
    href: "/projects/pokenexus",
  },
  {
    title: "Portfolio Web Application",
    sub: "Next.js 14 App Router, strict TypeScript, unit test & E2E CDP",
    href: "/projects/portfolio",
  },
  {
    title: "Nền tảng PTIT & Lab",
    sub: "Học bổng KKHT năm nhất, chứng chỉ MOS & quy trình Git PR/Review",
    href: "#journey",
  },
] as const;

export function SkillsSection() {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("all");
  const [selectedTechIndex, setSelectedTechIndex] = useState<number>(0);

  const activeTech = TECH_CONNECTOR[selectedTechIndex] ?? TECH_CONNECTOR[0];

  const filteredGroups = useMemo(() => {
    if (selectedLevel === "all") return skillGroups;
    return skillGroups
      .map((group) => ({
        ...group,
        skills: group.skills.filter((s) => s.level === selectedLevel),
      }))
      .filter((group) => group.skills.length > 0);
  }, [selectedLevel]);

  return (
    <section id="skills" className="py-20 md:py-28 bg-bg">
      <Container>
        <Reveal>
          <SectionHeading
            monoLabel="02 / SKILLS"
            title="Kỹ năng chuyên môn"
            description="Phân loại trung thực theo mức độ thực hành dự án thực tế — không dùng thanh phần trăm tự chấm điểm."
            action={
              <div
                role="group"
                aria-label="Lọc kỹ năng theo mức độ"
                className="flex flex-wrap items-center gap-2"
              >
                {LEVEL_FILTERS.map((item) => (
                  <Button
                    key={item.value}
                    type="button"
                    variant="secondary"
                    size="sm"
                    selected={selectedLevel === item.value}
                    onClick={() => setSelectedLevel(item.value)}
                    className="rounded-full min-h-[40px] px-3.5 font-mono text-xs"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            }
          />

          {/* Interactive Skill-to-Proof Map (inspired by PokeNexus Type Ring) */}
          <div className="glass-surface mb-10 rounded-2xl border border-border p-5 sm:p-6 shadow-[0_14px_34px_-22px_rgba(37,99,235,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-warm">
                  Bản đồ tương tác (bấm công nghệ để xem liên kết)
                </p>
                <h3 className="font-display text-lg font-bold text-text mt-0.5">
                  Đang kiểm tra: {activeTech.name}
                </h3>
              </div>
              <span className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-bold text-accent">
                Khớp {activeTech.matches.length} nhóm bằng chứng
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Left: Tech Selector Pills */}
              <div
                role="group"
                aria-label="Chọn công nghệ kiểm chứng"
                className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2"
              >
                {TECH_CONNECTOR.map((tech, idx) => {
                  const isActive = idx === selectedTechIndex;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTechIndex(idx)}
                      className={cn(
                        "flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm font-bold transition-all duration-fast active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
                        isActive
                          ? "border-accent bg-accent text-accent-fg shadow-xs"
                          : "border-border bg-surface text-text hover:border-accent hover:text-accent",
                      )}
                    >
                      <span>{tech.name}</span>
                      <span className="hidden sm:inline font-mono text-[10px] font-medium opacity-85">
                        {tech.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Middle: Dynamic SVG Curved Connector Lines (Desktop) */}
              <div className="hidden lg:flex lg:col-span-2 items-center justify-center" aria-hidden="true">
                <svg viewBox="0 0 120 220" className="h-[220px] w-full max-w-[120px]">
                  {PROOF_TARGETS.map((proof, pIdx) => {
                    const isHit = (activeTech.matches as readonly number[]).includes(pIdx);
                    const yStart = 20 + selectedTechIndex * 36;
                    const yEnd = pIdx === 0 ? 36 : pIdx === 1 ? 110 : 184;
                    return (
                      <path
                        key={proof.title}
                        d={`M4 ${yStart} C58 ${yStart}, 62 ${yEnd}, 116 ${yEnd}`}
                        fill="none"
                        stroke={isHit ? "var(--color-warm)" : "var(--color-border-strong)"}
                        strokeWidth={isHit ? 3 : 1.5}
                        strokeDasharray={isHit ? undefined : "5 5"}
                        strokeLinecap="round"
                        className="transition-all duration-base"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Right: Proof Target Cards */}
              <div className="lg:col-span-6 space-y-3">
                {PROOF_TARGETS.map((proof, pIdx) => {
                  const isHit = (activeTech.matches as readonly number[]).includes(pIdx);
                  return (
                    <Link
                      key={proof.title}
                      href={proof.href}
                      data-matched={isHit ? "true" : "false"}
                      className={cn(
                        "block rounded-xl border p-4 transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
                        isHit
                          ? "border-warm bg-accent-soft opacity-100 hover:-translate-y-[1px]"
                          : "border-border bg-surface opacity-60 hover:opacity-90",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-text inline-flex items-center gap-1.5">
                          <span>{proof.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold",
                            isHit
                              ? "bg-canopy-accent text-[#10203A]"
                              : "bg-surface-2 text-muted",
                          )}
                        >
                          {isHit ? "Khớp kỹ năng" : "Ngoài ngữ cảnh"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-muted leading-relaxed">
                        {proof.sub}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredGroups.map((group) => (
              <SkillGroup key={group.groupName} group={group} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
