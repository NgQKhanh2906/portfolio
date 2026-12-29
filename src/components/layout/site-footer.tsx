import React from "react";
import Link from "next/link";
import { Facebook, GitCommit, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "./container";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const commitSha = process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local";
  const buildDate =
    process.env.NEXT_PUBLIC_BUILD_TIME || new Date().toISOString().split("T")[0];

  return (
    <footer className="mt-auto border-t border-canopy-border bg-canopy-bg py-12 text-sm text-canopy-muted">
      <Container>
        {/* Top Row: Identity & Quick Links / Socials */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5 font-display text-base font-bold text-canopy-text">
              <span className="h-2.5 w-2.5 rounded-full bg-canopy-accent shrink-0" aria-hidden="true" />
              <span>{siteConfig.name}</span>
              <span className="text-canopy-muted/60 font-mono text-xs">/</span>
              <span className="text-canopy-muted font-mono text-xs font-medium">{siteConfig.role}</span>
            </div>
            <p className="text-xs text-canopy-muted max-w-md leading-relaxed">
              Xây dựng với Next.js App Router, TypeScript và Tailwind CSS theo phong cách Skyline Arcade Glass.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <nav aria-label="Điều hướng cuối trang" className="flex flex-wrap items-center gap-1">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] sm:min-h-[36px] items-center rounded-full px-3 text-xs font-medium text-canopy-muted transition-colors hover:bg-canopy-surface hover:text-canopy-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canopy-bg"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub của Nguyễn Quốc Khánh"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-canopy-border bg-canopy-surface text-canopy-muted transition-all hover:border-canopy-accent hover:text-canopy-accent hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canopy-bg"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn của Nguyễn Quốc Khánh"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-canopy-border bg-canopy-surface text-canopy-muted transition-all hover:border-canopy-accent hover:text-canopy-accent hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canopy-bg"
              >
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook của Nguyễn Quốc Khánh"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-canopy-border bg-canopy-surface text-canopy-muted transition-all hover:border-canopy-accent hover:text-canopy-accent hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canopy-bg"
              >
                <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={`Gửi email đến ${siteConfig.email}`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-canopy-border bg-canopy-surface text-canopy-muted transition-all hover:border-canopy-accent hover:text-canopy-accent hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopy-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canopy-bg"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar: Copyright & Telemetry */}
        <div className="mt-7 pt-5 border-t border-canopy-border flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs">
          <p className="text-canopy-muted">
            © {currentYear} {siteConfig.name}. Bản quyền mã nguồn theo giấy phép MIT.
          </p>

          <div className="flex items-center gap-2 font-mono text-canopy-muted tabular-nums">
            <GitCommit className="h-3.5 w-3.5 text-canopy-accent shrink-0" aria-hidden="true" />
            <span>commit:</span>
            <span className="font-semibold text-canopy-text">{commitSha}</span>
            <span aria-hidden="true">/</span>
            <span>build:</span>
            <span>{buildDate}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
