"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

interface NavbarProps {
  brand: string;
  navigation: { href: string; label: string; subpages?: string[] }[];
  storageKey: string;
}

export function Navbar({ brand, navigation, storageKey }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname().replace(/\/?$/, "/");

  function currentLocation(href: string, subpages?: string[]) {
    if (pathname === href) return "page";
    if (subpages?.includes(pathname)) return "location";
  }

  const mobileLinks = navigation.map(({ href, label, subpages }) => {
    const active = currentLocation(href, subpages);
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setMobileMenuOpen(false)}
        className={`flex items-center justify-between gap-2 py-1 font-display text-base font-medium ${active ? "font-semibold text-cyan" : "text-foreground"}`}
        aria-current={active}
      >
        <span>{label}</span>
        {active && (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-cyan"
          />
        )}
      </Link>
    );
  });

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-md transition-colors duration-200"
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          event.preventDefault();
          setMobileMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="shell flex h-16 items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground"
          aria-label={`${brand} home`}
        >
          <span className="text-foreground transition-colors group-hover:text-cyan">
            {brand}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex md:items-center md:gap-1"
          aria-label="Main navigation"
        >
          {navigation.map(({ href, label, subpages }) => {
            const active = currentLocation(href, subpages);
            return (
              <Link
                key={href}
                href={href}
                className={`relative px-3.5 py-1.5 font-display text-sm font-medium transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-foreground-muted hover:text-foreground"
                }`}
                aria-current={active}
              >
                {label}
                {active && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-cyan" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Desktop theme toggle + Mobile menu button) */}
        <div className="header-interactive-controls flex items-center gap-2">
          <ThemeToggle storageKey={storageKey} />

          <button
            type="button"
            ref={menuButton}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {mobileMenuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        hidden={!mobileMenuOpen}
        className="border-b border-border bg-surface px-6 py-6 md:hidden"
      >
        <nav
          id="mobile-navigation"
          className="flex flex-col gap-4"
          aria-label="Mobile navigation"
        >
          {mobileLinks}
        </nav>
      </div>
      <noscript>
        <style>{".header-interactive-controls { display: none; }"}</style>
        <nav
          aria-label="Mobile navigation"
          className="shell flex flex-wrap gap-x-5 gap-y-2 pb-4 md:hidden"
        >
          {mobileLinks}
        </nav>
      </noscript>
    </header>
  );
}
