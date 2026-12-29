import React from "react";
import Link from "next/link";
import { FolderGit2, Home } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Kbd } from "@/components/ui/kbd";
import { NotFoundInteractive } from "@/components/error/not-found-interactive";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center py-12 md:py-16">
      <Container size="narrow">
        <div className="text-center">
          <div className="font-mono text-sm font-semibold uppercase tracking-wider text-accent mb-3">
            404 / NOT FOUND
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
            Không tìm thấy trang
          </h1>
          <p className="mt-3 text-sm text-muted sm:text-base max-w-lg mx-auto leading-relaxed">
            Đường dẫn bạn yêu cầu không tồn tại hoặc đã được di chuyển. Bạn có thể dùng phím tắt{" "}
            <Kbd>Ctrl K</Kbd> để mở bảng lệnh nhanh hoặc chọn điều hướng bên dưới.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Về trang chủ</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border bg-surface-2 px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Xem dự án</span>
            </Link>
          </div>

          <NotFoundInteractive />
        </div>
      </Container>
    </div>
  );
}
