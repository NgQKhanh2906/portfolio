import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  monoLabel: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "canopy";
  action?: React.ReactNode;
}

export function SectionHeading({
  className,
  monoLabel,
  title,
  description,
  align = "left",
  tone = "default",
  action,
  ...props
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isCanopy = tone === "canopy";

  return (
    <div
      className={cn(
        "mb-8 md:mb-10 flex flex-col gap-4",
        !isCentered && action && "sm:flex-row sm:items-end sm:justify-between",
        isCentered && "items-center text-center",
        className,
      )}
      {...props}
    >
      <div className={cn(isCentered && "flex flex-col items-center")}>
        <div
          className={cn(
            "inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] mb-2.5",
            isCanopy ? "text-canopy-accent" : "text-accent",
            isCentered && "justify-center",
          )}
        >
          <span
            className={cn(
              "h-0.5 w-6 rounded-full shrink-0",
              isCanopy ? "bg-canopy-accent" : "bg-accent",
            )}
            aria-hidden="true"
          />
          <span>{monoLabel}</span>
        </div>
        <h2
          className={cn(
            "font-display text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl md:text-[2.375rem] leading-[1.12] text-balance",
            isCanopy ? "text-canopy-text" : "text-text",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-2.5 text-sm sm:text-base max-w-2xl leading-relaxed text-pretty",
              isCanopy ? "text-canopy-muted" : "text-muted",
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
