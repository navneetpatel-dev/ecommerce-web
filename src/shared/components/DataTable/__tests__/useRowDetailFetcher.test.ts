import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useRowDetailFetcher } from "../hooks/useRowDetailFetcher.hook";

describe("detail response ownership", () => {
  it("ignores late results after switching rows or closing", async () => {
    let first!: (value: Record<string, unknown>) => void;
    let second!: (value: Record<string, unknown>) => void;
    const fetchRowDetail = vi
      .fn()
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            first = resolve;
          }),
      )
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            second = resolve;
          }),
      );
    const { result } = renderHook(() =>
      useRowDetailFetcher({ fetchRowDetail }),
    );
    act(() => result.current.openRow({ id: "first" }, 0));
    act(() => result.current.openRow({ id: "second" }, 1));
    await act(async () => {
      second({ name: "Second" });
    });
    await act(async () => {
      first({ name: "First" });
    });
    expect(result.current.detailRecord).toEqual({
      id: "second",
      name: "Second",
    });
    act(() => result.current.close());
    expect(result.current.detailRecord).toBeNull();
  });

  it("refetches updated row data instead of retaining an obsolete detail cache", async () => {
    const fetchRowDetail = vi
      .fn()
      .mockResolvedValueOnce({ name: "Old" })
      .mockResolvedValueOnce({ name: "Updated" });
    const { result } = renderHook(() =>
      useRowDetailFetcher({ fetchRowDetail }),
    );
    await act(async () =>
      result.current.openRow({ id: "same", name: "Old" }, 0),
    );
    act(() => result.current.close());
    await act(async () =>
      result.current.openRow({ id: "same", name: "Updated" }, 0),
    );
    expect(result.current.detailRecord).toEqual({
      id: "same",
      name: "Updated",
    });
    expect(fetchRowDetail).toHaveBeenCalledTimes(2);
  });
});
