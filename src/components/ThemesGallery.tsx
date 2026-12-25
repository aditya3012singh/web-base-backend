"use client";

import Link from "next/link";
import { ArrowLeft, Check, Moon, Sun } from "lucide-react";
import { THEMES, ThemeDefinition, ThemeMode } from "@/data/themes";
import { useTheme } from "./ThemeProvider";

function SpecimenPreview({
  theme,
  previewMode,
}: {
  theme: ThemeDefinition;
  previewMode: ThemeMode;
}) {
  const t = previewMode === "light" ? theme.light : theme.dark;
  const btnBg = t.fg;
  const btnFg = t.bg;

  return (
    <div
      className="rounded-lg border p-5"
      style={{
        backgroundColor: t.bg,
        borderColor: t.border,
      }}
    >
      <div
        className="mb-4 flex items-center justify-between border-b pb-3"
        style={{ borderColor: t.border }}
      >
        <span
          className="font-editorial text-sm font-medium"
          style={{ color: t.fg }}
        >
          base-backend
        </span>
        <span
          className="font-mono text-[10px] uppercase tracking-wider"
          style={{ color: t.accent }}
        >
          {previewMode}
        </span>
      </div>

      <div
        className="font-editorial text-xl leading-snug tracking-tight"
        style={{ color: t.fg }}
      >
        Express 5 backends,{" "}
        <span className="italic" style={{ color: t.accent }}>
          without the weight.
        </span>
      </div>

      <p
        className="mt-2 text-xs leading-relaxed"
        style={{ color: t.muted }}
      >
        Swappable Prisma and Mongoose repositories with Redis, RabbitMQ, or
        Kafka messaging.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <span
          className="rounded-md px-3 py-1.5 text-[11px] font-medium"
          style={{ backgroundColor: btnBg, color: btnFg }}
        >
          Get started
        </span>
        <span
          className="font-mono text-[10px] underline underline-offset-4"
          style={{ color: t.muted }}
        >
          npx create-base-backend
        </span>
      </div>

      <div
        className="mt-4 grid grid-cols-3 gap-2 border-t pt-3 font-mono text-[10px]"
        style={{ borderColor: t.border, color: t.muted }}
      >
        <div>
          <div style={{ color: t.fg }}>14/14</div>
          <div>CI Matrix</div>
        </div>
        <div>
          <div style={{ color: t.fg }}>TS / JS</div>
          <div>Editions</div>
        </div>
        <div>
          <div style={{ color: t.fg }}>3 Modes</div>
          <div>Event Bus</div>
        </div>
      </div>
    </div>
  );
}

export function ThemesGallery() {
  const { palette, mode, setPalette, setMode } = useTheme();

  return (
    <main className="mx-auto max-w-5xl px-6 pb-28 pt-14 sm:pt-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm transition hover:opacity-70"
        style={{ color: "var(--muted)" }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </Link>

      <div
        className="mt-8 flex flex-col justify-between gap-6 border-b pb-10 sm:flex-row sm:items-end"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-xl">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--accent)" }}
          >
            Theme Specimens
          </p>
          <h1
            className="font-editorial mt-3 text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl"
            style={{ color: "var(--fg)" }}
          >
            Quiet palettes,{" "}
            <span className="italic" style={{ color: "var(--muted)" }}>
              light and dark.
            </span>
          </h1>
          <p
            className="mt-4 text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            Four editorial color systems built for long-form readability. Select
            any specimen below to apply it across the entire site.
          </p>
        </div>

        <div
          className="inline-flex w-fit items-center border-b pb-1 text-sm"
          style={{ borderColor: "var(--border)" }}
        >
          {(
            [
              { value: "light", label: "Light", icon: Sun },
              { value: "dark", label: "Dark", icon: Moon },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = mode === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setMode(item.value)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 transition"
                style={{
                  color: active ? "var(--fg)" : "var(--faint)",
                  borderBottom: active ? "1.5px solid var(--accent)" : "1.5px solid transparent",
                  marginBottom: "-5px",
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial specimens */}
      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {THEMES.map((theme, idx) => {
          const isSelected = palette === theme.id;

          return (
            <section
              key={theme.id}
              className="py-12"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--accent)" }}
                    >
                      0{idx + 1}
                    </span>
                    <h2
                      className="font-editorial text-2xl font-normal tracking-tight"
                      style={{ color: "var(--fg)" }}
                    >
                      {theme.name}
                    </h2>
                    {isSelected && (
                      <span
                        className="inline-flex items-center gap-1 font-mono text-[11px]"
                        style={{ color: "var(--accent)" }}
                      >
                        <Check className="h-3 w-3" />
                        Active ({mode})
                      </span>
                    )}
                  </div>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {theme.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setPalette(theme.id);
                      setMode("light");
                    }}
                    className="border-b pb-0.5 transition hover:opacity-80"
                    style={{
                      color:
                        isSelected && mode === "light"
                          ? "var(--fg)"
                          : "var(--muted)",
                      borderColor:
                        isSelected && mode === "light"
                          ? "var(--accent)"
                          : "var(--border-strong)",
                    }}
                  >
                    Apply light
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPalette(theme.id);
                      setMode("dark");
                    }}
                    className="border-b pb-0.5 transition hover:opacity-80"
                    style={{
                      color:
                        isSelected && mode === "dark"
                          ? "var(--fg)"
                          : "var(--muted)",
                      borderColor:
                        isSelected && mode === "dark"
                          ? "var(--accent)"
                          : "var(--border-strong)",
                    }}
                  >
                    Apply dark
                  </button>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <SpecimenPreview theme={theme} previewMode="light" />
                <SpecimenPreview theme={theme} previewMode="dark" />
              </div>

              {/* Quiet swatch strip */}
              <div
                className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px]"
                style={{ color: "var(--faint)" }}
              >
                {[
                  { label: "Paper", hex: theme.light.bg },
                  { label: "Ink", hex: theme.light.fg },
                  { label: "Accent", hex: theme.light.accent },
                  { label: "Night", hex: theme.dark.bg },
                  { label: "Night accent", hex: theme.dark.accent },
                ].map((s) => (
                  <span key={s.label} className="inline-flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full border"
                      style={{
                        backgroundColor: s.hex,
                        borderColor: "var(--border-strong)",
                      }}
                    />
                    {s.label} {s.hex}
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
