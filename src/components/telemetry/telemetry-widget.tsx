"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Github,
  GitPullRequest,
  BookMarked,
  Users,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { type GitHubTelemetryData } from "@/lib/github";
import { siteConfig } from "@/data/site-config";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { GitHubActivityList } from "./github-activity-list";
import { DeployInfo } from "./deploy-info";

export function TelemetryWidget() {
  const [data, setData] = useState<GitHubTelemetryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadTelemetry = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/telemetry");
      if (!res.ok) throw new Error("Network response was not ok");
      const json = (await res.json()) as GitHubTelemetryData;
      setData(json);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTelemetry();
  }, [loadTelemetry]);

  const reposDisplay =
    !loading && data && typeof data.publicRepos === "number"
      ? data.publicRepos
      : "--";
  const contribsDisplay =
    !loading && data && typeof data.totalContributions === "number"
      ? data.totalContributions
      : "--";
  const followersDisplay =
    !loading && data && typeof data.followers === "number"
      ? data.followers
      : "--";

  return (
    <Card className="p-0 overflow-hidden">
      {/* Top Bar: Stats & Status Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border bg-surface-2/40 px-6 py-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-base font-bold text-text">
              GitHub &amp; System Telemetry
            </h3>
            {loading ? (
              <Badge variant="neutral" className="text-[10px] py-0.5">
                Đang tải dữ liệu...
              </Badge>
            ) : error && !data ? (
              <Badge variant="warning" className="text-[10px] py-0.5">
                Mất kết nối API
              </Badge>
            ) : data?.isFallback ? (
              <Badge variant="warning" className="text-[10px] py-0.5">
                Chế độ Offline / Fallback
              </Badge>
            ) : (
              <Badge variant="accent" className="text-[10px] py-0.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                  aria-hidden="true"
                />
                Đồng bộ GitHub API
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted">
            Dữ liệu hoạt động công khai được cache tự động theo chu kỳ 3600 giây (ISR).
          </p>
        </div>

        {/* Hairline-Divided 3-Metric Strip */}
        <div className="inline-flex flex-wrap sm:flex-nowrap divide-x divide-border rounded-md border border-border bg-surface overflow-hidden self-start sm:self-auto tabular-nums">
          <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs">
            <BookMarked className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
            <span className="font-mono font-bold text-text">{reposDisplay}</span>
            <span className="text-muted text-[11px]">repos</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs">
            <GitPullRequest className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
            <span className="font-mono font-bold text-text">{contribsDisplay}</span>
            <span className="text-muted text-[11px]">contribs</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs">
            <Users className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
            <span className="font-mono font-bold text-text">{followersDisplay}</span>
            <span className="text-muted text-[11px]">followers</span>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="p-6">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-5">
            <div className="md:col-span-3 space-y-3">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
            <div className="md:col-span-2">
              <Skeleton className="h-44 w-full" />
            </div>
          </div>
        ) : error && !data ? (
          <div role="alert" className="py-8 text-center text-sm text-muted space-y-4">
            <p>Không thể kết nối đến GitHub API vào lúc này.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                loading={loading}
                onClick={() => void loadTelemetry()}
                iconLeft={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />}
                className="min-h-[44px] rounded-full px-4"
              >
                Thử tải lại
              </Button>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <span>Xem hoạt động trực tiếp tại GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-5 items-start">
            {/* Left: GitHub Activity (3 cols) */}
            <div className="md:col-span-3">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-muted uppercase tracking-wider">
                  Hoạt động gần nhất
                </span>
                <span className="font-mono text-[11px] text-muted flex items-center gap-1">
                  <RefreshCw className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Mỗi giờ một lần
                </span>
              </div>
              <GitHubActivityList events={data?.recentEvents ?? []} />
            </div>

            {/* Right: Deploy Info (2 cols) */}
            <div className="md:col-span-2">
              <div className="mb-3">
                <span className="font-mono text-xs font-semibold text-muted uppercase tracking-wider">
                  Trạng thái hệ thống
                </span>
              </div>
              <DeployInfo />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="border-t border-border bg-surface-2/30 px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span className="text-xs text-muted font-mono tabular-nums">
          Cập nhật lúc:{" "}
          {data?.updatedAt
            ? new Date(data.updatedAt).toLocaleTimeString("vi-VN")
            : "--"}
        </span>
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] sm:min-h-[36px] items-center justify-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Trang cá nhân GitHub</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}
