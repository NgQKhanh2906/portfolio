"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight, Code2 } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "./container";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { MobileNav } from "./mobile-nav";
import { CommandTrigger } from "@/components/command-palette/command-trigger";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CommandPalette = dynamic(
  () =>
    import("@/components/command-palette/command-palette").then(
      (mod) => mod.CommandPalette,
    ),
  { ssr: false },
);

const COMMAND_PALETTE_SHORTCUT = { key: "k", ctrlKey: true };

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [hasOpenedPalette, setHasOpenedPalette] = useState(false);
  const pathname = usePathname();

  const handleToggleCommandPalette = useCallback((event: KeyboardEvent) => {
    event.preventDefault();
    setHasOpenedPalette(true);
    setIsCommandPaletteOpen((prev) => !prev);
  }, []);

  useKeyboardShortcut(COMMAND_PALETTE_SHORTCUT, handleToggleCommandPalette);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 16);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-all duration-base",
          isScrolled
            ? "border-border bg-bg shadow-[0_8px_28px_-18px_rgba(37,99,235,0.22)]"
            : "border-transparent bg-transparent",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 text-text hover:text-accent transition-colors group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-y-[1px]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-fg shadow-xs group-hover:bg-accent-hover transition-colors duration-fast">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-sm font-extrabold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-1 rounded-full border border-border bg-surface p-1">
              {siteConfig.navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    data-state={isActive ? "selected" : "default"}
                    className={cn(
                      "relative inline-flex min-h-[34px] items-center px-3.5 py-1 rounded-full text-sm font-medium transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:translate-y-[1px]",
                      isActive
                        ? "bg-accent text-accent-fg font-semibold shadow-xs"
                        : "text-muted hover:text-text hover:bg-surface-2",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Command Palette Trigger */}
              <CommandTrigger
                onClick={() => {
                  setHasOpenedPalette(true);
                  setIsCommandPaletteOpen(true);
                }}
                className="hidden sm:flex"
              />

              {/* Theme Toggle (1-click Light/Dark) */}
              <ThemeToggle />

              {/* Desktop CTA Button */}
              <Link href="/contact" className="hidden lg:inline-flex ml-1">
                <Button
                  variant="primary"
                  size="sm"
                  iconRight={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  className="rounded-full font-display font-semibold text-xs h-9 px-4"
                >
                  Liên hệ
                </Button>
              </Link>

              {/* Mobile menu trigger (min 44x44 touch target) */}
              <button
                type="button"
                onClick={() => setIsMobileNavOpen(true)}
                aria-label="Mở menu"
                className="flex md:hidden h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-accent hover:text-accent hover:bg-surface-2 active:translate-y-[1px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile drawer */}
        <MobileNav
          isOpen={isMobileNavOpen}
          onClose={() => setIsMobileNavOpen(false)}
        />
      </header>

      {/* Global Command Palette (lazy-loaded on first trigger) */}
      {(hasOpenedPalette || isCommandPaletteOpen) && (
        <CommandPalette
          open={isCommandPaletteOpen}
          onOpenChange={setIsCommandPaletteOpen}
        />
      )}
    </>
  );
}
