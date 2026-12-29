"use client";

import { siteConfig } from "@/data/site-config";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="vi">
      <body className="flex min-h-screen items-center justify-center bg-[#0D1913] text-[#F2F5F0] p-4 font-sans antialiased">
        <main className="w-full max-w-lg rounded-2xl border border-[#264234] bg-[#13241B] p-6 sm:p-8 shadow-sm">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F87171] mb-2">
            500 / GLOBAL_ERROR
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F2F5F0] mb-2">
            Đã có lỗi hệ thống nghiêm trọng
          </h1>
          <p className="text-sm text-[#AEC4B7] leading-relaxed mb-5">
            Ứng dụng gặp sự cố ở cấp độ toàn cục. Bạn có thể thử tải lại trang hoặc quay về trang chủ.
          </p>

          <div className="rounded-lg border border-[#264234] bg-[#1B3126] p-3.5 font-mono text-xs text-[#AEC4B7] space-y-1 mb-6">
            <div className="flex items-center justify-between gap-2">
              <span>Trạng thái:</span>
              <span className="text-[#F2F5F0] font-semibold">GLOBAL_BOUNDARY_FAULT</span>
            </div>
            {error.digest && (
              <div className="flex items-center justify-between gap-2">
                <span>Digest ID:</span>
                <span className="text-[#4CC38A] font-semibold break-all">{error.digest}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4CC38A] px-5 py-2 text-sm font-semibold text-[#062417] hover:bg-[#64D49E] active:translate-y-[1px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13241B]"
            >
              Thử lại
            </button>
            <a
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#385E4B] bg-[#1B3126] px-5 py-2 text-sm font-medium text-[#F2F5F0] hover:border-[#4CC38A] hover:text-[#4CC38A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13241B]"
            >
              Về trang chủ
            </a>
          </div>

          <div className="mt-6 pt-4 border-t border-[#264234] text-xs text-[#AEC4B7] flex flex-wrap items-center justify-between gap-2">
            <span>Hỗ trợ trực tiếp qua email:</span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-mono text-[#4CC38A] hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
