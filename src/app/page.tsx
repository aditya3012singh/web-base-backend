import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CopyButton } from "@/components/CopyButton";
import { StackExplorer } from "@/components/StackExplorer";
import { UsageTabs } from "@/components/UsageTabs";
import { LINKS, SMOKE_MATRIX } from "@/data/project";

async function getLatestNpmVersion(): Promise<string> {
  try {
    const res = await fetch(
      "https://registry.npmjs.org/@aditya3012singh/create-base-backend/latest",
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return LINKS.fallbackVersion;
    const data = (await res.json()) as { version?: string };
    return data.version || LINKS.fallbackVersion;
  } catch {
    return LINKS.fallbackVersion;
  }
}

const FEATURES = [
  {
    index: "01",
    title: "Authentication & OAuth",
    body: "JWT access and refresh token rotation stored hashed in the database, lockout after five failed attempts, and Google or GitHub OAuth through Passport.",
  },
  {
    index: "02",
    title: "Swappable data layer",
    body: "Repository interfaces decouple modules from PostgreSQL (Prisma 6) and MongoDB (Mongoose 9). Both share one unified User schema and retry wrapper.",
  },
  {
    index: "03",
    title: "Dual-mode event bus",
    body: "Emit and subscribe identically across Redis Pub/Sub, RabbitMQ topic exchanges, and Apache Kafka, with graceful fallback to the in-memory local bus.",
  },
  {
    index: "04",
    title: "Tracing & structured logs",
    body: "Request trace IDs propagate automatically through AsyncLocalStorage into daily-rotated Winston JSON logs, health probes, and Prometheus metrics.",
  },
  {
    index: "05",
    title: "Queues & realtime",
    body: "Dedicated BullMQ worker processes handle background jobs with retries and backoff, while Socket.IO scales horizontally using the Redis adapter.",
  },
  {
    index: "06",
    title: "Fail-fast configuration",
    body: "Zod validates environment variables on startup — enforcing 32+ character JWT secrets while keeping S3 credentials optional until presigning is used.",
  },
  {
    index: "07",
    title: "OpenAPI documentation",
    body: "Interactive Swagger UI mounts directly at /docs. Turning observability off removes Swagger and replaces metrics imports with zero-dependency shims.",
  },
  {
    index: "08",
    title: "Hardened deployment",
    body: "Multi-stage Docker builds run as non-root USER node without baked .env files. PM2 ecosystem configs manage both the API server and worker daemon.",
  },
];

const ARCH_ROWS = [
  {
    num: "01",
    layer: "Edge & Middleware",
    items: "Express 5 · Helmet · CORS · Rate Limiter · Request Timeout · Trace ID (AsyncLocalStorage)",
  },
  {
    num: "02",
    layer: "Modules & API",
    items: "Auth Service · Passport OAuth · Zod Validation · Swagger /docs · Health Probes",
  },
  {
    num: "03",
    layer: "Data & Async Core",
    items: "DBWrapper (Retries) · Prisma / Mongoose Repositories · ioredis Cache · BullMQ Workers · S3 Presigner",
  },
  {
    num: "04",
    layer: "Messaging & Telemetry",
    items: "DualModeEventBus · Redis / RabbitMQ / Kafka · Socket.IO Adapter · Winston JSON · Prometheus",
  },
];

export default async function Home() {
  const version = await getLatestNpmVersion();

  const tsCombos = SMOKE_MATRIX.filter((c) => c.template === "TS");
  const jsCombos = SMOKE_MATRIX.filter((c) => c.template === "JS");

  return (
    <div className="min-h-screen">
      <Navbar version={version} />

      <main>
        {/* Editorial Hero */}
        <section
          className="border-b py-16 sm:py-24"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--accent)" }}
              >
                @aditya3012singh/create-base-backend · v{version}
              </p>

              <h1
                className="font-editorial mt-5 text-5xl font-normal leading-[1.06] tracking-[-0.02em] sm:text-7xl"
                style={{ color: "var(--fg)" }}
              >
                Express 5 backends,{" "}
                <span className="italic" style={{ color: "var(--muted)" }}>
                  without the weight.
                </span>
              </h1>

              <p
                className="mx-auto mt-6 max-w-xl text-base leading-[1.7] sm:text-lg"
                style={{ color: "var(--muted)" }}
              >
                An interactive CLI that scaffolds pruned TypeScript or
                JavaScript APIs with swappable PostgreSQL or MongoDB
                repositories, Redis, RabbitMQ, or Kafka messaging, Docker, and
                CI. Verified across fourteen build combinations.
              </p>

              {/* Highlighted install command bar */}
              <div
                className="mx-auto mt-10 flex max-w-xl items-center justify-between gap-3 rounded-lg border px-5 py-3.5 shadow-sm"
                style={{
                  backgroundColor: "var(--code-bg)",
                  borderColor: "var(--code-border)",
                }}
              >
                <code
                  className="truncate font-mono text-xs sm:text-sm"
                  style={{ color: "var(--code-fg)" }}
                >
                  <span style={{ color: "var(--accent)" }}>$ </span>
                  {LINKS.cliCommand}
                </code>
                <CopyButton text={LINKS.cliCommand} onDark />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
                <a
                  href="#explorer"
                  className="rounded-md px-5 py-2.5 text-sm font-medium transition hover:opacity-85"
                  style={{
                    backgroundColor: "var(--btn-bg)",
                    color: "var(--btn-fg)",
                  }}
                >
                  Explore stack combinations
                </a>
                <a
                  href={LINKS.cliRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b pb-0.5 text-sm transition hover:opacity-70"
                  style={{
                    color: "var(--fg)",
                    borderColor: "var(--border-strong)",
                  }}
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/themes"
                  className="inline-flex items-center gap-1 border-b pb-0.5 text-sm transition hover:opacity-70"
                  style={{
                    color: "var(--muted)",
                    borderColor: "var(--border)",
                  }}
                >
                  Themes
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Quiet hairline summary row */}
            <div
              className="mt-20 grid grid-cols-2 gap-6 border-t pt-8 text-center sm:grid-cols-4 sm:gap-0 sm:divide-x"
              style={{ borderColor: "var(--border)" }}
            >
              {[
                { value: "14 / 14", label: "CI smoke-test matrix" },
                { value: "TS & JS", label: "Parity-aligned editions" },
                { value: "2 ORMs", label: "Prisma & Mongoose" },
                { value: "3 Brokers", label: "Redis · RabbitMQ · Kafka" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="px-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="font-editorial text-2xl font-normal tracking-tight sm:text-[1.75rem]"
                    style={{ color: "var(--fg)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="mt-0.5 font-mono text-[11px]"
                    style={{ color: "var(--faint)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Stack Explorer */}
        <StackExplorer />

        {/* Editorial Feature Index (no boxes, clean hairline rules) */}
        <section
          id="features"
          className="scroll-mt-20 border-b py-24 sm:py-28"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-14 max-w-xl">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--accent)" }}
              >
                Included Foundations
              </p>
              <h2
                className="font-editorial mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
                style={{ color: "var(--fg)" }}
              >
                Everything usually rebuilt{" "}
                <span className="italic" style={{ color: "var(--muted)" }}>
                  on the first week.
                </span>
              </h2>
            </div>

            <div className="grid gap-x-12 md:grid-cols-2">
              {FEATURES.map((feat) => (
                <div
                  key={feat.index}
                  className="border-t py-7"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {feat.index}
                    </span>
                    <div>
                      <h3
                        className="text-base font-medium tracking-tight"
                        style={{ color: "var(--fg)" }}
                      >
                        {feat.title}
                      </h3>
                      <p
                        className="mt-2 text-sm leading-[1.68]"
                        style={{ color: "var(--muted)" }}
                      >
                        {feat.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Minimal Architecture Table */}
        <section
          id="architecture"
          className="scroll-mt-20 border-b py-24 sm:py-28"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-12 max-w-xl">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--accent)" }}
              >
                Architecture
              </p>
              <h2
                className="font-editorial mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
                style={{ color: "var(--fg)" }}
              >
                Four explicit layers,{" "}
                <span className="italic" style={{ color: "var(--muted)" }}>
                  from edge to telemetry.
                </span>
              </h2>
            </div>

            <div
              className="border-b"
              style={{ borderColor: "var(--border)" }}
            >
              {ARCH_ROWS.map((row) => (
                <div
                  key={row.num}
                  className="grid gap-3 border-t py-5 sm:grid-cols-12 sm:items-baseline"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-baseline gap-4 sm:col-span-4">
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {row.num}
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--fg)" }}
                    >
                      {row.layer}
                    </span>
                  </div>
                  <div
                    className="font-mono text-xs leading-relaxed sm:col-span-8"
                    style={{ color: "var(--muted)" }}
                  >
                    {row.items}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Usage Guide */}
        <UsageTabs />

        {/* Quiet CI Verification Table */}
        <section
          id="quality"
          className="scroll-mt-20 border-b py-24 sm:py-28"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--accent)" }}
                >
                  Verification
                </p>
                <h2
                  className="font-editorial mt-3 text-3xl font-normal tracking-tight sm:text-4xl"
                  style={{ color: "var(--fg)" }}
                >
                  Fourteen combinations,{" "}
                  <span className="italic" style={{ color: "var(--muted)" }}>
                    checked in CI.
                  </span>
                </h2>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  Every push runs file pruning assertions, Dockerfile and CI
                  cleanup checks, <code className="font-mono text-xs">tsc --noEmit</code>{" "}
                  for TypeScript, and{" "}
                  <code className="font-mono text-xs">node --check</code> for
                  JavaScript — including minimal builds with no tests or metrics.
                </p>
              </div>
              <span
                className="font-mono text-xs"
                style={{ color: "var(--accent)" }}
              >
                14 / 14 passing
              </span>
            </div>

            <div className="overflow-x-auto border-t" style={{ borderColor: "var(--border)" }}>
              <table className="w-full text-left text-xs">
                <tbody>
                  {[
                    { edition: "TypeScript", rows: tsCombos },
                    { edition: "JavaScript", rows: jsCombos },
                  ].map((group) => (
                    <tr
                      key={group.edition}
                      className="border-b align-top"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <th
                        className="w-36 py-5 pr-6 font-sans text-sm font-medium"
                        style={{ color: "var(--fg)" }}
                      >
                        {group.edition}
                      </th>
                      <td className="py-5">
                        <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-4">
                          {group.rows.map((combo, idx) => (
                            <span
                              key={`${combo.db}-${combo.broker}-${idx}`}
                              className="inline-flex items-center gap-2 font-mono text-[11px]"
                              style={{ color: "var(--muted)" }}
                            >
                              <Check
                                className="h-3 w-3 shrink-0"
                                style={{ color: "var(--accent)" }}
                              />
                              {combo.db} · {combo.broker}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Repositories */}
        <section className="py-24">
          <div className="mx-auto max-w-5xl px-6">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "var(--accent)" }}
            >
              Repositories
            </p>
            <h2
              className="font-editorial mt-3 text-3xl font-normal tracking-tight"
              style={{ color: "var(--fg)" }}
            >
              Source code & packages
            </h2>

            <div
              className="mt-10 divide-y border-y"
              style={{ borderColor: "var(--border)" }}
            >
              {[
                {
                  name: "create-base-backend",
                  role: "Interactive npm CLI",
                  desc: "Downloads, prunes files and dependencies, rewrites Docker/CI, and runs the 14-combo smoke matrix.",
                  href: LINKS.cliRepo,
                },
                {
                  name: "production-express-typescript-starter",
                  role: "TypeScript edition",
                  desc: "Type-safe Express 5 starter with Zod env schemas, Vitest, Swagger, BullMQ, and PM2/Docker configs.",
                  href: LINKS.tsRepo,
                },
                {
                  name: "initial-backend-js",
                  role: "JavaScript (ESM) edition",
                  desc: "Parity-aligned ES Module starter with unified User schema, event bus providers, and health probes.",
                  href: LINKS.jsRepo,
                },
              ].map((repo) => (
                <a
                  key={repo.name}
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-2 py-6 transition hover:opacity-75 sm:grid-cols-12 sm:items-baseline"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="sm:col-span-5">
                    <span
                      className="font-mono text-sm font-medium"
                      style={{ color: "var(--fg)" }}
                    >
                      {repo.name}
                    </span>
                    <span
                      className="ml-3 text-xs"
                      style={{ color: "var(--faint)" }}
                    >
                      {repo.role}
                    </span>
                  </div>
                  <p
                    className="text-sm sm:col-span-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {repo.desc}
                  </p>
                  <div
                    className="flex sm:col-span-1 sm:justify-end"
                    style={{ color: "var(--faint)" }}
                  >
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer
        className="border-t py-10"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 text-xs sm:flex-row sm:items-center"
          style={{ color: "var(--faint)" }}
        >
          <span className="font-mono">
            @aditya3012singh/create-base-backend · MIT
          </span>
          <div className="flex items-center gap-6">
            <Link href="/themes" className="transition hover:opacity-75">
              Themes
            </Link>
            <a
              href={LINKS.npm}
              target="_blank"
              rel="noreferrer"
              className="transition hover:opacity-75"
            >
              npm
            </a>
            <a
              href={LINKS.cliRepo}
              target="_blank"
              rel="noreferrer"
              className="transition hover:opacity-75"
            >
              GitHub
            </a>
            <a href="#" className="transition hover:opacity-75">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
