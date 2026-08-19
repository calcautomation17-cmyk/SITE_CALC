import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "dist");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const ignored = new Set(["dist", ".git", "node_modules"]);
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (ignored.has(entry.name) || entry.name === "build.mjs" || entry.name === "package.json") continue;
  await cp(join(root, entry.name), join(out, entry.name), { recursive: true });
}
