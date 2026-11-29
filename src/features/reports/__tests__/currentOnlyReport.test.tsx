import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { ReportFilterBar } from "../components/filters/ReportFilterBar.component";
import { reportFilterSummary } from "../utils/filters/reportFilterSummary";

const item = (currentOnly: boolean) => ({
  type: "vendor-inventory",
  labelKey: "reportVendorInventory",
  audience: "vendor_owner",
  financial: false,
  vendorScoped: true,
  currentOnly,
  columns: [],
});

const bar = (currentOnly: boolean) => {
  const noop = vi.fn();
  render(
    <ReportFilterBar
      catalog={[item(currentOnly)]}
      reportType="vendor-inventory"
      onReportTypeChange={noop}
      labelForKey={String}
      from="2026-11-01"
      to="2026-11-02"
      onFromChange={noop}
      onToChange={noop}
      vendorId=""
      onVendorIdChange={noop}
      showVendorFilter={false}
      categoryId=""
      onCategoryIdChange={noop}
      status=""
      onStatusChange={noop}
      onClear={noop}
      open
      onOpenChange={noop}
      onLoad={noop}
      onExportExcel={noop}
      onExportCsv={noop}
      onExportPdf={noop}
      loading={false}
      controlsDisabled={false}
    />,
  );
};

vi.mock("../components/filters/ReportCategorySelect.component", () => ({
  ReportCategorySelect: () => null,
}));

describe("a report that shows the present", () => {
  it("offers no date range, and says why", () => {
    bar(true);
    expect(screen.queryByText(LABELS.reportDateFrom)).toBeNull();
    expect(screen.getByText(LABELS.reportCurrentOnly)).toBeInTheDocument();
  });

  it("leaves the dates on every other report", () => {
    bar(false);
    expect(screen.getByText(LABELS.reportDateFrom)).toBeInTheDocument();
    expect(screen.queryByText(LABELS.reportCurrentOnly)).toBeNull();
  });

  it("does not count or name dates that do nothing", () => {
    const summary = reportFilterSummary({
      selectedItem: item(true),
      labelForKey: String,
      from: "2026-11-01",
      to: "2026-11-02",
      vendorId: "",
      categoryId: "",
      status: "",
    });
    expect(summary.activeCount).toBe(0);
    expect(summary.summaryText).not.toContain("2026");
  });
});
