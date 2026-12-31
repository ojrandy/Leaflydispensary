// Creates an admin, or resets the password of an existing one.
// Usage: set ADMIN_EMAIL and ADMIN_PASSWORD, then run `npm run create-admin`.
// With `-- --sql` it prints the statement instead, for a server where the script cannot run.
import "dotenv/config";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { db } from "../src/lib/db";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters).");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  if (process.argv.includes("--sql")) {
    const quote = (value: string) => `'${value.replaceAll("'", "''")}'`;
    console.log(
      `INSERT INTO public."AdminUser" (id, email, "passwordHash") VALUES (${quote(randomUUID())}, ${quote(email)}, ${quote(passwordHash)}) ` +
        `ON CONFLICT (email) DO UPDATE SET "passwordHash" = EXCLUDED."passwordHash";`,
    );
    return;
  }
  await db.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });
  console.log(`Admin ready: ${email}`);
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
