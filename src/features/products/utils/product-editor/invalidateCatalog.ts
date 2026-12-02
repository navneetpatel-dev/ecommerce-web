import type { QueryClient } from "@tanstack/react-query";
/** All product writes refresh the same shopper, team, inventory and summary caches. */
export function invalidateCatalog(client: QueryClient) {
  return client.invalidateQueries({
    predicate: (query) =>
      query.queryKey.some(
        (part) =>
          typeof part === "string" && /product|catalog|low-stock/.test(part),
      ) ||
      (query.queryKey[0] === "vendor" &&
        ["summary", "analytics"].includes(String(query.queryKey[1]))) ||
      (query.queryKey[0] === "admin" && query.queryKey[1] === "dashboard"),
  });
}
