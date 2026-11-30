#!/usr/bin/env node
/**
 * Guardrail: pictures are drawn with `SafeImage` (shared/components/media/SafeImage.component.tsx).
 * `next/image` itself throws on a host `next.config.mjs` does not list, and most picture addresses
 * come from data, so importing it anywhere else is banned. Types may still be imported from it.
 *
 * Pure Node (no ripgrep).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src");
const ALLOWED = "shared/components/media/SafeImage.component.tsx";

function* codeFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "__tests__") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* codeFiles(full);
    else if (/\.(tsx?|jsx?|mjs)$/.test(entry.name)) yield full;
  }
}

const offenders = [];
for (const file of codeFiles(srcDir)) {
  const rel = path.relative(srcDir, file).split(path.sep).join("/");
  if (rel === ALLOWED) continue;
  const source = fs.readFileSync(file, "utf8");
  if (
    /^import (?!type )[^;]*?from ["']next\/(legacy\/)?image["']/m.test(source)
  )
    offenders.push(`  src/${rel}`);
}

if (offenders.length) {
  console.error(
    `Use <SafeImage> (${ALLOWED}) instead of next/image:\n${offenders.join("\n")}`,
  );
  process.exit(1);
}
