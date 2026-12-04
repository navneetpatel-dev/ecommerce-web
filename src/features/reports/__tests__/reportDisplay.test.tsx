import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import type { ReportCatalogItem } from "../api/table/reportsEngine.api";
import { ReportTypeSelect } from "../components/filters/ReportTypeSelect.component";
import { reportFilterSummary } from "../utils/filters/reportFilterSummary";
import { formatReportCell } from "../utils/table/formatReportCell";

const item: ReportCatalogItem = {
  type: "vendor-summary",
  labelKey: "reportVendorSummary",
  label: "Vendor summary",
  audience: "admin_ops",
  financial: false,
  vendorScoped: false,
  columns: [],
};

beforeAll(() => {
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.releasePointerCapture = () => undefined;
  Element.prototype.scrollIntoView = () => undefined;
});

describe("a report's name is the one the server sends", () => {
  it("in the report picker", async () => {
    render(
      <ReportTypeSelect
        catalog={[item]}
        reportType=""
        onReportTypeChange={vi.fn()}
        disabled={false}
        disabledHint=""
      />,
    );
    await userEvent
      .setup()
      .click(screen.getByRole("combobox", { name: LABELS.reportSelect }));
    expect(
      screen.getByRole("option", { name: "Vendor summary" }),
    ).toBeInTheDocument();
  });

  it("in the folded filter summary", () => {
    const { summaryText } = reportFilterSummary({
      selectedItem: item,
      from: "",
      to: "",
      vendorId: "",
      categoryId: "",
      status: "",
    });
    expect(summaryText).toBe("Vendor summary");
  });
});

describe("a yes/no column", () => {
  it("says Yes or No, never true or false", () => {
    expect(formatReportCell(true, "boolean")).toBe(LABELS.yes);
    expect(formatReportCell(false, "boolean")).toBe(LABELS.no);
    expect(formatReportCell(null, "boolean")).toBe(LABELS.emptyCell);
  });
});

it("displays report timestamps in India time at the day boundary", () => {
  expect(formatReportCell("2026-11-03T18:30:00.000Z", "date")).toContain(
    "4 Nov 2026",
  );
  expect(formatReportCell("2026-11-03T18:29:59.999Z", "date")).toContain(
    "3 Nov 2026",
  );
});
