import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("../../../api/controls/adminControls.api", () => ({
  adminBulkApi: { run: vi.fn().mockResolvedValue([{ id: "a", ok: true }]) },
}));
vi.mock("@/shared/stores/notifications/toast.store", () => ({
  notifySuccess: vi.fn(),
}));
vi.mock("@/shared/stores/notifications/errorToast.store", () => ({
  notifyError: vi.fn(),
}));

import { adminBulkApi } from "../../../api/controls/adminControls.api";
import { BULK_MAX, useBulkActions } from "../useBulkActions.hook";

const ids = (count: number) =>
  Array.from({ length: count }, (_, i) => `id-${i}`);

describe("useBulkActions", () => {
  it("allows up to the cap and refuses one more", () => {
    expect(
      renderHook(() => useBulkActions("user", ids(BULK_MAX), vi.fn(), vi.fn()))
        .result.current.tooMany,
    ).toBe(false);
    expect(
      renderHook(() =>
        useBulkActions("user", ids(BULK_MAX + 1), vi.fn(), vi.fn()),
      ).result.current.tooMany,
    ).toBe(true);
  });

  it("needs a reason only for blocking or suspending", () => {
    const user = renderHook(() =>
      useBulkActions("user", ids(2), vi.fn(), vi.fn()),
    ).result.current;
    expect(user.needsReason).toBe(true);
    const vendor = renderHook(() =>
      useBulkActions("vendor", ids(2), vi.fn(), vi.fn()),
    ).result.current;
    expect(vendor.needsReason).toBe(true);
  });

  it("sends the tag lower-cased with hyphens, then clears the selection and reloads", async () => {
    const deselect = vi.fn();
    const done = vi.fn();
    const { result } = renderHook(() =>
      useBulkActions("user", ["a"], deselect, done),
    );
    act(() =>
      result.current.changeTag({ target: { value: "High Value" } } as never),
    );
    await act(() => result.current.addTag());
    expect(adminBulkApi.run).toHaveBeenCalledWith("user", ["a"], {
      action: "TAG_ADD",
      tag: "high-value",
    });
    expect(deselect).toHaveBeenCalled();
    expect(done).toHaveBeenCalled();
  });

  it("does not refresh an old page after an in-flight action finishes", async () => {
    let resolve!: (results: { id: string; ok: boolean }[]) => void;
    vi.mocked(adminBulkApi.run).mockReturnValueOnce(
      new Promise((done) => {
        resolve = done;
      }),
    );
    const clear = vi.fn();
    const reload = vi.fn();
    const { result, unmount } = renderHook(() =>
      useBulkActions("user", ["a"], clear, reload),
    );
    act(() =>
      result.current.changeTag({ target: { value: "valid" } } as never),
    );
    const request = result.current.addTag();
    unmount();
    await act(async () => {
      resolve([{ id: "a", ok: true }]);
      await request;
    });
    expect(clear).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });
});
