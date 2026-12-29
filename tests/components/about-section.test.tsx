import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AboutSection } from "@/components/home/about-section";
import { profile } from "@/data/profile";

describe("AboutSection Component", () => {
  it("renders section heading, real profile.about paragraphs, and CTA link", () => {
    render(<AboutSection />);

    expect(screen.getByText("01 / ABOUT")).toBeInTheDocument();
    expect(screen.getByText("Đôi nét về mình")).toBeInTheDocument();

    profile.about.forEach((paragraph) => {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    });

    const ctaLink = screen.getByRole("link", {
      name: /khám phá các case study/i,
    });
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute("href", "/projects");
  });

  it("renders all 4 static stat cards with real data and no interactive hover classes", () => {
    const { container } = render(<AboutSection />);

    profile.stats.forEach((stat) => {
      const valueEl = screen.getByText(stat.value);
      expect(valueEl).toBeInTheDocument();
      expect(screen.getByText(stat.label)).toBeInTheDocument();
      expect(screen.getByText(stat.subtext)).toBeInTheDocument();

      const cardEl = valueEl.closest("div.rounded-xl");
      expect(cardEl).not.toBeNull();
      expect(cardEl).not.toHaveClass("card-interactive");
      expect(cardEl).not.toHaveClass("cursor-pointer");
    });

    expect(container.querySelectorAll(".card-interactive")).toHaveLength(0);
    expect(container.querySelectorAll(".cursor-pointer")).toHaveLength(0);

    const circularBadges = container.querySelectorAll(
      ".shrink-0.aspect-square.rounded-full",
    );
    expect(circularBadges.length).toBe(profile.stats.length);
  });
});
