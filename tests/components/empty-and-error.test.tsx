import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { EmptyState } from "@/components/ui/empty-state";
import ErrorBoundary from "@/app/error";
import { siteConfig } from "@/data/site-config";

describe("EmptyState & Error Boundary Components", () => {
  it("renders EmptyState with schematic SVG illustration, copy, and CTA action", () => {
    const handleClear = vi.fn();
    const { container } = render(
      <EmptyState
        title="Không tìm thấy dự án phù hợp"
        description="Thử xóa bớt bộ lọc công nghệ để xem toàn bộ dự án."
        action={
          <button type="button" onClick={handleClear}>
            Xóa bộ lọc để xem tất cả
          </button>
        }
      />,
    );

    const svg = container.querySelector('svg[aria-hidden="true"]');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("viewBox", "0 0 144 84");

    expect(screen.getByText("NO_MATCHING_DATA")).toBeInTheDocument();
    expect(screen.getByText("Không tìm thấy dự án phù hợp")).toBeInTheDocument();
    expect(
      screen.getByText("Thử xóa bớt bộ lọc công nghệ để xem toàn bộ dự án."),
    ).toBeInTheDocument();

    const ctaBtn = screen.getByRole("button", {
      name: "Xóa bộ lọc để xem tất cả",
    });
    fireEvent.click(ctaBtn);
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  it("renders EmptyState with custom icon overlay alongside schematic SVG", () => {
    const { container } = render(
      <EmptyState
        icon={<span data-testid="custom-empty-icon">ICON</span>}
        title="Danh sách trống"
      />,
    );

    expect(container.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getByTestId("custom-empty-icon")).toBeInTheDocument();
  });

  it("renders Error boundary with error.digest, retry button, and home link", () => {
    const resetMock = vi.fn();
    const errWithDigest = Object.assign(new Error("Test runtime failure"), {
      digest: "DIGEST-9042-XYZ",
    });

    render(<ErrorBoundary error={errWithDigest} reset={resetMock} />);

    expect(screen.getByText("500 / RUNTIME_ERROR")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Đã có lỗi xảy ra" }),
    ).toBeInTheDocument();
    expect(screen.getByText("HTTP_500_RUNTIME_FAULT")).toBeInTheDocument();
    expect(screen.getByText("Digest ID:")).toBeInTheDocument();
    expect(screen.getByText("DIGEST-9042-XYZ")).toBeInTheDocument();

    const retryBtn = screen.getByRole("button", { name: "Thử lại" });
    fireEvent.click(retryBtn);
    expect(resetMock).toHaveBeenCalledTimes(1);

    const homeLink = screen.getByRole("link", { name: "Về trang chủ" });
    expect(homeLink).toHaveAttribute("href", "/");

    const emailLink = screen.getByRole("link", { name: siteConfig.email });
    expect(emailLink).toHaveAttribute("href", `mailto:${siteConfig.email}`);
  });

  it("omits Digest ID row when error.digest is undefined", () => {
    render(<ErrorBoundary error={new Error("Plain error")} reset={vi.fn()} />);
    expect(screen.queryByText("Digest ID:")).not.toBeInTheDocument();
  });
});
