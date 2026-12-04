import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { ReportFilterBar } from "../components/filters/ReportFilterBar.component";
import { reportFilterSummary } from "../utils/filters/reportFilterSummary";

const item = (currentOnly: boolean) => ({
  type: "vendor-inventory",
  labelKey: "reportVendorInventory",
  label: "Inventory / stock report",
  audience: "vendor_owner",
  financial: false,
  vendorScoped: true,
  currentOnly,
  columns: [],
});

const bar = (currentOnly: boolean, hasReport = true) => {
  const noop = vi.fn();
  render(
    <ReportFilterBar
      reportPicker={null}
      loadAction={null}
      hasReport={hasReport}
      currentOnly={currentOnly}
      drawer={{ isOpen: true, open: noop, close: noop, toggle: noop }}
      from="2026-11-01"
      to="2026-11-02"
      onFromChange={noop}
      onToChange={noop}
      vendorId=""
      onVendorIdChange={noop}
      showVendorFilter={false}
      category={null}
      onCategoryChange={noop}
      status=""
      onStatusChange={noop}
      filterHint=""
      controlsDisabled={false}
    />,
  );
};

vi.mock("../components/filters/ReportCategorySelect.component", () => ({
  ReportCategorySelect: () => null,
}));

it("shows disabled date and status filters before a report is selected", () => {
  bar(false, false);
  expect(screen.getByLabelText(LABELS.reportDateFrom)).toBeDisabled();
  expect(screen.getByLabelText(LABELS.reportDateTo)).toBeDisabled();
  expect(
    screen.getByRole("combobox", { name: LABELS.reportStatus }),
  ).toBeDisabled();
  expect(
    screen.getByText(LABELS.reportSelectToEnableFilters),
  ).toBeInTheDocument();
});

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
