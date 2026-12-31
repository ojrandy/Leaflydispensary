// Writes deploy-data/ (database.sql and uploads.zip) from the local database, for the first upload.
// Usage: node scripts/export-launch-data.mjs [--all]
// Orders, reviews, the waiting list and admin accounts are always left out. Without --all, only the
// client's own catalogue (SKU "PIF-") is kept: registry and demo products have invented prices.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const container = "dispensary-db";
const source = "dispensary";
const copy = "launch_export";
const all = process.argv.includes("--all");

const docker = (args, input) =>
  execFileSync("docker", ["exec", "-i", container, ...args], { input, encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
const sql = (database, statement) => docker(["psql", "-U", "postgres", "-d", database, "-v", "ON_ERROR_STOP=1", "-Atc", statement]);

docker(["dropdb", "-U", "postgres", "--if-exists", copy]);
docker(["createdb", "-U", "postgres", copy]);
try {
  docker(["psql", "-U", "postgres", "-d", copy, "-q", "-v", "ON_ERROR_STOP=1"], docker(["pg_dump", "-U", "postgres", source]));
  sql(copy, 'DELETE FROM "Review"; DELETE FROM "OrderItem"; DELETE FROM "Order"; DELETE FROM "WaitlistEntry"; DELETE FROM "AdminUser";');
  if (!all) sql(copy, `DELETE FROM "Product" WHERE sku IS NULL OR sku NOT LIKE 'PIF-%';`);

  const dump = docker(["pg_dump", "-U", "postgres", "--no-owner", "--no-privileges", "--inserts", copy])
    // psql-only commands and newer settings that phpPgAdmin or an older server rejects.
    .split("\n")
    .filter((line) => !/^\\(un)?restrict |^SET transaction_timeout/.test(line))
    .join("\n");
  const images = sql(copy, 'SELECT path FROM "ProductImage" UNION SELECT logo FROM "PaymentMethod" WHERE logo IS NOT NULL').split("\n").filter(Boolean);
  const products = sql(copy, 'SELECT count(*) FROM "Product"').trim();

  rmSync("deploy-data", { recursive: true, force: true });
  mkdirSync("deploy-data/uploads", { recursive: true });
  writeFileSync("deploy-data/database.sql", dump);
  const uploads = process.env.UPLOAD_DIR || "uploads";
  const missing = images.filter((name) => !existsSync(path.join(uploads, name)));
  for (const name of images.filter((name) => !missing.includes(name))) {
    copyFileSync(path.join(uploads, name), path.join("deploy-data", "uploads", name));
  }
  // Windows ships a tar that writes zip files; Git's tar on PATH does not.
  if (process.platform === "win32") {
    execFileSync(path.join(process.env.SystemRoot, "System32", "tar.exe"), ["-a", "-cf", "uploads.zip", "uploads"], { cwd: "deploy-data" });
  } else {
    execFileSync("zip", ["-qr", "uploads.zip", "uploads"], { cwd: "deploy-data" });
  }
  console.log(`deploy-data ready: ${products} products, ${images.length - missing.length} pictures, ${missing.length} missing.`);
} finally {
  docker(["dropdb", "-U", "postgres", "--if-exists", copy]);
}
