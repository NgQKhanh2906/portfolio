import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { Hero } from "@/components/home/hero";
import { siteConfig } from "@/data/site-config";

describe("Hero Component - Clean Editorial Redesign", () => {
  it("renders factual identity, metadata strip, CTAs, and direct social links including Facebook", () => {
    render(<Hero />);

    expect(screen.getByText(siteConfig.openToWorkLabel)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: siteConfig.name }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Web Developer — Frontend React \/ Tailwind CSS & Backend Java Spring Boot, MySQL/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(siteConfig.tagline)).toBeInTheDocument();

    const metaList = screen.getByRole("list", { name: "Thông tin tổng quan" });
    expect(within(metaList).getByText(siteConfig.location)).toBeInTheDocument();
    expect(within(metaList).getByText("Onsite / Hybrid / Remote")).toBeInTheDocument();
    expect(within(metaList).getByText(siteConfig.shortName)).toBeInTheDocument();

    const projectsCta = screen.getByRole("link", { name: /xem dự án/i });
    expect(projectsCta).toHaveAttribute("href", "/projects");

    const cvCta = screen.getByRole("link", { name: /tải cv \(pdf\)/i });
    expect(cvCta).toHaveAttribute("href", siteConfig.resumePath);
    expect(cvCta).toHaveAttribute("download", siteConfig.resumeFileName);

    const socialNav = screen.getByRole("navigation", {
      name: "Liên kết hồ sơ trực tiếp",
    });
    expect(
      within(socialNav).getByRole("link", { name: "GitHub của Nguyễn Quốc Khánh" }),
    ).toHaveAttribute("href", siteConfig.social.github);
    expect(
      within(socialNav).getByRole("link", { name: "LinkedIn của Nguyễn Quốc Khánh" }),
    ).toHaveAttribute("href", siteConfig.social.linkedin);
    expect(
      within(socialNav).getByRole("link", { name: "Facebook của Nguyễn Quốc Khánh" }),
    ).toHaveAttribute("href", siteConfig.social.facebook);
    expect(
      within(socialNav).getByRole("link", {
        name: `Gửi email đến ${siteConfig.email}`,
      }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
  });

  it("renders real portrait image and interactive /projects?tech=... chips without AI slop", () => {
    render(<Hero />);

    const portrait = screen.getByRole("img", { name: siteConfig.name });
    expect(portrait).toBeInTheDocument();
    expect(portrait.getAttribute("src")).toContain("avatar.jpg");

    expect(screen.getByText("Công nghệ trọng tâm")).toBeInTheDocument();

    const expectedTechLinks = [
      { label: "Java", href: "/projects?tech=java" },
      { label: "Spring Boot", href: "/projects?tech=springboot" },
      { label: "React", href: "/projects?tech=react" },
      { label: "TypeScript", href: "/projects?tech=typescript" },
      { label: "MySQL", href: "/projects?tech=mysql" },
      { label: "Tailwind CSS", href: "/projects?tech=tailwindcss" },
      { label: "Docker", href: "/projects?tech=docker" },
    ];

    for (const tech of expectedTechLinks) {
      const chip = screen.getByRole("link", { name: tech.label });
      expect(chip).toHaveAttribute("href", tech.href);
    }

    expect(screen.queryByText("I'M A WEB DEVELOPER")).not.toBeInTheDocument();
    expect(screen.queryByText("developer.config.ts")).not.toBeInTheDocument();
  });

  it("switches Hero greeting dialog and callout badges when selecting a perspective pill", () => {
    render(<Hero />);

    expect(screen.getByText("Khánh · Full-stack Mode")).toBeInTheDocument();

    const frontendBtn = screen.getByRole("button", { name: "Frontend Craft" });
    fireEvent.click(frontendBtn);

    expect(frontendBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Khánh · Frontend Mode")).toBeInTheDocument();
    expect(screen.getByText("UI 7 Trạng thái")).toBeInTheDocument();
  });
});
