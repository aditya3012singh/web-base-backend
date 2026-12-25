"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";

type DocTab = "events" | "database" | "auth" | "testing" | "deploy";

const TAB_DATA: Record<
  DocTab,
  {
    label: string;
    intro: string;
    snippets: { title: string; path: string; code: string }[];
  }
> = {
  events: {
    label: "Event Bus",
    intro:
      "A single interface across Redis Pub/Sub, RabbitMQ (durable topic exchange), and Apache Kafka (single consume loop routed by message key), falling back cleanly to the local in-memory bus.",
    snippets: [
      {
        title: "Emit an event",
        path: "src/modules/orders/orders.service.ts",
        code: `import dualModeEventBus from '../../core/events/dualModeEventBus.js';

await dualModeEventBus.emitEvent('ORDER_COMPLETED', {
  orderId: 'order_1001',
  amount: 150.0,
  email: 'buyer@domain.com',
});`,
      },
      {
        title: "Register a listener",
        path: "src/core/events/listeners/index.ts",
        code: `import { IEventBus } from '../eventBus.interface.js';
import logger from '../../logger/structuredLogger.js';

export function registerListeners(eventBus: IEventBus): void {
  eventBus.onEvent('ORDER_COMPLETED', async (payload) => {
    logger.info(\`Processing order \${payload.orderId}\`);
  });
}`,
      },
    ],
  },
  database: {
    label: "Database",
    intro:
      "Business logic talks only to repository interfaces. Both PostgreSQL (Prisma 6) and MongoDB (Mongoose 9) share the same User fields, OAuth identifiers, and retry wrapper.",
    snippets: [
      {
        title: "PostgreSQL & Prisma",
        path: "CLI",
        code: `npx prisma generate
npx prisma migrate dev
npx prisma db seed`,
      },
      {
        title: "MongoDB & Mongoose",
        path: "src/core/config/seed.ts",
        code: `import { ProductModel } from '../../modules/products/models/product.model.js';

await ProductModel.create({
  name: 'Development Server',
  price: 99.99,
});

// Run with: npm run db:seed`,
      },
    ],
  },
  auth: {
    label: "Authentication",
    intro:
      "Hashed refresh-token rotation, account lockout after five failed logins (15 min), Google and GitHub OAuth through Passport, and Zod startup validation.",
    snippets: [
      {
        title: "Unified User schema",
        path: "prisma/schema/user.prisma",
        code: `model User {
  id                   String    @id @default(uuid())
  username             String    @unique
  email                String    @unique
  password             String?
  role                 Role      @default(USER)
  googleId             String?   @unique
  githubId             String?   @unique
  refreshTokenHash     String?
  loginAttempts        Int       @default(0)
  lockUntil            DateTime?
  resetPasswordToken   String?   @unique
  resetPasswordExpires DateTime?
}`,
      },
      {
        title: "Default routes",
        path: "HTTP",
        code: `GET  /docs              Swagger UI
GET  /api/health        Liveness probe
GET  /api/health-check  Dependency diagnostics + traceId
GET  /metrics           Prometheus scrape endpoint
POST /api/auth/register Create account + issue cookies
POST /api/auth/login    Lockout + token rotation
GET  /api/auth/google   Google OAuth
GET  /api/auth/github   GitHub OAuth`,
      },
    ],
  },
  testing: {
    label: "Testing & CI",
    intro:
      "Vitest and Supertest run isolated with database-agnostic mocks. The CLI repository runs a 14-combination smoke-test matrix on every push.",
    snippets: [
      {
        title: "Template test suite",
        path: "CLI",
        code: `npm run test
npm run test:watch
npm run test:coverage`,
      },
      {
        title: "CLI scaffold verification",
        path: "create-base-backend",
        code: `# Tests {ts, js} x {postgres, mongodb} x {redis, rabbitmq, kafka}
# plus minimal builds (no tests, no metrics)
npm run test:smoke`,
      },
    ],
  },
  deploy: {
    label: "Deployment",
    intro:
      "Multi-stage Docker builds run as non-root USER node without baking .env files into image layers. PM2 manages both the API server and BullMQ worker.",
    snippets: [
      {
        title: "Docker",
        path: "Dockerfile",
        code: `docker build -t my-base-api:latest .
docker run -d -p 4000:4000 --env-file .env.production my-base-api:latest`,
      },
      {
        title: "PM2",
        path: "ecosystem.config.cjs",
        code: `pm2 start ecosystem.config.cjs
pm2 logs`,
      },
    ],
  },
};

const KEYS: DocTab[] = ["events", "database", "auth", "testing", "deploy"];

export function UsageTabs() {
  const [active, setActive] = useState<DocTab>("events");
  const current = TAB_DATA[active];

  return (
    <section
      id="guide"
      className="scroll-mt-20 border-b py-24 sm:py-28"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--accent)" }}
          >
            Usage Guide
          </p>
          <h2
            className="font-editorial mt-3 text-3xl font-normal leading-tight tracking-tight sm:text-4xl"
            style={{ color: "var(--fg)" }}
          >
            Consistent conventions{" "}
            <span className="italic" style={{ color: "var(--muted)" }}>
              across every stack.
            </span>
          </h2>
        </div>

        {/* Underline tab bar */}
        <div
          className="mb-8 flex flex-wrap gap-6 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          {KEYS.map((key) => {
            const isActive = key === active;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActive(key)}
                className="pb-3 text-sm transition"
                style={{
                  color: isActive ? "var(--fg)" : "var(--faint)",
                  fontWeight: isActive ? 500 : 400,
                  borderBottom: isActive
                    ? "1.5px solid var(--accent)"
                    : "1.5px solid transparent",
                  marginBottom: "-1px",
                }}
              >
                {TAB_DATA[key].label}
              </button>
            );
          })}
        </div>

        <p
          className="mb-8 max-w-2xl text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--muted)" }}
        >
          {current.intro}
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {current.snippets.map((s) => (
            <div
              key={s.title}
              className="flex flex-col overflow-hidden rounded-lg border"
              style={{
                backgroundColor: "var(--code-bg)",
                borderColor: "var(--code-border)",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-2.5"
                style={{
                  backgroundColor: "var(--code-bar)",
                  borderColor: "var(--code-border)",
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-stone-200">
                    {s.title}
                  </div>
                  <div
                    className="truncate font-mono text-[11px]"
                    style={{ color: "var(--code-muted)" }}
                  >
                    {s.path}
                  </div>
                </div>
                <CopyButton text={s.code} onDark />
              </div>
              <pre
                className="flex-1 overflow-x-auto p-4 font-mono text-[12px] leading-[1.7]"
                style={{ color: "var(--code-fg)" }}
              >
                {s.code}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
