"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { LINKS } from "@/data/project";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  version: string;
}

export function Navbar({ version }: NavbarProps) {
  const pathname = usePathname();
  const { mode, toggleMode } = useTheme();

  const navItems: { href: string; label: string; active?: boolean }[] = [
    { href: "/#explorer", label: "Explorer" },
    { href: "/#architecture", label: "Architecture" },
    { href: "/#guide", label: "Guide" },
    // { href: "/themes", label: "Themes", active: pathname === "/themes" },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 transition hover:opacity-75"
          style={{ color: "var(--fg)" }}
        >
          <span className="font-editorial text-xl font-medium tracking-tight">
            base-backend
          </span>
          <span
            className="hidden font-mono text-[11px] sm:inline"
            style={{ color: "var(--faint)" }}
          >
            v{version}
          </span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden text-sm transition hover:opacity-100 sm:inline"
              style={{
                color: item.active ? "var(--fg)" : "var(--muted)",
                textDecoration: item.active ? "underline" : "none",
                textUnderlineOffset: "6px",
                textDecorationColor: "var(--accent)",
              }}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/themes"
            className="text-sm sm:hidden"
            style={{
              color: pathname === "/themes" ? "var(--fg)" : "var(--muted)",
            }}
          >
            Themes
          </Link>

          <a
            href={LINKS.npm}
            target="_blank"
            rel="noreferrer"
            className="hidden text-sm transition hover:opacity-100 md:inline"
            style={{ color: "var(--muted)" }}
          >
            npm
          </a>

          <button
            type="button"
            onClick={toggleMode}
            aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition hover:opacity-75"
            style={{
              borderColor: "var(--border)",
              color: "var(--fg)",
            }}
          >
            {mode === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
