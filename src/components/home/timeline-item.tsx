import React from "react";
import { Briefcase, Award, GraduationCap } from "lucide-react";
import { type TimelineEntry } from "@/data/experience";

export interface TimelineItemProps {
  item: TimelineEntry;
}

const TYPE_META = {
  work: {
    label: "Kinh nghiệm",
    icon: <Briefcase className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />,
  },
  award: {
    label: "Giải thưởng",
    icon: <Award className="h-3.5 w-3.5 text-status-warning shrink-0" aria-hidden="true" />,
  },
  education: {
    label: "Học vấn",
    icon: <GraduationCap className="h-3.5 w-3.5 text-status-info shrink-0" aria-hidden="true" />,
  },
} as const;

export function TimelineItem({ item }: TimelineItemProps) {
  const meta = TYPE_META[item.type];

  return (
    <article className="py-6 first:pt-6 last:pb-6 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-8 items-start">
      {/* Left Column: Period & Type */}
      <div className="flex flex-wrap md:flex-col items-center md:items-start gap-2.5 md:gap-2">
        <span className="font-mono text-xs font-semibold text-muted tabular-nums">
          {item.period}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-text">
          {meta.icon}
          <span>{meta.label}</span>
        </span>
      </div>

      {/* Right Column: Engineering Log Entry */}
      <div className="min-w-0 md:border-l md:border-border/70 md:pl-8">
        <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-text">
          {item.title}
        </h3>
        <p className="text-sm font-medium text-accent mt-0.5 mb-3">
          {item.organization}
        </p>

        <ul className="space-y-1.5 text-sm text-muted leading-relaxed">
          {item.highlights.map((highlight, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span
                className="font-mono text-accent select-none shrink-0"
                aria-hidden="true"
              >
                -
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
