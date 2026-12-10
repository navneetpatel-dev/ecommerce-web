import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DataTable } from "../DataTable.component";
import { InlineTableCardActions } from "../InlineTableCardActions.component";
import type { DataTableColumn } from "@/shared/types/data-table/types";

type Row = { id: string; name: string };

const columns: DataTableColumn<Row>[] = [
  { id: "name", header: "Name", accessor: "name" },
];
const rows: Row[] = [{ id: "1", name: "Phones" }];

describe("DataTable row menu", () => {
  it("expands the opted-in card menu before its fields and keeps the desktop popover", async () => {
    const user = userEvent.setup();
    render(
      <InlineTableCardActions>
        <DataTable
          title="Categories"
          columns={[
            ...columns,
            { id: "id", header: "Reference", accessor: "id" },
          ]}
          rows={rows}
          showViewButton
        />
      </InlineTableCardActions>,
    );

    const card = within(screen.getByRole("listitem"));
    const trigger = card.getByRole("button", { name: "More actions" });
    await user.click(trigger);
    const menu = card.getByRole("group", { name: "More actions" });
    const fieldLabel = card.getByText("Reference");
    expect(
      menu.compareDocumentPosition(fieldLabel) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    await user.tab();
    expect(card.getByRole("button", { name: "View" })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(menu).not.toBeVisible();
    expect(trigger).toHaveFocus();

    const desktop = within(screen.getByRole("table", { name: "Categories" }));
    await user.click(desktop.getByRole("button", { name: "More actions" }));
    expect(screen.getByRole("dialog", { name: "More actions" })).toBeVisible();
  });

  it("offers the built-in View tile in both layouts", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        title="Categories"
        columns={columns}
        rows={rows}
        showViewButton
        rowDetails
      />,
    );
    const triggers = screen.getAllByRole("button", { name: "More actions" });
    expect(triggers).toHaveLength(2);

    for (const trigger of triggers) {
      await user.click(trigger);
      const menu = screen.getByRole("dialog", { name: "More actions" });
      expect(
        within(menu).getByRole("button", { name: "View" }),
      ).toHaveAttribute("data-row-action", "view");
      await user.keyboard("{Escape}");
    }
  });
});
