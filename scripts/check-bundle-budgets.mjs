#!/usr/bin/env node
import path from "node:path";
import { measureBuild, failures, limits } from "./lib/bundle-budgets.mjs";

const build = measureBuild(path.resolve(import.meta.dirname, "../.next"));
function summary(label, sizes, limit) {
  console.log(
    label + " (" + sizes.size + ", ceiling " + limit / 1024 + " KiB gzip)",
  );
  for (const [name, size] of [...sizes]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)) {
    console.log((size / 1024).toFixed(1).padStart(8) + " KiB  " + name);
  }
}
summary("Largest routes", build.routes, limits.route);
summary("Largest chunks", build.chunks, limits.chunk);
console.log(
  "Total client JS: " +
    (build.total / 1024).toFixed(1) +
    " KiB gzipped (ceiling " +
    limits.total / 1024 +
    " KiB).",
);
const errors = failures(build);
for (const error of errors) console.error("BUDGET EXCEEDED: " + error);
if (errors.length) process.exitCode = 1;
