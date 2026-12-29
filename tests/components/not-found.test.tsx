import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

import NotFound from "@/app/not-found";
import { NotFoundInteractive } from "@/components/error/not-found-interactive";

describe("NotFound Page & NotFoundInteractive", () => {
  beforeEach(() => {
    mockPush.mockClear();
  });

  it("renders 404 heading, primary navigation links, and interactive sandbox", () => {
    render(<NotFound />);

    expect(screen.getByText("404 / NOT FOUND")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Không tìm thấy trang" }),
    ).toBeInTheDocument();

    const homeLink = screen.getByRole("link", { name: /về trang chủ/i });
    expect(homeLink).toHaveAttribute("href", "/");

    const projectsLink = screen.getByRole("link", { name: /xem dự án/i });
    expect(projectsLink).toHaveAttribute("href", "/projects");

    expect(
      screen.getByRole("tablist", { name: "Chế độ tương tác trang 404" }),
    ).toBeInTheDocument();
  });

  it("executes Terminal commands help, whoami, projects, clear and quick command buttons", () => {
    render(<NotFoundInteractive />);

    const terminalTab = screen.getByRole("tab", { name: /mini terminal/i });
    expect(terminalTab).toHaveAttribute("aria-selected", "true");

    const input = screen.getByLabelText("Nhập lệnh terminal");
    const runBtn = screen.getByRole("button", { name: "Chạy" });

    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.click(runBtn);
    expect(
      screen.getByText(/Các lệnh được hỗ trợ: help, ls, whoami, projects/i),
    ).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "whoami" } });
    fireEvent.click(runBtn);
    expect(screen.getByText(/Nguyễn Quốc Khánh \(NgKhnh\)/)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "projects" } });
    fireEvent.click(runBtn);
    expect(
      screen.getByRole("link", { name: "Chi tiết PokeNexus" }),
    ).toHaveAttribute("href", "/projects/pokenexus");
    expect(
      screen.getByRole("link", { name: "Chi tiết Portfolio" }),
    ).toHaveAttribute("href", "/projects/portfolio");

    fireEvent.change(input, { target: { value: "clear" } });
    fireEvent.click(runBtn);
    expect(screen.getByText(/Màn hình đã được làm sạch/i)).toBeInTheDocument();

    const whoamiChip = screen.getByRole("button", { name: "whoami" });
    fireEvent.click(whoamiChip);
    expect(
      screen.getByText(/Sinh viên năm 3 ngành CNTT tại PTIT/i),
    ).toBeInTheDocument();

    const cdHomeChip = screen.getByRole("button", { name: "cd /" });
    fireEvent.click(cdHomeChip);
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("switches to Bug Dodge Mini-Game tab and starts game cleanly", () => {
    render(<NotFoundInteractive />);

    const terminalTab = screen.getByRole("tab", { name: /mini terminal/i });
    const gameTab = screen.getByRole("tab", { name: /bug dodge/i });
    const terminalPanel = document.getElementById("panel-terminal");
    const gamePanel = document.getElementById("panel-game");

    expect(terminalPanel).not.toHaveAttribute("hidden");
    expect(gamePanel).toHaveAttribute("hidden");

    fireEvent.click(gameTab);

    expect(gameTab).toHaveAttribute("aria-selected", "true");
    expect(terminalTab).toHaveAttribute("aria-selected", "false");
    expect(gamePanel).not.toHaveAttribute("hidden");
    expect(terminalPanel).toHaveAttribute("hidden");

    expect(
      screen.getByLabelText(/Khung trò chơi Bug Dodge/i),
    ).toBeInTheDocument();

    const startBtn = screen.getByRole("button", { name: /bắt đầu$/i });
    fireEvent.click(startBtn);
    expect(
      screen.getByRole("button", { name: /nhảy \(space\)/i }),
    ).toBeInTheDocument();
  });
});
