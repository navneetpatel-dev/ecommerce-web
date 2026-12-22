import { afterEach, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { vendorsApi } from "../vendors.api";

afterEach(() => {
  vi.restoreAllMocks();
});
const ids = Array.from({ length: 60 }, () => crypto.randomUUID());

it("keeps every selected category while staying within both preview limits", async () => {
  const get = vi
    .spyOn(apiClient, "get")
    .mockResolvedValueOnce({ requiredDocumentTypes: ["PAN"] })
    .mockResolvedValueOnce({ requiredDocumentTypes: ["FSSAI_LICENSE", "PAN"] });
  const result = await vendorsApi.previewRequiredDocuments("LLP", [
    ...ids,
    ids[0],
  ]);
  const batches = get.mock.calls.map(([path]) =>
    new URL(path, "http://localhost").searchParams.get("categoryIds")!,
  );
  expect(batches.map((b) => b.split(",").length)).toEqual([50, 10]);
  expect(batches.every((b) => b.length <= 2000)).toBe(true);
  expect(batches.join(",")).toBe(ids.join(","));
  expect(result.requiredDocumentTypes).toEqual(["FSSAI_LICENSE", "PAN"]);
});
it("propagates a later failure instead of returning a partial preview", async () => {
  vi.spyOn(apiClient, "get")
    .mockResolvedValueOnce({ requiredDocumentTypes: ["PAN"] })
    .mockRejectedValueOnce(new Error("interrupted"));
  await expect(vendorsApi.previewRequiredDocuments("LLP", ids)).rejects.toThrow(
    "interrupted",
  );
});
it("still requests the base requirements for an empty list", async () => {
  const get = vi
    .spyOn(apiClient, "get")
    .mockResolvedValue({ requiredDocumentTypes: ["PAN"] });
  expect(await vendorsApi.previewRequiredDocuments("LLP", [])).toEqual({
    requiredDocumentTypes: ["PAN"],
  });
  expect(get).toHaveBeenCalledTimes(1);
  expect(get.mock.calls[0][0]).not.toContain("categoryIds");
});
