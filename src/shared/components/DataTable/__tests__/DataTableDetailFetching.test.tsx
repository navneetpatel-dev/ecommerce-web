import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DataTable } from "../DataTable.component";
import type { DataTableColumn } from "@/shared/types/data-table/types";

type Item = { id: string; name: string; status: string; summary?: string };

const columns: DataTableColumn<Item>[] = [
  { id: "name", header: "Name", accessor: "name" },
  { id: "status", header: "Status", accessor: "status" },
  { id: "summary", header: "Summary", accessor: "summary" },
];

const rows: Item[] = [
  {
    id: "row-1",
    name: "Alpha",
    status: "ACTIVE",
    summary: "Summary from table",
  },
  { id: "row-2", name: "Beta", status: "PENDING" },
];

describe("DataTable on-demand detail fetching", () => {
  it("fetches and displays full details on row click", async () => {
    const user = userEvent.setup();
    const fetchRowDetail = vi.fn().mockImplementation(async (item: Item) => ({
      id: item.id,
      name: item.name,
      description: `Full detailed description for ${item.name}`,
      extraField: "Approved detail",
      internalPrivateValue: "Unapproved value",
    }));

    render(
      <DataTable
        title="Items"
        columns={columns}
        rows={rows}
        rowDetails
        fetchRowDetail={fetchRowDetail}
        detailFields={["extraField", "details"]}
      />,
    );

    const firstRowCell = screen.getAllByText("Alpha")[0];
    await user.click(firstRowCell);

    expect(fetchRowDetail).toHaveBeenCalledWith(rows[0]);

    await waitFor(() => {
      expect(screen.getByText("Approved detail")).toBeInTheDocument();
    });
    expect(screen.queryByText("Unapproved value")).not.toBeInTheDocument();
    expect(
      within(screen.getByRole("dialog")).getByText("Summary from table"),
    ).toBeInTheDocument();
  });

  it("reuses cached details when the same row is reopened", async () => {
    const user = userEvent.setup();
    const fetchRowDetail = vi.fn().mockImplementation(async (item: Item) => ({
      id: item.id,
      name: item.name,
      details: "CachedValue",
    }));

    render(
      <DataTable
        title="Items"
        columns={columns}
        rows={rows}
        rowDetails
        fetchRowDetail={fetchRowDetail}
        detailFields={["extraField", "details"]}
      />,
    );

    await user.click(screen.getAllByText("Alpha")[0]);
    await waitFor(() => {
      expect(screen.getByText("CachedValue")).toBeInTheDocument();
    });
    expect(fetchRowDetail).toHaveBeenCalledTimes(1);

    // Close dialog
    const closeBtn = screen.getByRole("button", { name: /close/i });
    await user.click(closeBtn);

    // Reopen row
    await user.click(screen.getAllByText("Alpha")[0]);
    await waitFor(() => {
      expect(screen.getByText("CachedValue")).toBeInTheDocument();
    });
    // Should still be called only once
    expect(fetchRowDetail).toHaveBeenCalledTimes(1);
  });

  it("ignores a response from a record that was closed before loading finished", async () => {
    const user = userEvent.setup();
    let finishAlpha: (value: Record<string, unknown>) => void = () => {};
    const alpha = new Promise<Record<string, unknown>>((resolve) => {
      finishAlpha = resolve;
    });
    const fetchRowDetail = vi
      .fn()
      .mockImplementation((item: Item) =>
        item.id === rows[0].id
          ? alpha
          : Promise.resolve({ name: "Beta", description: "Beta detail" }),
      );

    render(
      <DataTable
        title="Items"
        columns={columns}
        rows={rows}
        rowDetails
        fetchRowDetail={fetchRowDetail}
      />,
    );

    await user.click(screen.getByRole("cell", { name: "Alpha" }));
    await user.click(screen.getByRole("button", { name: "Close" }));
    await user.click(screen.getByRole("cell", { name: "Beta" }));
    expect(await screen.findByText("Beta detail")).toBeInTheDocument();

    await act(async () => {
      finishAlpha({ name: "Alpha", description: "Outdated detail" });
      await alpha;
    });
    expect(screen.queryByText("Outdated detail")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Beta" })).toBeInTheDocument();
  });
});
