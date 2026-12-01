import type { ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ApiError } from "@/shared/types/apiError.types";
import { useAdminCreationOperation } from "../../hooks/shared/useAdminCreationOperation.hook";
import { getCreationReceipt } from "../../api/creation/creationOperations.api";
vi.mock("../../api/creation/creationOperations.api", () => ({
  getCreationReceipt: vi.fn(),
}));
const receipt = {
  operationId: "10000000-0000-4000-8000-000000000001",
  resourceId: "20000000-0000-4000-8000-000000000001",
  outcome: "CREATED" as const,
  kind: "USER" as const,
};
const payload = {
  name: "Fixture",
  password: "NeverStoreThisSecret123!",
  bankDetails: { accountNumber: "123456789" },
};
function mount(
  send: (body: typeof payload, key?: string) => Promise<{ id: string }>,
) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => useAdminCreationOperation("USER", send), { wrapper });
}
beforeEach(() => {
  sessionStorage.clear();
  vi.mocked(getCreationReceipt)
    .mockReset()
    .mockResolvedValue({ receipt: null });
});
describe("creation operation recovery", () => {
  it("sends an opaque operation key and stores no sensitive form data", async () => {
    const send = vi.fn(async () => ({ id: receipt.resourceId }));
    const hook = mount(send);
    await act(async () => {
      await hook.result.current.submit(payload);
    });
    expect(send).toHaveBeenCalledWith(
      payload,
      expect.stringMatching(/^[a-f0-9-]{36}$/),
    );
    expect(sessionStorage.length).toBe(0);
  });
  it("retains only the key for an uncertain failure and retries with the same key", async () => {
    const send = vi
      .fn()
      .mockRejectedValueOnce(new Error("Lost connection"))
      .mockResolvedValueOnce({ id: receipt.resourceId });
    const hook = mount(send);
    await act(async () => {
      await expect(hook.result.current.submit(payload)).rejects.toThrow(
        "Lost connection",
      );
    });
    const saved = Object.values(sessionStorage);
    expect(saved).toHaveLength(1);
    expect(JSON.stringify(saved)).not.toContain(payload.password);
    expect(JSON.stringify(saved)).not.toContain("123456789");
    const key = send.mock.calls[0]![1];
    await act(async () => {
      await hook.result.current.submit(payload);
    });
    expect(send.mock.calls[1]![1]).toBe(key);
    expect(sessionStorage.length).toBe(0);
  });
  it("reconciles a committed request after losing its response without creating again", async () => {
    vi.mocked(getCreationReceipt).mockResolvedValue({ receipt });
    const send = vi.fn().mockRejectedValue(new Error("Lost response"));
    const hook = mount(send);
    let value;
    await act(async () => {
      value = await hook.result.current.submit(payload);
    });
    expect(value).toEqual({ value: null, receipt });
    expect(send).toHaveBeenCalledOnce();
    expect(sessionStorage.length).toBe(0);
  });
  it("known validation rollback clears the operation so corrected details can start cleanly", async () => {
    const send = vi
      .fn()
      .mockRejectedValueOnce(new ApiError("VALIDATION_ERROR", "Invalid"))
      .mockResolvedValue({ id: receipt.resourceId });
    const hook = mount(send);
    await act(async () => {
      await expect(hook.result.current.submit(payload)).rejects.toBeInstanceOf(
        ApiError,
      );
    });
    expect(sessionStorage.length).toBe(0);
    await act(async () => {
      await hook.result.current.submit({ ...payload, name: "Corrected" });
    });
    expect(send.mock.calls[1]![1]).not.toBe(send.mock.calls[0]![1]);
  });
  it("a remounted modal recovers the earlier operation before sending edited input", async () => {
    const failed = vi.fn().mockRejectedValue(new Error("Unknown outcome"));
    const first = mount(failed);
    await act(async () => {
      await expect(first.result.current.submit(payload)).rejects.toThrow();
    });
    first.unmount();
    vi.mocked(getCreationReceipt).mockResolvedValue({ receipt });
    const send = vi.fn();
    const next = mount(send);
    await waitFor(() =>
      expect(next.result.current.recovery?.receipt).toEqual(receipt),
    );
    let value;
    await act(async () => {
      value = await next.result.current.submit({ ...payload, name: "Edited" });
    });
    expect(value).toEqual({ value: null, receipt });
    expect(send).not.toHaveBeenCalled();
  });
});
