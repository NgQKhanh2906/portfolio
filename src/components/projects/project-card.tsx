import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { type ProjectFrontmatter } from "@/lib/validations/project-frontmatter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BrowserMockup } from "@/components/ui/browser-mockup";
import { TechBadge } from "./tech-badge";

export interface ProjectCardProps {
  project: ProjectFrontmatter;
}

/**
 * Clean URL formatting for BrowserMockup address bar
 */
export function getProjectMockupUrl(slug: string, demoLink?: string): string {
  if (slug === "portfolio") {
    return "nqkhanh.dev";
  }
  if (demoLink) {
    try {
      const parsed = new URL(demoLink);
      return parsed.host;
    } catch {
      return demoLink.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    }
  }
  return `${slug}.dev`;
}

/**
 * Portfolio Preview: Truthful 3-route architecture overview
 */
export function PortfolioMockupViewport() {
  const routes = [
    { path: "/", label: "Trang chủ & Hồ sơ năng lực" },
    { path: "/projects", label: "Case Study & Bộ lọc công nghệ" },
    { path: "/contact", label: "Liên hệ (Honeypot + HMAC)" },
  ] as const;

  return (
    <div
      data-testid="mockup-portfolio"
      className="flex h-full w-full flex-col justify-between bg-bg p-3 text-text font-mono select-none overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border pb-1.5 text-[10px] text-muted">
        <span className="font-semibold text-text">Next.js App Router</span>
        <span className="text-accent">3 Routes</span>
      </div>

      <div className="my-auto space-y-1.5 py-1">
        {routes.map((route) => (
          <div
            key={route.path}
            className="flex items-center justify-between gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 text-[10px]"
          >
            <span className="font-semibold text-accent shrink-0">{route.path}</span>
            <span className="text-muted truncate">{route.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-1.5 text-[9px] text-muted">
        <span>Static MDX Content</span>
        <span>Light / Dark</span>
      </div>
    </div>
  );
}

/**
 * Fallback Preview for projects without a cover image
 */
export function DefaultMockupViewport({ title }: { title?: string }) {
  return (
    <div
      data-testid="mockup-default"
      className="flex h-full w-full flex-col justify-between bg-bg p-3 text-text font-mono select-none overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border pb-1.5 text-[10px] text-muted">
        <span>CASE STUDY</span>
        <span className="text-accent">Architecture</span>
      </div>
      <div className="my-auto flex flex-col items-center justify-center text-center px-2">
        <span className="text-xs font-bold text-text truncate max-w-full">
          {title || "Software Project"}
        </span>
        <span className="mt-1 text-[10px] text-muted">
          Kiến trúc &amp; Mã nguồn công khai
        </span>
      </div>
      <div className="border-t border-border pt-1.5 flex items-center justify-between text-[9px] text-muted">
        <span>Documentation</span>
        <span>Source Code</span>
      </div>
    </div>
  );
}

/**
 * Mockup Viewport Router based on project slug
 */
export function ProjectMockupViewport({
  slug,
  title,
}: {
  slug: string;
  title?: string;
}) {
  if (slug === "portfolio") {
    return <PortfolioMockupViewport />;
  }
  return <DefaultMockupViewport title={title} />;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const maxVisibleTech = 4;
  const visibleTech = project.tech.slice(0, maxVisibleTech);
  const remainingCount = project.tech.length - maxVisibleTech;
  const mockupUrl = getProjectMockupUrl(project.slug, project.links?.demo);
  const hasRealCoverImage =
    typeof project.coverImage === "string" &&
    project.coverImage.startsWith("/images/projects/");
  const detailHref = `/projects/${project.slug}`;

  return (
    <Card className="p-0 overflow-hidden flex flex-col justify-between h-full transition-colors duration-base hover:border-border-strong">
      {/* Full-bleed Top Media Preview (No caption under image) */}
      <div>
        <Link
          href={detailHref}
          aria-label={`Xem chi tiết dự án ${project.title}`}
          className="group/media block border-b border-border bg-surface-2/40 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          {hasRealCoverImage ? (
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-2">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-300 group-hover/media:scale-[1.03]"
              />
            </div>
          ) : (
            <BrowserMockup
              url={mockupUrl}
              viewportClassName="aspect-[16/10]"
              className="w-full border-0 rounded-none shadow-none"
            >
              <ProjectMockupViewport slug={project.slug} title={project.title} />
            </BrowserMockup>
          )}
        </Link>

        {/* Card Content Header */}
        <div className="p-5 pb-0">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2 shrink-0">
              <Badge variant="accent" className="font-mono text-xs tabular-nums whitespace-nowrap shrink-0">
                {project.year}
              </Badge>
              {project.featured && (
                <Badge variant="neutral" className="font-mono text-[11px] whitespace-nowrap shrink-0">
                  Tiêu biểu
                </Badge>
              )}
            </div>
            <span className="font-mono text-xs text-muted truncate min-w-0">
              {project.role}
            </span>
          </div>

          <h3 className="text-lg font-bold text-text tracking-tight mb-2">
            <Link
              href={detailHref}
              className="transition-colors hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
            >
              {project.title}
            </Link>
          </h3>

          <p className="text-sm text-muted line-clamp-2 leading-relaxed">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Card Content Footer */}
      <div className="p-5 pt-4">
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-border/70">
          {visibleTech.map((slug) => (
            <TechBadge key={slug} slug={slug} />
          ))}
          {remainingCount > 0 && (
            <Badge variant="neutral" className="font-mono text-[11px] px-2 py-0.5 tabular-nums">
              +{remainingCount}
            </Badge>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
          <Link
            href={detailHref}
            className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 font-medium text-accent hover:underline rounded-md px-1 -ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span>Chi tiết Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-1">
            {project.links?.source && (
              <a
                href={project.links.source}
                target="_blank"
                rel="noreferrer"
                aria-label={`Mã nguồn dự án ${project.title} trên GitHub`}
                className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`Trải nghiệm dự án ${project.title}`}
                className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
