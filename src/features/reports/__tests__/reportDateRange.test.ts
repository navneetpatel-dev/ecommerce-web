import { expect, it } from "vitest";
import { defaultRange } from "../hooks/table/useReportHubHelpers";

it("defaults reports to the same 30 inclusive India calendar days as analytics", () => {
  expect(defaultRange(new Date("2026-12-03T21:00:00Z"))).toEqual({
    from: "2026-11-05",
    to: "2026-12-04",
  });
});
