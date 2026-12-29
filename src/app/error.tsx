"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, Mail, RotateCcw } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Error boundary captured runtime failure
  }, [error]);

  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center py-16">
      <Container size="narrow">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-status-danger/25 bg-status-danger-soft text-status-danger">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-status-danger">
                500 / RUNTIME_ERROR
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text">
                Đã có lỗi xảy ra
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Hệ thống gặp sự cố không mong muốn trong khi xử lý yêu cầu. Bạn có thể thử tải lại phần nội dung này hoặc quay về trang chủ.
          </p>

          <div className="mt-5 rounded-lg border border-border bg-surface-2/60 p-3.5 font-mono text-xs text-muted space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span>Trạng thái:</span>
              <span className="text-text font-semibold">HTTP_500_RUNTIME_FAULT</span>
            </div>
            {error.digest && (
              <div className="flex items-center justify-between gap-2">
                <span>Digest ID:</span>
                <span className="text-accent font-semibold break-all">{error.digest}</span>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={() => reset()}
              iconLeft={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
              className="min-h-[44px] rounded-full px-5"
            >
              Thử lại
            </Button>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2 text-sm font-medium text-text transition-all hover:border-accent hover:bg-accent-soft/50 hover:text-accent active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Về trang chủ</span>
            </Link>
          </div>

          <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>Nếu lỗi tiếp tục xuất hiện, vui lòng liên hệ trực tiếp:</span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-accent hover:underline"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
