#!/usr/bin/env node
/**
 * Guardrail: every text-size class must be one the theme defines. Tailwind emits nothing for any
 * other, so the text silently takes the size around it (usually 16px). The sizes are read from
 * `globals.css`, and `cn()` has to know each of them too: it treats a size it does not know as a
 * colour, and drops one of the two when both are given.
 *
 * Pure Node (no ripgrep).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src");
const read = (file) => fs.readFileSync(path.join(srcDir, file), "utf8");

const css = read("shared/styles/globals.css");
const matches = (text, pattern) => [...text.matchAll(pattern)].map((m) => m[1]);
/** Sizes registered with Tailwind: `--text-x: var(--text-x);` in the theme block. */
const themeSizes = matches(css, /--text-([a-z0-9-]+):\s*var\(--text-\1\);/g);
/** Hand-written classes that carry their own size. */
const ownClasses = matches(css, /(?:^\.|@utility )text-([a-z0-9-]+)\s*\{/gm);
const defined = new Set([...themeSizes, ...ownClasses]);

const SIZE_CLASS =
  /(?<![\w-])text-((?:display|body|label|mono|caption|heading|title|eyebrow|h\d)(?:-[a-z0-9]+)*)(?![\w-])/g;

function* codeFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "__tests__") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* codeFiles(full);
    else if (/\.tsx?$/.test(entry.name)) yield full;
  }
}

const offenders = [];
for (const file of codeFiles(srcDir)) {
  const rel = path.relative(srcDir, file).split(path.sep).join("/");
  fs.readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, index) => {
      for (const [name, size] of line.matchAll(SIZE_CLASS)) {
        if (!defined.has(size))
          offenders.push(`  src/${rel}:${index + 1}: ${name}`);
      }
    });
}

const merge = read("shared/utils/dom/cn.ts").match(
  /FONT_SIZE_TOKENS = \[([^\]]*)\]/,
);
const known = new Set(matches(merge?.[1] ?? "", /"([a-z0-9-]+)"/g));
const unknownToMerge = themeSizes.filter((size) => !known.has(size));

if (!themeSizes.length) {
  console.error("No text sizes found in shared/styles/globals.css.");
  process.exit(1);
}
if (offenders.length) {
  console.error(
    `Undefined text sizes. Use one of: ${[...defined].map((s) => `text-${s}`).join(", ")}\n` +
      offenders.join("\n"),
  );
}
if (unknownToMerge.length) {
  console.error(
    `Add to FONT_SIZE_TOKENS in shared/utils/dom/cn.ts: ${unknownToMerge.join(", ")}`,
  );
}
if (offenders.length || unknownToMerge.length) process.exit(1);
