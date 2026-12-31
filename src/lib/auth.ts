import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { z } from "zod";
import { clientIp } from "@/lib/client-ip";
import { db } from "@/lib/db";
import { allow } from "@/lib/rate-limit";

// next-auth v4 reads NEXTAUTH_URL; this project names the variable AUTH_URL.
process.env.NEXTAUTH_URL ??= process.env.AUTH_URL;

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().max(120),
  password: z.string().min(1).max(200),
});

// Compared against when the email is unknown, so both cases take the same time.
const dummyHash = bcrypt.hashSync("not-a-real-password", 12);

export const authOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  pages: { signIn: "/admin/login" },
  providers: [
    CredentialsProvider({
      credentials: { email: {}, password: {} },
      async authorize(input, req) {
        const ip = clientIp((n) => req.headers?.[n]);
        if (!allow(`login:${ip}`, 8, 15 * 60_000)) return null;

        const parsed = credentialsSchema.safeParse(input);
        if (!parsed.success) return null;

        const user = await db.adminUser.findUnique({ where: { email: parsed.data.email } });
        const match = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? dummyHash);
        return user && match ? { id: user.id, email: user.email } : null;
      },
    }),
  ],
};
