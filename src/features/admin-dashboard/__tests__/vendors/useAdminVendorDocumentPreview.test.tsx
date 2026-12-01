import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { vendorsApi } from "@/features/vendors";
import { useAdminVendorDocumentPreview } from "../../pages/vendors/AdminCreateVendorPage/useAdminVendorDocumentPreview.hook";
import type { VendorEntityType } from "@/shared/constants/statuses";
vi.mock(
  "@/features/vendors/api/directory/vendors.api",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("@/features/vendors/api/directory/vendors.api")
    >()),
    vendorsApi: { previewRequiredDocuments: vi.fn() },
  }),
);
const preview = vi.mocked(vendorsApi.previewRequiredDocuments);
const docs = { requiredDocumentTypes: ["PAN" as const] };
function setup(
  ids: string[] = [],
  entityType: VendorEntityType = "SOLE_PROPRIETORSHIP",
) {
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity, retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(
    ({ ids, entityType }) => useAdminVendorDocumentPreview(entityType, ids),
    { wrapper, initialProps: { ids, entityType } },
  );
}
async function advance(ms = 301) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
  // The debounce render enables the query; flush its asynchronous notification separately.
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1);
  });
}
beforeEach(() => {
  vi.useFakeTimers();
  preview.mockReset().mockResolvedValue(docs);
});
afterEach(() => {
  vi.useRealTimers();
});
describe("admin vendor document requirements", () => {
  it("skips empty selections and combines rapid checkbox changes into one request", async () => {
    const hook = setup();
    await advance();
    expect(preview).not.toHaveBeenCalled();
    hook.rerender({ ids: ["a"], entityType: "SOLE_PROPRIETORSHIP" });
    await advance(100);
    hook.rerender({ ids: ["a", "b"], entityType: "SOLE_PROPRIETORSHIP" });
    await advance(100);
    hook.rerender({ ids: ["c", "b", "a"], entityType: "SOLE_PROPRIETORSHIP" });
    expect(hook.result.current.documentPreviewLoading).toBe(true);
    await advance();
    expect(preview).toHaveBeenCalledExactlyOnceWith("SOLE_PROPRIETORSHIP", [
      "a",
      "b",
      "c",
    ]);
    expect(hook.result.current.requiredDocs).toEqual(["PAN"]);
  });
  it("reuses the same category set regardless of order, array identity, or reselection", async () => {
    const hook = setup(["a", "b"]);
    await advance();
    hook.rerender({ ids: ["b", "a", "a"], entityType: "SOLE_PROPRIETORSHIP" });
    await advance();
    expect(preview).toHaveBeenCalledTimes(1);
    hook.rerender({ ids: ["b"], entityType: "SOLE_PROPRIETORSHIP" });
    await advance();
    expect(preview).toHaveBeenCalledTimes(2);
    hook.rerender({ ids: ["a", "b"], entityType: "SOLE_PROPRIETORSHIP" });
    await advance();
    expect(preview).toHaveBeenCalledTimes(2);
    expect(hook.result.current.requiredDocs).toEqual(["PAN"]);
  });
  it("refreshes when the entity type changes", async () => {
    const hook = setup(["a"]);
    await advance();
    hook.rerender({ ids: ["a"], entityType: "PARTNERSHIP" });
    await advance();
    expect(preview).toHaveBeenLastCalledWith("PARTNERSHIP", ["a"]);
    expect(preview).toHaveBeenCalledTimes(2);
  });
  it("never lets an older response replace requirements for the latest selection", async () => {
    let finishOld!: (value: typeof docs) => void;
    preview.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finishOld = resolve;
        }),
    );
    preview.mockResolvedValueOnce({ requiredDocumentTypes: ["GST_CERT"] });
    const hook = setup(["old"]);
    hook.rerender({ ids: ["latest"], entityType: "SOLE_PROPRIETORSHIP" });
    await advance();
    expect(hook.result.current.requiredDocs).toEqual(["GST_CERT"]);
    await act(async () => {
      finishOld(docs);
      await vi.advanceTimersByTimeAsync(1);
    });
    expect(hook.result.current.requiredDocs).toEqual(["GST_CERT"]);
  });
  it("hides requirements immediately when the selection is cleared", async () => {
    const hook = setup(["a"]);
    await advance();
    hook.rerender({ ids: [], entityType: "SOLE_PROPRIETORSHIP" });
    expect(hook.result.current.requiredDocs).toEqual([]);
    expect(hook.result.current.documentPreviewLoading).toBe(false);
    await advance();
    expect(preview).toHaveBeenCalledTimes(1);
  });
  it("exposes errors with a retry instead of silently showing no required documents", async () => {
    preview.mockRejectedValueOnce(new Error("Request failed"));
    const hook = setup(["a"]);
    await advance();
    expect(hook.result.current.documentPreviewError).toBeTruthy();
    expect(preview).toHaveBeenCalledTimes(1);
    await act(async () => {
      hook.result.current.retryDocumentPreview();
      await vi.advanceTimersByTimeAsync(1);
    });
    expect(hook.result.current.requiredDocs).toEqual(["PAN"]);
    expect(hook.result.current.documentPreviewError).toBeNull();
  });
});
