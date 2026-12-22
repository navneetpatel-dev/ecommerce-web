import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

// Route size is the union of the runtime, page, layouts and client references.
// Lazy chunks are always covered by the aggregate and single-chunk ceilings.
// Measured standalone production build across all app pages. Keep the
// combined limit independent from the cold route and single file ceilings.
export const limits = {
  total: 2800 * 1024,
  route: 720 * 1024,
  chunk: 400 * 1024,
};

function manifestEntries(source) {
  // Read Next 16's JSON assignments as data. Never execute the generated JS.
  const match = source.match(
    /__RSC_MANIFEST\[("(?:[^"\\]|\\.)*")\]\s*=\s*(\{.*\});?\s*$/s,
  );
  if (!match) throw new Error("Unrecognized Next client reference manifest");
  const { entryJSFiles, clientModules } = JSON.parse(match[2]);
  const entries = Object.values(entryJSFiles).flat();
  const references = Object.values(clientModules).flatMap(
    (module) => module.chunks,
  );
  const files = [...entries, ...references]
    .filter((x) => typeof x === "string" && x.endsWith(".js"))
    .map((x) => x.replace(/^\/?_next\//, ""));
  if (!files.length) throw new Error("No page JavaScript in " + match[1]);
  return [JSON.parse(match[1]), files];
}

export function measureBuild(dir) {
  const read = (file) => readFileSync(path.join(dir, file), "utf8");
  const { rootMainFiles } = JSON.parse(read("build-manifest.json"));
  if (!rootMainFiles?.length) throw new Error("Missing Next runtime");
  const pages = new Set(
    Object.keys(JSON.parse(read("app-path-routes-manifest.json"))).filter((k) =>
      k.endsWith("/page"),
    ),
  );
  if (!pages.size) throw new Error("Missing App Router pages");
  const chunks = new Map();
  for (const file of readdirSync(path.join(dir, "static"), {
    recursive: true,
  })) {
    if (!file.endsWith(".js")) continue;
    const key = "static/" + file.split(path.sep).join("/");
    chunks.set(key, gzipSync(read(key)).length);
  }
  const routes = new Map();
  const app = path.join(dir, "server/app");
  for (const file of readdirSync(app, { recursive: true })) {
    if (!file.endsWith("page_client-reference-manifest.js")) continue;
    const [name, files] = manifestEntries(read(path.join("server/app", file)));
    let size = 0;
    for (const key of new Set([...rootMainFiles, ...files])) {
      if (!chunks.has(key))
        throw new Error("Missing chunk " + key + " on " + name);
      size += chunks.get(key);
    }
    routes.set(name, size);
    pages.delete(name);
  }
  if (pages.size)
    throw new Error("Missing page manifests for " + [...pages].join(", "));
  return {
    chunks,
    routes,
    total: [...chunks.values()].reduce((a, b) => a + b, 0),
  };
}

export function failures({ chunks, routes, total }) {
  const violations = [];
  function check(label, value, max) {
    if (value > max)
      violations.push(
        label +
          " is " +
          (value / 1024).toFixed(1) +
          " KiB gzipped (ceiling " +
          max / 1024 +
          " KiB)",
      );
  }
  check("Total client JS", total, limits.total);
  for (const [name, size] of routes) check("Route " + name, size, limits.route);
  for (const [name, size] of chunks) check("Chunk " + name, size, limits.chunk);
  return violations;
}
