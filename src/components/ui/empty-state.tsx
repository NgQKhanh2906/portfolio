import React from "react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

function TechnicalEmptyIllustration({ hasCustomIcon }: { hasCustomIcon: boolean }) {
  return (
    <svg
      viewBox="0 0 144 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-20 w-36 text-border-strong"
      aria-hidden="true"
    >
      {/* Organic Botanical Contour Arcs */}
      <path d="M12 64C34 50 56 72 82 58C104 46 120 52 134 42" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <path d="M14 24C36 16 58 26 84 18C104 12 122 18 132 14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />

      {/* Botanical Editorial Frame */}
      <rect
        x="36"
        y="12"
        width="72"
        height="60"
        rx="14"
        fill="var(--color-surface)"
        stroke="currentColor"
        strokeWidth="1.25"
      />

      {/* Corner Registration Marks */}
      <path d="M16 12H22M16 12V18" stroke="var(--color-warm)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M128 72H122M128 72V66" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />

      {/* Default Folder/Search Schematic when no custom icon overlays center */}
      {!hasCustomIcon && (
        <g>
          <path
            d="M52 34C52 31.7909 53.7909 30 56 30H64.5L68 34H88C90.2091 34 92 35.7909 92 38V50C92 52.2091 90.2091 54 88 54H56C53.7909 54 52 52.2091 52 50V34Z"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            fill="var(--color-surface-2)"
          />
          <circle cx="80" cy="44" r="5" stroke="currentColor" strokeWidth="1.5" fill="var(--color-surface)" />
          <line x1="83.6" y1="47.6" x2="87.5" y2="51.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function EmptyState({
  className,
  icon,
  title,
  description,
  action,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface/60 px-6 py-10 text-center",
        className,
      )}
      {...props}
    >
      <div className="relative mb-4 flex items-center justify-center">
        <TechnicalEmptyIllustration hasCustomIcon={Boolean(icon)} />
        {icon && (
          <div className="absolute flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent shadow-xs">
            {icon}
          </div>
        )}
      </div>

      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
        NO_MATCHING_DATA
      </p>
      <h3 className="text-base sm:text-lg font-semibold text-text">{title}</h3>
      {description && (
        <p className="mt-1.5 text-sm text-muted max-w-md leading-relaxed">
          {description}
        </p>
      )}
      {action && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          {action}
        </div>
      )}
    </div>
  );
}
