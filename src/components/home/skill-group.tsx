import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type SkillGroup as SkillGroupType, type SkillLevel } from "@/data/skills";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SkillGroupProps {
  group: SkillGroupType;
}

function getLevelBadgeVariant(level: SkillLevel): "accent" | "neutral" {
  return level === "Đã làm dự án" ? "accent" : "neutral";
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <Card className="p-0 overflow-hidden flex flex-col rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 bg-surface-2/60 px-5 py-3.5 border-b border-border">
        <h3 className="font-mono text-xs font-bold text-accent uppercase tracking-[0.08em] min-w-0">
          {group.groupName}
        </h3>
        <span className="text-[11px] font-mono text-muted tabular-nums whitespace-nowrap shrink-0">
          {group.skills.length} kỹ năng
        </span>
      </div>

      <ul className="divide-y divide-border/70">
        {group.skills.map((skill, skillIndex) => {
          const actionHref = skill.proof
            ? skill.proof
            : skill.techSlug
              ? `/projects?tech=${skill.techSlug}`
              : null;
          const actionLabel = skill.proof ? "Bằng chứng" : "Dự án";
          const isProjectProven = skill.level === "Đã làm dự án";

          return (
            <li
              key={skillIndex}
              className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm text-text"
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <span
                  className={cn(
                    "mt-2 h-2 w-2 shrink-0 aspect-square rounded-full",
                    isProjectProven ? "bg-accent" : "bg-border-strong",
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-medium leading-snug block text-text">
                    {skill.name}
                  </span>
                  {skill.level && (
                    <Badge
                      variant={getLevelBadgeVariant(skill.level)}
                      className="mt-1.5 px-2 py-0.5 text-[10px] font-mono"
                    >
                      {skill.level}
                    </Badge>
                  )}
                </div>
              </div>

              {actionHref && (
                <Link
                  href={actionHref}
                  aria-label={`Xem ${actionLabel.toLowerCase()} cho kỹ năng ${skill.name}`}
                  className="inline-flex min-h-[36px] items-center gap-1 shrink-0 rounded-md px-2.5 py-1 font-mono text-xs text-accent border border-transparent hover:bg-accent-soft hover:border-accent/25 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <span>{actionLabel}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 aspect-square" aria-hidden="true" />
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
