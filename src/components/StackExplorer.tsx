"use client";

import { useMemo, useState } from "react";
import {
  buildScaffoldPreview,
  DatabaseOption,
  EventBusOption,
  StackConfig,
  TemplateEdition,
} from "@/data/project";
import { CopyButton } from "./CopyButton";

type PreviewTab = "terminal" | "tree" | "package" | "env";

export function StackExplorer() {
  const [config, setConfig] = useState<StackConfig>({
    template: "ts",
    database: "postgres",
    eventBus: "redis",
    includeTesting: true,
    includeMetrics: true,
  });

  const [tab, setTab] = useState<PreviewTab>("tree");
  const preview = useMemo(() => buildScaffoldPreview(config), [config]);

  const activeContent =
    tab === "terminal"
      ? preview.terminalLines.join("\n")
      : tab === "tree"
        ? preview.tree.join("\n")
        : tab === "package"
          ? preview.packageJson
          : preview.envExample;

  return (
    <section
      id="explorer"
      className="scroll-mt-20 border-b py-24 sm:py-28"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 max-w-2xl">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--accent)" }}
          >
            Interactive Explorer
          </p>
          <h2
            className="font-editorial mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
            style={{ color: "var(--fg)" }}
          >
            Only the stack you choose{" "}
            <span className="italic" style={{ color: "var(--muted)" }}>
              ships in your repo.
            </span>
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            Adjust the CLI prompts below to inspect the exact folder layout,
            trimmed <code className="font-mono text-[13px]">package.json</code>,
            environment variables, and pruned files.
          </p>
        </div>

        <div
          className="grid gap-10 border-t pt-10 lg:grid-cols-12"
          style={{ borderColor: "var(--border)" }}
        >
          {/* Left: Clean hairline option list */}
          <div className="space-y-8 lg:col-span-4">
            {/* Edition */}
            <div>
              <div
                className="mb-3 font-mono text-[11px] uppercase tracking-wider"
                style={{ color: "var(--faint)" }}
              >
                01 · Edition
              </div>
              <div
                className="flex gap-6 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                {(
                  [
                    { value: "ts", label: "TypeScript" },
                    { value: "js", label: "JavaScript" },
                  ] as { value: TemplateEdition; label: string }[]
                ).map((item) => {
                  const active = config.template === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() =>
                        setConfig((c) => ({ ...c, template: item.value }))
                      }
                      className="pb-2.5 text-sm transition"
                      style={{
                        color: active ? "var(--fg)" : "var(--faint)",
                        fontWeight: active ? 500 : 400,
                        borderBottom: active
                          ? "1.5px solid var(--accent)"
                          : "1.5px solid transparent",
                        marginBottom: "-1px",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Database */}
            <div>
              <div
                className="mb-3 font-mono text-[11px] uppercase tracking-wider"
                style={{ color: "var(--faint)" }}
              >
                02 · Database
              </div>
              <div
                className="flex gap-6 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                {(
                  [
                    { value: "postgres", label: "PostgreSQL" },
                    { value: "mongodb", label: "MongoDB" },
                  ] as { value: DatabaseOption; label: string }[]
                ).map((item) => {
                  const active = config.database === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() =>
                        setConfig((c) => ({ ...c, database: item.value }))
                      }
                      className="pb-2.5 text-sm transition"
                      style={{
                        color: active ? "var(--fg)" : "var(--faint)",
                        fontWeight: active ? 500 : 400,
                        borderBottom: active
                          ? "1.5px solid var(--accent)"
                          : "1.5px solid transparent",
                        marginBottom: "-1px",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Event Broker */}
            <div>
              <div
                className="mb-3 font-mono text-[11px] uppercase tracking-wider"
                style={{ color: "var(--faint)" }}
              >
                03 · Event Broker
              </div>
              <div
                className="flex flex-wrap gap-5 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                {(
                  [
                    { value: "redis", label: "Redis" },
                    { value: "rabbitmq", label: "RabbitMQ" },
                    { value: "kafka", label: "Kafka" },
                  ] as { value: EventBusOption; label: string }[]
                ).map((item) => {
                  const active = config.eventBus === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() =>
                        setConfig((c) => ({ ...c, eventBus: item.value }))
                      }
                      className="pb-2.5 text-sm transition"
                      style={{
                        color: active ? "var(--fg)" : "var(--faint)",
                        fontWeight: active ? 500 : 400,
                        borderBottom: active
                          ? "1.5px solid var(--accent)"
                          : "1.5px solid transparent",
                        marginBottom: "-1px",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional flags */}
            <div className="space-y-3">
              <div
                className="font-mono text-[11px] uppercase tracking-wider"
                style={{ color: "var(--faint)" }}
              >
                04 · Options
              </div>

              {[
                {
                  key: "includeTesting" as const,
                  label: "Vitest testing suite",
                  enabled: config.includeTesting,
                },
                {
                  key: "includeMetrics" as const,
                  label: "Prometheus & Swagger /docs",
                  enabled: config.includeMetrics,
                },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() =>
                    setConfig((c) => ({ ...c, [opt.key]: !c[opt.key] }))
                  }
                  className="flex w-full items-center justify-between border-b pb-3 text-left text-sm transition"
                  style={{ borderColor: "var(--border)", color: "var(--fg)" }}
                >
                  <span>{opt.label}</span>
                  <span
                    className="font-mono text-xs"
                    style={{
                      color: opt.enabled ? "var(--accent)" : "var(--faint)",
                    }}
                  >
                    {opt.enabled ? "Included" : "Pruned"}
                  </span>
                </button>
              ))}
            </div>

            {/* Removed summary */}
            <div className="pt-1">
              <div
                className="mb-2 flex items-center justify-between font-mono text-[11px]"
                style={{ color: "var(--faint)" }}
              >
                <span className="uppercase tracking-wider">Removed</span>
                <span>{preview.removedDepsCount} dependencies</span>
              </div>
              <p
                className="font-mono text-[11px] leading-6"
                style={{ color: "var(--muted)" }}
              >
                {preview.prunedItems.join(" · ")}
              </p>
            </div>
          </div>

          {/* Right: Clean warm dark code panel */}
          <div
            className="flex flex-col overflow-hidden rounded-lg border lg:col-span-8"
            style={{
              backgroundColor: "var(--code-bg)",
              borderColor: "var(--code-border)",
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
              style={{
                backgroundColor: "var(--code-bar)",
                borderColor: "var(--code-border)",
              }}
            >
              <div className="flex items-center gap-4 overflow-x-auto">
                {(
                  [
                    { id: "tree", label: "Structure" },
                    { id: "package", label: "package.json" },
                    { id: "env", label: ".env.example" },
                    { id: "terminal", label: "CLI Session" },
                  ] as const
                ).map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className="whitespace-nowrap py-1 font-mono text-[11px] transition"
                      style={{
                        color: active ? "#F5F1E9" : "var(--code-muted)",
                        borderBottom: active
                          ? "1px solid var(--accent)"
                          : "1px solid transparent",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <CopyButton text={activeContent} onDark />
            </div>

            <div className="flex-1 overflow-auto p-5">
              <pre
                className="font-mono text-[12px] leading-[1.75]"
                style={{ color: "var(--code-fg)" }}
              >
                {activeContent}
              </pre>
            </div>

            <div
              className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[11px]"
              style={{
                backgroundColor: "var(--code-bar)",
                borderColor: "var(--code-border)",
                color: "var(--code-muted)",
              }}
            >
              <span>src/core/events/{preview.keptBrokerFile}</span>
              <span>CI verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
