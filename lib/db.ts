import { PrismaClient } from "@prisma/client";

// Reuse one client across hot-reloads / serverless invocations.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({ log: ["error"] });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// True only when a database is actually configured. Lets the data layer fall
// back to bundled static content while you haven't connected Neon yet.
export const dbReady = Boolean(process.env.DATABASE_URL);
