import { describe, expect, it } from "vitest";
import type { ActivityEntry } from "../../../types/controls/adminControls.types";
import { groupActivityByDay } from "../groupActivityByDay";

const entry = (id: string, createdAt: string) =>
  ({ id, createdAt }) as ActivityEntry;

describe("groupActivityByDay", () => {
  it("keeps the order and starts a group for each new day", () => {
    const days = groupActivityByDay([
      entry("a", "2026-12-08T10:00:00"),
      entry("b", "2026-12-08T09:00:00"),
      entry("c", "2026-12-07T09:00:00"),
    ]);
    expect(days.map((d) => d.entries.map((e) => e.id))).toEqual([
      ["a", "b"],
      ["c"],
    ]);
  });
});
