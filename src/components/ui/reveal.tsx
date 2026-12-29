"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delayMs?: number;
  distance?: "sm" | "md";
}

export function Reveal({
  children,
  className,
  delayMs = 0,
  distance = "sm",
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenOffset = distance === "md" ? "translate-y-5" : "translate-y-3";

  return (
    <div
      ref={ref}
      data-reveal={visible ? "visible" : "hidden"}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : "0ms",
        ...style,
      }}
      className={cn(
        "transition-[opacity,transform] duration-slow ease-organic will-change-[opacity,transform]",
        visible ? "opacity-100 translate-y-0" : `opacity-0 ${hiddenOffset}`,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
