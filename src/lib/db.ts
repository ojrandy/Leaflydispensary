import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

// The client is kept across reloads in development. It is replaced when `prisma generate`
// has produced a new one, so a running server does not keep using the old schema.
const globalForPrisma = globalThis as unknown as { prisma?: { db: PrismaClient; Client: typeof PrismaClient } };

export const db =
  globalForPrisma.prisma?.Client === PrismaClient
    ? globalForPrisma.prisma.db
    : new PrismaClient({
        adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
      });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = { db, Client: PrismaClient };
