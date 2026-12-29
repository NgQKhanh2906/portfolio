import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Reveal } from "@/components/ui/reveal";

describe("Reveal Component", () => {
  it("renders children visibly with safe fallback when IntersectionObserver is absent", () => {
    render(
      <Reveal delayMs={120} data-testid="reveal-box">
        <span>Organic Content</span>
      </Reveal>,
    );

    const box = screen.getByTestId("reveal-box");
    expect(box).toBeInTheDocument();
    expect(box).toHaveAttribute("data-reveal", "visible");
    expect(screen.getByText("Organic Content")).toBeInTheDocument();
  });
});
