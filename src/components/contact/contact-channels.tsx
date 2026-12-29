"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Facebook,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/data/site-config";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function ContactChannels() {
  const { isCopied, copy } = useCopyToClipboard(2000);

  return (
    <div className="flex flex-col gap-6">
      {/* Direct Channels Card (Flat hairline-divided rows, no nested cards) */}
      <Card className="p-0 overflow-hidden">
        <div className="bg-surface-2/40 px-6 py-5 border-b border-border">
          {siteConfig.openToWork && (
            <div className="mb-3 flex items-center gap-2">
              <Badge variant="accent">
                <span
                  className="h-1.5 w-1.5 shrink-0 aspect-square rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{siteConfig.openToWorkLabel}</span>
              </Badge>
            </div>
          )}

          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            <span className="h-px w-4 bg-accent shrink-0" aria-hidden="true" />
            <span>02 / DIRECT_CHANNELS</span>
          </p>
          <h3 className="mt-1.5 text-base font-bold text-text">Kênh liên hệ trực tiếp</h3>
          <p className="mt-1 text-sm text-muted leading-relaxed">
            Bạn có thể gửi email trực tiếp hoặc tải CV để xem chi tiết học vấn và dự án.
          </p>
        </div>

        <div className="divide-y divide-border">
          <div className="flex items-center justify-between gap-2 px-6 py-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 min-w-0 flex-1 rounded-md py-1 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span className="flex h-9 w-9 shrink-0 aspect-square items-center justify-center rounded-md bg-accent/12 text-accent border border-accent/25">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-muted uppercase tracking-wider">Email</p>
                <p className="text-sm font-mono font-semibold text-text truncate">
                  {siteConfig.email}
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={() => void copy(siteConfig.email)}
              aria-label={isCopied ? "Đã sao chép địa chỉ email" : "Sao chép địa chỉ email"}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-border bg-surface-2 px-2.5 text-xs font-mono text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {isCopied ? (
                <>
                  <Check className="h-4 w-4 text-status-success" aria-hidden="true" />
                  <span className="text-status-success">Đã chép</span>
                </>
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 px-6 py-4">
            <span className="flex h-9 w-9 shrink-0 aspect-square items-center justify-center rounded-md bg-surface-2 text-muted border border-border">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-mono text-muted uppercase tracking-wider">Khu vực</p>
              <p className="text-sm font-medium text-text">
                {siteConfig.location} ({siteConfig.timezone})
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-surface-2/30 px-6 py-4">
          <a
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tải CV (PDF)</span>
          </a>
        </div>
      </Card>

      {/* Social Links & Case Studies Ledger Card */}
      <Card className="p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-surface-2/40">
          <h3 className="text-base font-bold text-text">Mạng xã hội &amp; Mã nguồn</h3>
          <p className="mt-1 text-xs text-muted">
            Theo dõi các dự án cá nhân và hồ sơ chuyên môn tại:
          </p>
        </div>

        <div className="divide-y divide-border">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] items-center justify-between px-6 py-3.5 text-sm font-medium text-text transition-colors hover:bg-surface-2/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Github className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <span className="truncate">GitHub (@{siteConfig.githubUsername})</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] items-center justify-between px-6 py-3.5 text-sm font-medium text-text transition-colors hover:bg-surface-2/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Linkedin className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <span className="truncate">LinkedIn ({siteConfig.name})</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] items-center justify-between px-6 py-3.5 text-sm font-medium text-text transition-colors hover:bg-surface-2/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Facebook className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <span className="truncate">Facebook ({siteConfig.shortName})</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
          </a>

          <Link
            href="/projects"
            className="flex min-h-[48px] items-center justify-between bg-surface-2/30 px-6 py-3.5 text-sm font-semibold text-accent transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          >
            <span className="flex items-center gap-2.5">
              <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Xem các Dự án tiêu biểu</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </Card>
    </div>
  );
}
