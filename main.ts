// Funniest Lost Sock Status Update — entry program.
// Posts one status update in the voice of a lost sock, saved as entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SOCK_STATUS =
  "Day 14 inside the dryer dimension: the lint is friendly, the static is family now, tell my pair I found a warmer cycle.";

function sockOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  if (env && env.trim() !== "") return env;
  return "/output";
}

function blankDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const sockDir = sockOutDir();
blankDir(sockDir);
writeFileSync(join(sockDir, "entry.txt"), SOCK_STATUS + "\n", "utf8");
console.log("status posted:", SOCK_STATUS.length, "characters");
