import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  selected?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      selected,
      iconLeft,
      iconRight,
      children,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-fast select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-y-[1px] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-45 disabled:saturate-50";

    const variantStyles = {
      primary:
        "bg-accent text-accent-fg border border-transparent hover:bg-accent-hover hover:-translate-y-[1px] hover:shadow-sm",
      secondary:
        "bg-surface-2 text-text border border-border hover:border-accent hover:bg-surface hover:text-accent hover:-translate-y-[1px]",
      ghost:
        "bg-transparent text-text border border-transparent hover:bg-surface-2 hover:text-accent",
      danger:
        "bg-status-danger text-white border border-transparent hover:bg-status-danger/90 hover:-translate-y-[1px]",
    };

    const selectedStyles = selected
      ? "ring-1 ring-accent border-accent bg-accent-soft text-accent font-semibold"
      : undefined;

    const sizeStyles = {
      sm: "h-9 px-3 text-xs rounded-sm gap-1.5 min-h-[36px]",
      md: "h-10 px-4 text-sm rounded-md gap-2 min-h-[40px]",
      lg: "h-12 px-6 text-base rounded-md gap-2.5 min-h-[48px]",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        aria-pressed={typeof selected === "boolean" ? selected : undefined}
        data-state={
          loading
            ? "loading"
            : disabled
              ? "disabled"
              : selected
                ? "selected"
                : "default"
        }
        className={cn(
          baseStyles,
          variantStyles[variant],
          selectedStyles,
          sizeStyles[size],
          loading && "cursor-wait opacity-85",
          className,
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          iconLeft
        )}
        {children}
        {!loading && iconRight}
      </button>
    );
  },
);

Button.displayName = "Button";
