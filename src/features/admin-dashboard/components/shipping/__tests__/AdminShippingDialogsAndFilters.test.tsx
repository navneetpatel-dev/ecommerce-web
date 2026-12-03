import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { AdminSectionTabs } from "../../shared/AdminSectionTabs.component";
import { AdminShippingZoneDialog } from "../AdminShippingZoneDialog.component";
import { AdminShippingRateDialog } from "../AdminShippingRateDialog.component";
import {
  ShippingListFilters,
  ShippingSearch,
} from "../ShippingListFilters.component";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { SHIPPING_METHOD } from "@/shared/constants/statuses";

function renderWithClient(ui: ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}

describe("Shipping Module Modals and Filters", () => {
  describe("AdminShippingZoneDialog", () => {
    it("renders modal dialog when open is true", () => {
      renderWithClient(
        <AdminShippingZoneDialog
          open={true}
          onOpenChange={vi.fn()}
          name="North Zone"
          states="Delhi, Punjab"
          pincodePrefixes="110, 140"
          onNameChange={vi.fn()}
          onStatesChange={vi.fn()}
          onPincodePrefixesChange={vi.fn()}
          onSubmit={vi.fn()}
        />,
      );

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByDisplayValue("North Zone")).toBeInTheDocument();
      expect(screen.getByDisplayValue("Delhi, Punjab")).toBeInTheDocument();
    });

    it("does not render dialog content when open is false", () => {
      renderWithClient(
        <AdminShippingZoneDialog
          open={false}
          onOpenChange={vi.fn()}
          name=""
          states=""
          pincodePrefixes=""
          onNameChange={vi.fn()}
          onStatesChange={vi.fn()}
          onPincodePrefixesChange={vi.fn()}
          onSubmit={vi.fn()}
        />,
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("AdminShippingRateDialog", () => {
    const mockZones = [{ id: "zone-1", name: "Metro Cities" }];

    it("renders modal dialog when open is true", () => {
      renderWithClient(
        <AdminShippingRateDialog
          open={true}
          onOpenChange={vi.fn()}
          zoneId="zone-1"
          method={SHIPPING_METHOD.STANDARD}
          minWeightGrams="0"
          maxWeightGrams="5000"
          price="99"
          estimatedDays="3"
          freeShippingThreshold="499"
          vendorId=""
          zones={mockZones}
          onZoneIdChange={vi.fn()}
          onMethodChange={vi.fn()}
          onMinWeightGramsChange={vi.fn()}
          onMaxWeightGramsChange={vi.fn()}
          onPriceChange={vi.fn()}
          onEstimatedDaysChange={vi.fn()}
          onFreeShippingThresholdChange={vi.fn()}
          onVendorIdChange={vi.fn()}
          onSubmit={vi.fn()}
        />,
      );

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByDisplayValue("5000")).toBeInTheDocument();
      expect(screen.getByDisplayValue("99")).toBeInTheDocument();
    });
  });

  it("puts search and filter fields in the shared toolbar and controls", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    function Toolbar({
      tab,
    }: {
      tab: "zones" | "rates" | "redelivery" | "rto";
    }) {
      const onClear = vi.fn();
      const responsive = useResponsiveTableFilters({
        onSearchChange: onChange,
        onClear,
      });
      const list = {
        filters: { search: "Example" },
        activeCount: 0,
        onClear,
        onFilterChange: onChange,
        responsive,
      };
      return (
        <>
          <ShippingSearch tab={tab} list={list} />
          <ShippingListFilters tab={tab} list={list} />
        </>
      );
    }
    const rendered = renderWithClient(<Toolbar tab="zones" />);
    expect(
      screen.getByPlaceholderText("Search zone, state or PIN..."),
    ).toHaveValue("Example");
    await user.click(screen.getByRole("button", { name: /clear search/i }));
    expect(onChange).toHaveBeenCalledWith("");
    await user.click(screen.getByRole("button", { name: /^filters/i }));
    expect(screen.getByLabelText("Pincode or prefix")).toBeInTheDocument();
    rendered.rerender(
      <QueryClientProvider client={new QueryClient()}>
        <Toolbar tab="rto" />
      </QueryClientProvider>,
    );
    expect(
      screen.getByPlaceholderText(
        "Search tracking, order, vendor or reason...",
      ),
    ).toBeInTheDocument();
    const attempts = screen.getByLabelText("Minimum failed attempts");
    const grid = attempts.closest(".grid");
    expect(grid).toContainElement(screen.getByLabelText("Sort by"));
    expect(grid).toContainElement(
      screen.getByLabelText("Failed attempt (IST) from"),
    );
    expect(grid).toContainElement(
      screen.getByLabelText("Failed attempt (IST) to"),
    );
  });

  it("supports keyboard navigation between Shipping tabs", async () => {
    function ShippingTabs() {
      const [tab, setTab] = useState("zones");
      return (
        <AdminSectionTabs
          title="Shipping"
          defaultValue="zones"
          value={tab}
          onValueChange={setTab}
          compactTabs
          wrapCompactTabs
          tabs={[
            { value: "zones", label: "Zones & Coverage", content: "Zone list" },
            { value: "rates", label: "Rates & Rules", content: "Rate list" },
            {
              value: "redelivery",
              label: "Redelivery requests",
              content: "Redelivery list",
            },
            { value: "rto", label: "RTO Operations", content: "RTO list" },
          ]}
        />
      );
    }

    const user = userEvent.setup();
    renderWithClient(<ShippingTabs />);
    await user.tab();
    expect(screen.getByRole("tab", { name: "Zones & Coverage" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Rates & Rules" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Rate list")).toBeVisible();
  });
});
