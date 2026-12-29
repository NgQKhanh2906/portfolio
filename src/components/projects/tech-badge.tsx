import React from "react";
import { Loader2 } from "lucide-react";
import { TECH_REGISTRY } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface TechBadgeProps {
  slug: string;
  className?: string;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export function TechBadge({
  slug,
  className,
  active = false,
  disabled = false,
  loading = false,
  onClick,
}: TechBadgeProps) {
  const techInfo = TECH_REGISTRY[slug];
  const displayName = techInfo?.name || slug;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        aria-pressed={active}
        aria-busy={loading || undefined}
        data-state={
          loading
            ? "loading"
            : disabled
              ? "disabled"
              : active
                ? "selected"
                : "default"
        }
        className={cn(
          "inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-mono transition-all duration-fast select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:translate-y-[1px] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45",
          active
            ? "border-accent bg-accent-soft text-accent font-semibold ring-1 ring-accent/30"
            : "border-border bg-surface text-muted hover:border-accent/60 hover:bg-surface-2 hover:text-text hover:-translate-y-[1px]",
          loading && "cursor-wait opacity-80",
          className,
        )}
      >
        {loading && (
          <Loader2 className="h-3 w-3 animate-spin shrink-0" aria-hidden="true" />
        )}
        <span>{displayName}</span>
      </button>
    );
  }

  return (
    <Badge
      variant="neutral"
      className={cn("font-mono text-[11px] px-2 py-0.5 whitespace-nowrap", className)}
    >
      {displayName}
    </Badge>
  );
}
