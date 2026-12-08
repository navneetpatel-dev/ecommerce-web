import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useExpandableList } from "../useExpandableList.hook";

const items = Array.from({ length: 12 }, (_, index) => index);

describe("useExpandableList", () => {
  it("shows the first few until asked for all, then folds again", () => {
    const { result } = renderHook(() => useExpandableList(items, 8));
    expect(result.current.shown).toHaveLength(8);
    act(() => result.current.toggle());
    expect(result.current.shown).toHaveLength(12);
    act(() => result.current.toggle());
    expect(result.current.shown).toHaveLength(8);
  });

  it("shows everything without a limit, or when it all fits", () => {
    expect(
      renderHook(() => useExpandableList(items)).result.current.collapsible,
    ).toBe(false);
    expect(
      renderHook(() => useExpandableList(items, 20)).result.current.shown,
    ).toHaveLength(12);
  });
});
