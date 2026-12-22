// @vitest-environment node
import { afterEach, expect, it } from "vitest";
import {
  mkdtempSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  unlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { failures, limits, measureBuild } from "./bundle-budgets.mjs";

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0))
    rmSync(dir, { recursive: true, force: true });
});

function build() {
  const dir = mkdtempSync(path.join(tmpdir(), "ecom-budget-"));
  dirs.push(dir);
  const write = (file: string, body: string) => {
    const full = path.join(dir, file);
    mkdirSync(path.dirname(full), { recursive: true });
    writeFileSync(full, body);
  };
  write(
    "build-manifest.json",
    JSON.stringify({ rootMainFiles: ["static/runtime.js"] }),
  );
  write("app-path-routes-manifest.json", JSON.stringify({ "/page": "/" }));
  for (const file of ["runtime", "view", "lazy", "shared"])
    write("static/" + file + ".js", file);
  const manifest = {
    entryJSFiles: { layout: ["static/shared.js"] },
    clientModules: {
      view: { chunks: ["/_next/static/shared.js", "/_next/static/view.js"] },
    },
  };
  write(
    "server/app/page_client-reference-manifest.js",
    'globalThis.__RSC_MANIFEST["/page"] = ' + JSON.stringify(manifest) + ";",
  );
  return dir;
}
it("counts the runtime and shared modules once per page and lazy downloads in the aggregate", () => {
  const result = measureBuild(build());
  expect(result.chunks.size).toBe(4);
  expect(result.routes.get("/page")).toBe(
    result.total - result.chunks.get("static/lazy.js")!,
  );
  expect(failures(result)).toEqual([]);
});
it.each(["static/view.js", "server/app/page_client-reference-manifest.js"])(
  "rejects a missing %s",
  (file) => {
    const dir = build();
    unlinkSync(path.join(dir, file));
    expect(() => measureBuild(dir)).toThrow(/Missing/);
  },
);
it("checks the three limits independently, including a single excess byte", () => {
  const measured = (a: number, b: number, c: number) =>
    failures({
      total: a,
      chunks: new Map([["file", b]]),
      routes: new Map([["page", c]]),
    });
  expect(measured(limits.total, limits.chunk, limits.route)).toEqual([]);
  expect(measured(limits.total + 1, 1, 1)).toHaveLength(1);
  expect(measured(1, limits.chunk + 1, 1)).toHaveLength(1);
  expect(measured(1, 1, limits.route + 1)).toHaveLength(1);
});
