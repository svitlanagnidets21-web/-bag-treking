import { execSync } from "node:child_process";
import path from "node:path";
import { TEST_DATABASE_URL } from "./db";

export default async function globalSetup() {
  const root = path.resolve(__dirname, "..");

  execSync("npx prisma migrate deploy", {
    cwd: root,
    env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
    stdio: "inherit",
  });

  execSync("npx prisma db seed", {
    cwd: root,
    env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
    stdio: "inherit",
  });
}
