import { fireEvent, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useThemeShortcut } from "../useThemeShortcut.hook";

describe("theme shortcut", () => {
  it("switches on Control+T only", () => {
    const toggle = vi.fn();
    renderHook(() => useThemeShortcut(toggle));

    fireEvent.keyDown(window, { code: "KeyT", ctrlKey: true });
    fireEvent.keyDown(window, { code: "KeyT" });
    fireEvent.keyDown(window, { code: "KeyT", metaKey: true });

    expect(toggle).toHaveBeenCalledTimes(1);
  });
});
