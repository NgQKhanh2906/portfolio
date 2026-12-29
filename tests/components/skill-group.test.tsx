import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillGroup } from "@/components/home/skill-group";
import { type SkillGroup as SkillGroupType } from "@/data/skills";

describe("SkillGroup Component", () => {
  const mockGroup: SkillGroupType = {
    groupName: "Backend & API",
    skills: [
      {
        name: "Spring Boot",
        level: "Đã làm dự án",
        techSlug: "springboot",
        proof: "/projects/pokenexus",
      },
      {
        name: "Node.js / Express",
        level: "Đã làm dự án",
        techSlug: "nodejs",
      },
      {
        name: "RESTful API Design",
        level: "Cơ bản",
      },
      {
        name: "Tin học văn phòng MOS",
        level: "Bổ trợ",
      },
    ],
  };

  it("renders group title, level badges, proof/techSlug links, and circular checkmarks", () => {
    const { container } = render(<SkillGroup group={mockGroup} />);

    expect(screen.getByText("Backend & API")).toBeInTheDocument();
    expect(screen.getByText("4 kỹ năng")).toBeInTheDocument();
    expect(screen.getByText("Spring Boot")).toBeInTheDocument();
    expect(screen.getByText("Node.js / Express")).toBeInTheDocument();
    expect(screen.getByText("RESTful API Design")).toBeInTheDocument();
    expect(screen.getByText("Tin học văn phòng MOS")).toBeInTheDocument();

    const projectBadges = screen.getAllByText("Đã làm dự án");
    expect(projectBadges).toHaveLength(2);
    projectBadges.forEach((badge) => {
      expect(badge).toHaveClass("bg-accent/10");
    });

    const basicBadge = screen.getByText("Cơ bản");
    expect(basicBadge).toHaveClass("bg-surface-2");

    const supportBadge = screen.getByText("Bổ trợ");
    expect(supportBadge).toHaveClass("bg-surface-2");

    const proofLink = screen.getByRole("link", {
      name: /xem bằng chứng cho kỹ năng spring boot/i,
    });
    expect(proofLink).toHaveAttribute("href", "/projects/pokenexus");

    const techFilterLink = screen.getByRole("link", {
      name: /xem dự án cho kỹ năng node\.js \/ express/i,
    });
    expect(techFilterLink).toHaveAttribute("href", "/projects?tech=nodejs");

    expect(screen.getAllByRole("link")).toHaveLength(2);

    const circularCheckmarks = container.querySelectorAll(
      ".shrink-0.aspect-square.rounded-full",
    );
    expect(circularCheckmarks.length).toBe(4);
  });

  it("does not apply card-interactive or cursor-pointer to static Card container", () => {
    const { container } = render(<SkillGroup group={mockGroup} />);
    const cardRoot = container.firstElementChild;

    expect(cardRoot).not.toBeNull();
    expect(cardRoot).not.toHaveClass("card-interactive");
    expect(cardRoot).not.toHaveClass("cursor-pointer");
    expect(container.querySelectorAll(".card-interactive")).toHaveLength(0);
    expect(container.querySelectorAll(".cursor-pointer")).toHaveLength(0);
  });
});
