import { execSync } from "node:child_process";
import path from "node:path";

export const TEST_DATABASE_URL = "file:./test.db";

export function resetDatabase() {
  const root = path.resolve(__dirname, "..");

  execSync("npx prisma db seed", {
    cwd: root,
    env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
    stdio: "pipe",
  });
}
