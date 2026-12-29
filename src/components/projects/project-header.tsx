import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Calendar, User, Users, Clock } from "lucide-react";
import { type ProjectFrontmatter } from "@/lib/validations/project-frontmatter";
import { Button } from "@/components/ui/button";
import { TechBadge } from "./tech-badge";
import { ViewCounter } from "./view-counter";

export interface ProjectHeaderProps {
  project: ProjectFrontmatter;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <header className="border-b border-border pb-10 mb-10">
      {/* Back button */}
      <Link
        href="/projects"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-muted hover:text-text font-mono mb-4 -ml-1 px-1 rounded-md transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
        <span>Quay lại tất cả dự án</span>
      </Link>

      {/* Monospace section indicator & View Counter */}
      <div className="flex items-center justify-between gap-4 mb-2.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent">
          <span className="h-px w-5 bg-accent shrink-0" aria-hidden="true" />
          <span>CASE STUDY / {project.year}</span>
        </div>
        <ViewCounter slug={project.slug} />
      </div>

      {/* Title */}
      <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-text mb-4 text-balance">
        {project.title}
      </h1>

      {/* Summary */}
      <p className="text-base sm:text-lg text-muted max-w-[68ch] leading-relaxed mb-8 text-pretty">
        {project.summary}
      </p>

      {/* Hairline-Divided Meta Specifications Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden mb-6">
        <div className="bg-surface p-4 flex items-start gap-2.5">
          <Calendar className="h-4 w-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="block text-[11px] font-mono text-muted uppercase tracking-wider">Năm</span>
            <span className="font-mono text-xs font-semibold text-text tabular-nums">{project.year}</span>
          </div>
        </div>

        <div className="bg-surface p-4 flex items-start gap-2.5 min-w-0">
          <User className="h-4 w-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <span className="block text-[11px] font-mono text-muted uppercase tracking-wider">Vai trò</span>
            <span className="text-xs font-semibold text-text truncate block">{project.role}</span>
          </div>
        </div>

        <div className="bg-surface p-4 flex items-start gap-2.5">
          <Users className="h-4 w-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="block text-[11px] font-mono text-muted uppercase tracking-wider">Quy mô</span>
            <span className="text-xs font-semibold text-text">{project.teamSize}</span>
          </div>
        </div>

        <div className="bg-surface p-4 flex items-start gap-2.5">
          <Clock className="h-4 w-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="block text-[11px] font-mono text-muted uppercase tracking-wider">Thời gian</span>
            <span className="font-mono text-xs font-semibold text-text tabular-nums">{project.period}</span>
          </div>
        </div>
      </div>

      {/* Technologies & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono text-muted mr-1">Stack:</span>
          {project.tech.map((slug) => (
            <TechBadge key={slug} slug={slug} />
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {project.links?.source && (
            <Link
              href={project.links.source}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                variant="secondary"
                size="sm"
                iconLeft={<Github className="h-3.5 w-3.5" />}
              >
                Mã nguồn
              </Button>
            </Link>
          )}

          {project.links?.demo && (
            <Link
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                size="sm"
                iconRight={<ExternalLink className="h-3.5 w-3.5" />}
              >
                Trải nghiệm
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
