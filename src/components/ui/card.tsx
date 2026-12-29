import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { className, interactive = false, selected = false, disabled = false, children, ...props },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        aria-disabled={disabled || undefined}
        data-state={disabled ? "disabled" : selected ? "selected" : "default"}
        className={cn(
          "rounded-lg border border-border bg-surface p-6 transition-all duration-base",
          interactive &&
            !disabled &&
            "card-interactive hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg cursor-pointer",
          selected && "border-accent ring-1 ring-accent bg-accent-soft",
          disabled && "opacity-50 pointer-events-none select-none",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";
