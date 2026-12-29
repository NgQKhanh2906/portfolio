import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { SkillsSection } from "@/components/home/skills-section";

describe("SkillsSection Component - Skyline Arcade Glass", () => {
  it("renders level filters and updates aria-pressed state when filtering", () => {
    render(<SkillsSection />);

    const filterGroup = screen.getByRole("group", {
      name: "Lọc kỹ năng theo mức độ",
    });
    const allBtn = within(filterGroup).getByRole("button", { name: "Tất cả" });
    const supportBtn = within(filterGroup).getByRole("button", { name: "Bổ trợ" });

    expect(allBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(supportBtn);

    expect(supportBtn).toHaveAttribute("aria-pressed", "true");
    expect(allBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Adobe Illustrator (Ấn phẩm truyền thông)")).toBeInTheDocument();
  });

  it("highlights matching proof cards in the interactive Skill-to-Proof connector", () => {
    render(<SkillsSection />);

    const connectorGroup = screen.getByRole("group", {
      name: "Chọn công nghệ kiểm chứng",
    });
    const springBtn = within(connectorGroup).getByRole("button", {
      name: /spring boot/i,
    });

    fireEvent.click(springBtn);

    expect(springBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Đang kiểm tra: Spring Boot")).toBeInTheDocument();

    const pokenexusLink = screen.getByRole("link", { name: /pokenexus web app/i });
    const portfolioLink = screen.getByRole("link", { name: /portfolio web application/i });
    const ptitLink = screen.getByRole("link", { name: /nền tảng ptit & lab/i });

    expect(pokenexusLink).toHaveAttribute("data-matched", "true");
    expect(ptitLink).toHaveAttribute("data-matched", "true");
    expect(portfolioLink).toHaveAttribute("data-matched", "false");
  });
});
