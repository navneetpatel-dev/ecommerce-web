import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ResponsiveSearchBar } from "../ResponsiveSearchBar.component";
import { ResponsiveFiltersPanel } from "../ResponsiveFiltersPanel.component";
import { useResponsiveTableFilters } from "../../../hooks/filters/useResponsiveTableFilters.hook";

const breakpoint = vi.hoisted(() => ({ desktop: true }));
vi.mock("../../../hooks/ui/useIsDesktopBreakpoint.hook", () => ({
  useIsDesktopBreakpoint: () => breakpoint.desktop,
}));

beforeEach(() => {
  breakpoint.desktop = true;
});

function ResponsiveFilterHarness({
  initialStatus = "",
  onClearSpy,
}: {
  initialStatus?: string;
  onClearSpy?: () => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(initialStatus);

  const handleClear = () => {
    setStatus("");
    onClearSpy?.();
  };

  const state = useResponsiveTableFilters({
    onSearchChange: setSearch,
    onClear: handleClear,
  });

  const activeFilterCount = status ? 1 : 0;

  return (
    <div>
      <ResponsiveSearchBar
        id="test-search"
        value={search}
        placeholder="Search vendors..."
        onChange={state.handleSearchInputChange}
        onClear={state.handleSearchClear}
        onOpenMobileFilters={state.handleOpenMobileSheet}
        activeFilterCount={activeFilterCount}
      />
      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={state.desktopOpen}
        mobileSheetOpen={state.mobileSheetOpen}
        onToggleDesktop={state.handleToggleDesktop}
        onCloseMobileSheet={state.handleCloseMobileSheet}
        onClear={handleClear}
      >
        <div data-testid="filter-controls">Status Select</div>
      </ResponsiveFiltersPanel>
    </div>
  );
}

describe("ResponsiveSearchBar & ResponsiveFiltersPanel", () => {
  it("renders search bar and collapsed desktop filter toggle", () => {
    render(<ResponsiveFilterHarness />);

    expect(
      screen.getByPlaceholderText("Search vendors..."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /^filters$/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /open filters/i }),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("filter-controls")).not.toBeInTheDocument();
  });

  it("expands desktop filter drawer when Filters button is clicked", async () => {
    const user = userEvent.setup();
    render(<ResponsiveFilterHarness />);

    await user.click(screen.getByRole("button", { name: /^filters$/i }));

    expect(screen.getByTestId("filter-controls")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /hide filters/i }),
    ).toBeInTheDocument();
  });

  it("opens bottom-to-top filter modal on mobile filter button click and closes on Done", async () => {
    breakpoint.desktop = false;
    const user = userEvent.setup();
    render(<ResponsiveFilterHarness initialStatus="APPROVED" />);

    await user.click(screen.getByRole("button", { name: /open filters/i }));

    expect(
      screen.getByRole("dialog", { name: /filters/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("filter-controls")).toBeInTheDocument();

    expect(document.body.style.overflow).toBe("hidden");

    await user.click(screen.getByRole("button", { name: /done/i }));

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /filters/i }),
      ).not.toBeInTheDocument();
      expect(document.body.style.overflow).toBe("");
    });
  });

  it("clears active filters from Clear all button inside bottom sheet", async () => {
    breakpoint.desktop = false;
    const onClearSpy = vi.fn();
    const user = userEvent.setup();
    render(
      <ResponsiveFilterHarness
        initialStatus="PENDING"
        onClearSpy={onClearSpy}
      />,
    );

    await user.click(screen.getByRole("button", { name: /open filters/i }));
    await user.click(screen.getByRole("button", { name: /clear all/i }));

    expect(onClearSpy).toHaveBeenCalledTimes(1);
  });

  it("mounts a single search field and filter panel when the viewport changes", () => {
    const handlers = {
      onToggleDesktop: vi.fn(),
      onCloseMobileSheet: vi.fn(),
      onClear: vi.fn(),
    };
    const renderPanel = () => (
      <ResponsiveFiltersPanel
        {...handlers}
        desktopOpen
        mobileSheetOpen
        searchBar={<input aria-label="Shared search" />}
      >
        <input aria-label="Shared filter" />
      </ResponsiveFiltersPanel>
    );
    const view = render(renderPanel());
    expect(
      screen.getAllByRole("textbox", { name: "Shared search" }),
    ).toHaveLength(1);
    expect(
      screen.getAllByRole("textbox", { name: "Shared filter" }),
    ).toHaveLength(1);

    breakpoint.desktop = false;
    view.rerender(renderPanel());
    expect(screen.getAllByLabelText("Shared search")).toHaveLength(1);
    expect(screen.getAllByLabelText("Shared filter")).toHaveLength(1);
    expect(screen.getByRole("dialog", { name: "Filters" })).toBeInTheDocument();
  });
});
