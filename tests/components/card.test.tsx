import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "@/components/ui/card";

describe("Card Component", () => {
  it("renders children correctly", () => {
    render(<Card>Card Content</Card>);
    expect(screen.getByText("Card Content")).toBeInTheDocument();
  });

  it("applies interactive styling when interactive prop is true", () => {
    render(<Card interactive data-testid="interactive-card">Content</Card>);
    const card = screen.getByTestId("interactive-card");
    expect(card).toHaveClass("cursor-pointer");
  });

  it("supports selected and disabled states", () => {
    const { rerender } = render(<Card selected data-testid="state-card">Content</Card>);
    const card = screen.getByTestId("state-card");
    expect(card).toHaveAttribute("data-state", "selected");
    expect(card).toHaveClass("border-accent");

    rerender(<Card disabled data-testid="state-card">Content</Card>);
    expect(card).toHaveAttribute("data-state", "disabled");
    expect(card).toHaveAttribute("aria-disabled", "true");
  });
});
