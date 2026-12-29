import React from "react";
import Link from "next/link";
import { ArrowRight, FolderGit2 } from "lucide-react";
import { getAllProjects } from "@/lib/mdx";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/ui/reveal";

export async function FeaturedProjects() {
  const allProjects = await getAllProjects();
  const featuredProjects = allProjects.filter((p) => p.frontmatter.featured);
  const displayedProjects =
    featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 2);

  return (
    <section
      id="projects"
      className="skyline-projects-bg py-20 md:py-28 border-y border-border"
    >
      <Container>
        <Reveal>
          <SectionHeading
            monoLabel="03 / PROJECTS"
            title="Dự án tiêu biểu"
            description="Các sản phẩm phần mềm được xây dựng thực tế với phân tích kiến trúc và mã nguồn công khai."
            action={
              <Link
                href="/projects"
                className="group inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-text transition-all duration-fast hover:border-accent hover:bg-accent-soft hover:text-accent hover:-translate-y-[1px] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <span>Xem tất cả dự án</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-fast group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            }
          />

          {displayedProjects.length === 0 ? (
            <EmptyState
              icon={<FolderGit2 className="h-6 w-6" aria-hidden="true" />}
              title="Chưa có dự án tiêu biểu"
              description="Danh sách dự án đang được cập nhật."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {displayedProjects.map((project, index) => (
                <div
                  key={project.slug}
                  className={
                    index % 2 === 0
                      ? "island-card md:-rotate-[0.6deg]"
                      : "island-card md:rotate-[0.6deg]"
                  }
                >
                  <ProjectCard project={project.frontmatter} />
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
