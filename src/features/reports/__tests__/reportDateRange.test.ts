import { expect, it } from "vitest";
import { reportFilterSummary } from "../utils/filters/reportFilterSummary";
import { defaultRange } from "../hooks/table/useReportHubHelpers";

it("defaults reports to the same 30 inclusive India calendar days as analytics", () => {
  expect(defaultRange(new Date("2026-12-03T21:00:00Z"))).toEqual({
    from: "2026-11-05",
    to: "2026-12-04",
  });
});

it("counts optional filters independently of the date range", () => {
  const range = defaultRange(new Date("2026-12-04T00:00:00Z"));
  const filters = {
    ...range,
    vendorId: "",
    categoryId: "",
    status: "",
  };
  expect(reportFilterSummary(filters).activeCount).toBe(0);
  expect(
    reportFilterSummary({ ...filters, from: "2026-11-15" }).activeCount,
  ).toBe(0);
  expect(
    reportFilterSummary({ ...filters, from: "2026-11-15", status: "PAID" })
      .activeCount,
  ).toBe(1);
  expect(
    reportFilterSummary({ ...filters, from: "", to: "" }).activeCount,
  ).toBe(0);
});
