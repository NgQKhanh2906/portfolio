import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "@/components/projects/project-card";
import { type ProjectFrontmatter } from "@/lib/validations/project-frontmatter";

describe("ProjectCard Component", () => {
  const baseProject: ProjectFrontmatter = {
    title: "Awesome App",
    slug: "awesome-app",
    summary: "A comprehensive web application demonstrating architecture.",
    coverImage: "",
    year: 2026,
    role: "Full-stack Developer",
    teamSize: "1 người",
    period: "2026",
    tech: ["nextjs", "react", "typescript", "postgresql", "tailwindcss", "redis"],
    featured: true,
    published: true,
    order: 1,
    links: {
      demo: "https://demo.example.com",
      source: "https://github.com/example/repo",
    },
  };

  it("renders project metadata, excess tech count (+N), and honest non-interactive card container", () => {
    const { container } = render(<ProjectCard project={baseProject} />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Awesome App" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Awesome App" }),
    ).toHaveAttribute("href", "/projects/awesome-app");
    expect(screen.getByText("2026")).toBeInTheDocument();
    expect(screen.getByText("Full-stack Developer")).toBeInTheDocument();
    expect(
      screen.getByText("A comprehensive web application demonstrating architecture."),
    ).toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();

    const detailLink = screen.getByRole("link", { name: /chi tiết case study/i });
    expect(detailLink).toHaveAttribute("href", "/projects/awesome-app");

    const cardRoot = container.firstElementChild;
    expect(cardRoot).not.toBeNull();
    expect(cardRoot).not.toHaveClass("card-interactive");
    expect(cardRoot).not.toHaveClass("cursor-pointer");
    expect(container.querySelectorAll(".card-interactive")).toHaveLength(0);
    expect(container.querySelectorAll(".cursor-pointer")).toHaveLength(0);
  });

  it("renders real cover image when coverImage starts with /images/projects/", () => {
    const pokenexusProject: ProjectFrontmatter = {
      ...baseProject,
      title: "PokeNexus",
      slug: "pokenexus",
      coverImage: "/images/projects/pokenexus.png",
      tech: ["react", "typescript", "vite", "java", "springboot", "mysql"],
      links: {
        demo: "https://pokenexus.pages.dev/",
        source: "https://github.com/Nha-Cong-Dong/PokeNexus",
      },
    };

    render(<ProjectCard project={pokenexusProject} />);

    const img = screen.getByRole("img", { name: "PokeNexus" });
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toContain("pokenexus.png");
    expect(screen.queryByTestId("browser-mockup")).not.toBeInTheDocument();

    const mediaLink = screen.getByRole("link", {
      name: "Xem chi tiết dự án PokeNexus",
    });
    expect(mediaLink).toHaveAttribute("href", "/projects/pokenexus");
  });

  it("renders truthful 3-route PortfolioMockupViewport when portfolio has no coverImage", () => {
    const portfolioProject: ProjectFrontmatter = {
      ...baseProject,
      title: "Portfolio Web Application",
      slug: "portfolio",
      coverImage: "",
      links: {
        demo: "https://nqkhanh.dev",
        source: "https://github.com/NgQKhanh2906/portfolio",
      },
    };

    render(<ProjectCard project={portfolioProject} />);

    expect(screen.getByTestId("browser-mockup")).toBeInTheDocument();
    expect(screen.getByText("nqkhanh.dev")).toBeInTheDocument();
    expect(screen.getByTestId("mockup-portfolio")).toBeInTheDocument();
    expect(screen.getByText("Next.js App Router")).toBeInTheDocument();
    expect(screen.getByText("3 Routes")).toBeInTheDocument();
    expect(screen.getByText("/")).toBeInTheDocument();
    expect(screen.getByText("Trang chủ & Hồ sơ năng lực")).toBeInTheDocument();
    expect(screen.getByText("/projects")).toBeInTheDocument();
    expect(screen.getByText("Case Study & Bộ lọc công nghệ")).toBeInTheDocument();
    expect(screen.getByText("/contact")).toBeInTheDocument();
    expect(screen.getByText("Liên hệ (Honeypot + HMAC)")).toBeInTheDocument();
    expect(screen.queryByText("ONLINE 100%")).not.toBeInTheDocument();
  });

  it("renders DefaultMockupViewport inside BrowserMockup for unknown slug without project cover", () => {
    render(<ProjectCard project={baseProject} />);

    expect(screen.getByTestId("browser-mockup")).toBeInTheDocument();
    expect(screen.getByTestId("browser-dots")).toBeInTheDocument();
    expect(screen.getByText("demo.example.com")).toBeInTheDocument();
    expect(screen.getByTestId("mockup-default")).toBeInTheDocument();
    expect(screen.getByText("CASE STUDY")).toBeInTheDocument();
    expect(screen.getByText("Architecture")).toBeInTheDocument();
  });
});
