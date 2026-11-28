import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useStoredValue } from "../useStoredValue.hook";
import { useSyncedDraft } from "../useSyncedDraft.hook";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("useStoredValue", () => {
  it("reads what is stored and keeps what is set for the next visit", () => {
    localStorage.setItem("k", "compact");
    const first = renderHook(() => useStoredValue("k"));
    expect(first.result.current[0]).toBe("compact");

    act(() => first.result.current[1]("comfortable"));
    expect(first.result.current[0]).toBe("comfortable");
    first.unmount();

    const second = renderHook(() => useStoredValue("k"));
    expect(second.result.current[0]).toBe("comfortable");
  });

  it("follows the key", () => {
    localStorage.setItem("a", "1");
    localStorage.setItem("b", "2");
    const hook = renderHook(({ id }) => useStoredValue(id), {
      initialProps: { id: "a" },
    });
    act(() => hook.result.current[1]("changed"));
    hook.rerender({ id: "b" });
    expect(hook.result.current[0]).toBe("2");
  });

  it("still applies a choice when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const hook = renderHook(() => useStoredValue("k"));
    expect(hook.result.current[0]).toBeNull();
    act(() => hook.result.current[1]("compact"));
    expect(hook.result.current[0]).toBe("compact");
  });

  it("works without a key", () => {
    const hook = renderHook(() => useStoredValue(null));
    act(() => hook.result.current[1]("compact"));
    expect(hook.result.current[0]).toBe("compact");
    expect(localStorage.length).toBe(0);
  });
});

describe("useSyncedDraft", () => {
  it("keeps typing until the outside value changes", () => {
    const hook = renderHook(({ value }) => useSyncedDraft(value), {
      initialProps: { value: "shoes" },
    });
    act(() => hook.result.current[1]("shoes red"));
    hook.rerender({ value: "shoes" });
    expect(hook.result.current[0]).toBe("shoes red");

    hook.rerender({ value: "" });
    expect(hook.result.current[0]).toBe("");
    hook.rerender({ value: "shoes" });
    expect(hook.result.current[0]).toBe("shoes");
  });
});
