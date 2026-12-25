export type TemplateEdition = "ts" | "js";
export type DatabaseOption = "postgres" | "mongodb";
export type EventBusOption = "redis" | "rabbitmq" | "kafka";

export interface StackConfig {
  template: TemplateEdition;
  database: DatabaseOption;
  eventBus: EventBusOption;
  includeTesting: boolean;
  includeMetrics: boolean;
}

export const LINKS = {
  npm: "https://www.npmjs.com/package/@aditya3012singh/create-base-backend",
  cliRepo: "https://github.com/aditya3012singh/create-base-backend",
  tsRepo: "https://github.com/aditya3012singh/production-express-typescript-starter",
  jsRepo: "https://github.com/aditya3012singh/initial-backend-js",
  cliCommand: "npx @aditya3012singh/create-base-backend",
  fallbackVersion: "1.1.8",
};

export interface ScaffoldPreview {
  tree: string[];
  packageJson: string;
  envExample: string;
  prunedItems: string[];
  keptBrokerFile: string;
  removedDepsCount: number;
  terminalLines: string[];
}

export function buildScaffoldPreview(config: StackConfig): ScaffoldPreview {
  const isTs = config.template === "ts";
  const ext = isTs ? "ts" : "js";
  const prunedItems: string[] = [];

  const deps: Record<string, string> = {
    "@aws-sdk/client-s3": "^3.1000.0",
    "@aws-sdk/s3-request-presigner": "^3.1005.0",
    "@socket.io/redis-adapter": "^7.2.0",
    bcrypt: "^6.0.0",
    bullmq: "^5.69.3",
    "cookie-parser": "^1.4.7",
    cors: "^2.8.6",
    dotenv: "^17.2.3",
    express: "^5.2.1",
    "express-rate-limit": "^8.2.1",
    helmet: "^8.1.0",
    ioredis: "^5.9.3",
    jsonwebtoken: "^9.0.3",
    morgan: "^1.10.1",
    nodemailer: "^6.9.13",
    passport: "^0.7.0",
    "passport-github2": "^0.1.12",
    "passport-google-oauth20": "^2.0.0",
    "socket.io": "^4.8.3",
    winston: "^3.19.0",
    "winston-daily-rotate-file": "^5.0.0",
    zod: "^4.3.6",
  };

  const devDeps: Record<string, string> = isTs
    ? {
        "@types/bcrypt": "^5.0.2",
        "@types/cookie-parser": "^1.4.7",
        "@types/cors": "^2.8.17",
        "@types/express": "^5.0.0",
        "@types/jsonwebtoken": "^9.0.6",
        "@types/node": "^20.11.0",
        tsx: "^4.7.1",
        typescript: "^5.3.3",
      }
    : {
        nodemon: "^3.1.11",
      };

  const scripts: Record<string, string> = isTs
    ? {
        build: "tsc",
        start: "node dist/index.js",
        dev: "tsx watch src/index.ts",
        worker: "tsx watch src/core/queue/worker.ts",
      }
    : {
        start: "node src/index.js",
        dev: "nodemon src/index.js",
        worker: "nodemon src/core/queue/worker.js",
      };

  let removedDepsCount = 0;

  if (config.database === "postgres") {
    deps["@prisma/client"] = "^6.19.2";
    devDeps["prisma"] = "^6.19.2";
    scripts["prisma"] = "prisma";
    prunedItems.push(
      `mongoose`,
      `src/core/config/mongoose.${ext}`,
      `src/modules/auth/models/user.model.${ext}`,
      `mongoose.user.repository.${ext}`,
      `src/core/config/seed.${ext}`,
    );
    removedDepsCount += 1;
  } else {
    deps["mongoose"] = "^9.9.1";
    scripts["db:seed"] = isTs
      ? "tsx src/core/config/seed.ts"
      : "node src/core/config/seed.js";
    prunedItems.push(
      `@prisma/client`,
      `prisma`,
      `prisma/`,
      `prisma.user.repository.${ext}`,
      `Prisma steps in Dockerfile & ci.yml`,
    );
    removedDepsCount += 2;
  }

  let keptBrokerFile = `redisEventBus.${ext}`;
  if (config.eventBus === "redis") {
    deps["redis"] = "^5.11.0";
    prunedItems.push(`amqplib`, `kafkajs`, `src/core/events/providers/`);
    removedDepsCount += isTs ? 3 : 2;
  } else if (config.eventBus === "rabbitmq") {
    deps["amqplib"] = "^2.0.1";
    if (isTs) devDeps["@types/amqplib"] = "^0.10.8";
    keptBrokerFile = `providers/rabbitmq.bus.${ext}`;
    prunedItems.push(
      `redis`,
      `kafkajs`,
      `providers/kafka.bus.${ext}`,
      `redisEventBus.${ext}`,
      `distributedEventBus.${ext}`,
    );
    removedDepsCount += 2;
  } else {
    deps["kafkajs"] = "^2.2.4";
    keptBrokerFile = `providers/kafka.bus.${ext}`;
    prunedItems.push(
      `redis`,
      `amqplib`,
      `providers/rabbitmq.bus.${ext}`,
      `redisEventBus.${ext}`,
      `distributedEventBus.${ext}`,
    );
    removedDepsCount += isTs ? 3 : 2;
  }

  if (config.includeTesting) {
    scripts["test"] = "vitest run";
    scripts["test:watch"] = "vitest";
    scripts["test:coverage"] = "vitest run --coverage";
    devDeps["vitest"] = "^4.1.10";
    devDeps["supertest"] = "^7.2.2";
    devDeps["@vitest/coverage-v8"] = "^4.1.10";
    devDeps["vitest-mock-extended"] = "^5.1.1";
  } else {
    prunedItems.push(
      `vitest`,
      `supertest`,
      `vitest.config.${ext}`,
      `__tests__/ directories`,
    );
    removedDepsCount += 4;
  }

  if (config.includeMetrics) {
    deps["prom-client"] = "^15.1.0";
    deps["swagger-ui-express"] = "^5.0.1";
    if (isTs) devDeps["@types/swagger-ui-express"] = "^4.1.8";
  } else {
    prunedItems.push(
      `prom-client`,
      `swagger-ui-express`,
      `swagger.${ext}`,
      `metrics.middleware.${ext}`,
      `metrics.routes.${ext}`,
    );
    removedDepsCount += isTs ? 3 : 2;
  }

  const sortKeys = (obj: Record<string, string>) =>
    Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));

  const pkg: Record<string, unknown> = {
    name: `my-${config.database}-${config.eventBus}-api`,
    version: "1.0.0",
    type: "module",
    scripts,
    ...(config.database === "postgres"
      ? {
          prisma: {
            seed: isTs ? "tsx prisma/seed.ts" : "node prisma/seed.js",
            schema: "prisma/schema",
          },
        }
      : {}),
    dependencies: sortKeys(deps),
    devDependencies: sortKeys(devDeps),
  };

  const tree: string[] = [
    `my-${config.database}-${config.eventBus}-api/`,
    `├── .github/workflows/ci.yml${config.database === "mongodb" ? "   # Prisma step stripped" : ""}`,
    ...(config.database === "postgres"
      ? [
          `├── prisma/`,
          `│   ├── schema/`,
          `│   │   ├── config.prisma`,
          `│   │   ├── user.prisma`,
          `│   │   └── migrations/`,
          `│   └── seed.${ext}`,
        ]
      : []),
    `├── src/`,
    `│   ├── api/middleware/            # helmet, rateLimit, traceId, timeout`,
    `│   ├── core/`,
    `│   │   ├── cache/                 # CacheManager, UserCache, ioredis`,
    `│   │   ├── config/`,
    `│   │   │   ├── db.${ext}            # ${config.database === "postgres" ? "Prisma client" : "Mongoose (renamed from mongoose." + ext + ")"}`,
    `│   │   │   ├── db.wrapper.${ext}    # Retry & telemetry wrapper`,
    `│   │   │   ├── env.${ext}           # Zod schema validation`,
    ...(config.database === "mongodb"
      ? [`│   │   │   ├── seed.${ext}          # Mongoose seeding script`]
      : []),
    ...(config.includeMetrics
      ? [`│   │   │   └── swagger.${ext}       # OpenAPI /docs config`]
      : []),
    `│   │   ├── email/                 # Nodemailer service`,
    `│   │   ├── events/`,
    `│   │   │   ├── dualModeEventBus.${ext}`,
    `│   │   │   ├── eventBus.${ext}      # In-memory local bus`,
    `│   │   │   ├── ${keptBrokerFile}`,
    `│   │   │   └── listeners/index.${ext}`,
    `│   │   ├── health/                # /api/health & /api/health-check`,
    `│   │   ├── logger/                # Winston + AsyncLocalStorage`,
    `│   │   ├── metrics/               # ${config.includeMetrics ? "Prometheus registry & collectors" : "Zero-dep no-op shims"}`,
    `│   │   └── queue/                 # BullMQ service & worker`,
    `│   ├── integrations/`,
    `│   │   ├── s3/s3.service.${ext}     # Optional AWS S3 / R2 presigner`,
    `│   │   └── socket/                # Socket.IO + Redis adapter`,
    `│   ├── modules/auth/`,
    ...(config.database === "mongodb"
      ? [`│   │   ├── models/user.model.${ext}`]
      : []),
    `│   │   ├── repositories/`,
    `│   │   │   ├── user.repository.${ext}`,
    `│   │   │   └── providers/${config.database === "postgres" ? "prisma" : "mongoose"}.user.repository.${ext}`,
    ...(config.includeTesting
      ? [`│   │   └── __tests__/auth.service.test.${ext}`]
      : []),
    `│   ├── app.${ext}`,
    `│   ├── index.${ext}`,
    `│   └── server.${ext}`,
    `├── Dockerfile                     # Non-root multi-stage${config.database === "mongodb" ? " (no Prisma)" : ""}`,
    `├── ecosystem.config.cjs           # PM2 API + Worker daemon`,
    ...(config.includeTesting ? [`├── vitest.config.${ext}`] : []),
    ...(isTs ? [`├── tsconfig.json`] : []),
    `└── package.json`,
  ];

  const envLines = [
    `NODE_ENV=development`,
    `PORT=4000`,
    `FRONTEND_URL="http://localhost:3000"`,
    ``,
    config.database === "postgres"
      ? `DATABASE_URL="postgresql://user:pass@localhost:5432/base_backend"`
      : `MONGODB_URI="mongodb://localhost:27017/base_backend"`,
    ``,
    `REDIS_HOST="localhost"`,
    `REDIS_PORT=6379`,
    ...(config.eventBus === "rabbitmq"
      ? [`RABBITMQ_URI="amqp://localhost:5672"`]
      : config.eventBus === "kafka"
        ? [`KAFKA_BROKERS="localhost:9092"`]
        : []),
    ``,
    `JWT_ACCESS_SECRET="change-me-min-32-characters-long-secret"`,
    `JWT_REFRESH_SECRET="change-me-min-32-characters-long-refresh"`,
    ``,
    `# Optional: only required when calling S3Service.getPresignedUrl()`,
    `# S3_BUCKET_NAME=""`,
    `# S3_ACCESS_KEY_ID=""`,
    `# S3_SECRET_ACCESS_KEY=""`,
  ];

  const terminalLines = [
    `$ ${LINKS.cliCommand}`,
    ``,
    `🚀 Welcome to the Base Backend Template Generator!`,
    ``,
    `✔ Enter your project name: my-${config.database}-${config.eventBus}-api`,
    `✔ Choose template edition: ${isTs ? "TypeScript Edition" : "JavaScript Edition"}`,
    `✔ Choose database layer: ${config.database === "postgres" ? "PostgreSQL + Prisma" : "MongoDB + Mongoose"}`,
    `✔ Choose event messaging broker: ${config.eventBus === "redis" ? "Redis Pub/Sub" : config.eventBus === "rabbitmq" ? "RabbitMQ (AMQP)" : "Apache Kafka"}`,
    `✔ Include Vitest testing suite? ${config.includeTesting ? "Yes" : "No"}`,
    `✔ Include Prometheus metrics & /docs? ${config.includeMetrics ? "Yes" : "No"}`,
    ``,
    `📥 Downloading ${isTs ? "TypeScript" : "JavaScript"} template...`,
    `✅ Template downloaded successfully!`,
    `🔧 Customizing codebase templates (${prunedItems.length} items pruned)...`,
    `📝 Created .env from .env.example`,
    `🎉 Your project is ready!`,
    ``,
    `  cd my-${config.database}-${config.eventBus}-api`,
    ...(config.database === "postgres" ? [`  npx prisma generate`] : []),
    `  npm run ${isTs ? "dev" : "start"}`,
  ];

  return {
    tree,
    packageJson: JSON.stringify(pkg, null, 2),
    envExample: envLines.join("\n"),
    prunedItems,
    keptBrokerFile,
    removedDepsCount,
    terminalLines,
  };
}

export const SMOKE_MATRIX = [
  { template: "TS", db: "Postgres", broker: "Redis" },
  { template: "TS", db: "Postgres", broker: "RabbitMQ" },
  { template: "TS", db: "Postgres", broker: "Kafka" },
  { template: "TS", db: "MongoDB", broker: "Redis" },
  { template: "TS", db: "MongoDB", broker: "RabbitMQ" },
  { template: "TS", db: "MongoDB", broker: "Kafka" },
  { template: "TS", db: "MongoDB", broker: "Kafka (minimal)" },
  { template: "JS", db: "Postgres", broker: "Redis" },
  { template: "JS", db: "Postgres", broker: "RabbitMQ" },
  { template: "JS", db: "Postgres", broker: "Kafka" },
  { template: "JS", db: "MongoDB", broker: "Redis" },
  { template: "JS", db: "MongoDB", broker: "RabbitMQ" },
  { template: "JS", db: "MongoDB", broker: "Kafka" },
  { template: "JS", db: "MongoDB", broker: "Kafka (minimal)" },
];
