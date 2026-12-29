import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { ProjectHeader } from "@/components/projects/project-header";
import { type ProjectFrontmatter } from "@/lib/validations/project-frontmatter";

describe("ProjectHeader Component", () => {
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ views: 50 }),
    } as Response);
  });

  const sampleProject: ProjectFrontmatter = {
    title: "PokeNexus",
    slug: "pokenexus",
    summary: "Ứng dụng web tra cứu thông tin và xây dựng đội hình Pokémon.",
    coverImage: "/images/projects/pokenexus.png",
    year: 2026,
    role: "Full-stack Developer",
    teamSize: "Dự án cá nhân (1 người)",
    period: "10/2026",
    tech: ["react", "typescript", "tailwindcss"],
    featured: true,
    published: true,
    order: 1,
    links: {
      demo: "https://pokenexus.pages.dev/",
      source: "https://github.com/Nha-Cong-Dong/PokeNexus",
    },
  };

  it("renders all header meta info properly", async () => {
    render(<ProjectHeader project={sampleProject} />);
    expect(screen.getByText("PokeNexus")).toBeInTheDocument();
    expect(
      screen.getByText("Ứng dụng web tra cứu thông tin và xây dựng đội hình Pokémon."),
    ).toBeInTheDocument();
    expect(screen.getByText("2026")).toBeInTheDocument();
    expect(screen.getByText("Full-stack Developer")).toBeInTheDocument();
    expect(screen.getByText("Dự án cá nhân (1 người)")).toBeInTheDocument();
    expect(screen.getByText("10/2026")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/50 lượt xem/i)).toBeInTheDocument();
    });
  });

  it("renders demo and source action buttons", async () => {
    render(<ProjectHeader project={sampleProject} />);
    expect(screen.getByRole("link", { name: /mã nguồn/i })).toHaveAttribute(
      "href",
      "https://github.com/Nha-Cong-Dong/PokeNexus",
    );
    expect(screen.getByRole("link", { name: /trải nghiệm/i })).toHaveAttribute(
      "href",
      "https://pokenexus.pages.dev/",
    );

    await waitFor(() => {
      expect(screen.getByText(/50 lượt xem/i)).toBeInTheDocument();
    });
  });
});
