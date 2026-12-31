import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaPg } from "@prisma/adapter-pg";
import ws from "ws";
import { PrismaClient } from "../generated/prisma/client";

// Neon is reached over WebSockets on port 443, because the web host blocks the Postgres port.
// `ws` is used rather than Node's own WebSocket, whose WebAssembly can exceed shared-hosting limits.
neonConfig.webSocketConstructor = ws;

function adapter() {
  const connectionString = process.env.DATABASE_URL;
  const isNeon = connectionString?.includes(".neon.tech");
  return isNeon ? new PrismaNeon({ connectionString }) : new PrismaPg({ connectionString });
}

// The client is kept across reloads in development. It is replaced when `prisma generate`
// has produced a new one, so a running server does not keep using the old schema.
const globalForPrisma = globalThis as unknown as { prisma?: { db: PrismaClient; Client: typeof PrismaClient } };

export const db =
  globalForPrisma.prisma?.Client === PrismaClient
    ? globalForPrisma.prisma.db
    : new PrismaClient({
        adapter: adapter(),
        // A sleeping Neon database and a new WebSocket can take longer than the 2 second default.
        transactionOptions: { maxWait: 10_000, timeout: 20_000 },
      });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = { db, Client: PrismaClient };
