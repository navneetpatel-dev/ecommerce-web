import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import {
  adminList,
  first,
  other,
  page,
  second,
} from "./adminBulkActions.fixtures";

for (const kind of ["user", "vendor"] as const) {
  it(
    kind +
      " keeps mobile selections by ID and limits Select all to the current page",
    async () => {
      const actor = userEvent.setup();
      const load = vi.fn(({ page: current }: { page: number }) =>
        Promise.resolve(
          current === 1 ? page([first, second]) : page([other], 2),
        ),
      );
      render(adminList(kind, load));
      const firstBox = await screen.findByRole("checkbox", {
        name: "Select item first",
      });
      const secondBox = screen.getByRole("checkbox", {
        name: "Select item second",
      });
      const selectPage = screen.getByRole("checkbox", {
        name: "Select all on this page",
      });

      await actor.click(firstBox);
      expect(selectPage).toBePartiallyChecked();
      const sort = screen.getByRole("combobox", { name: "Sort by" });
      await actor.click(sort);
      const column = kind === "user" ? "Name" : "Business name";
      await actor.click(
        await screen.findByRole("option", { name: column + " · Descending" }),
      );
      expect(
        screen.getAllByRole("checkbox", { name: /^Select item / })[0],
      ).toBe(secondBox);
      expect(firstBox).toBeChecked();
      expect(secondBox).not.toBeChecked();
      expect(selectPage).toBePartiallyChecked();

      await actor.click(selectPage);
      expect(firstBox).toBeChecked();
      expect(secondBox).toBeChecked();
      expect(selectPage).toBeChecked();
      await actor.click(selectPage);
      expect(firstBox).not.toBeChecked();
      expect(secondBox).not.toBeChecked();
      await actor.click(selectPage);

      await actor.click(screen.getByRole("button", { name: "Next page" }));
      const otherBox = await screen.findByRole("checkbox", {
        name: "Select item other",
      });
      expect(otherBox).not.toBeChecked();
      expect(screen.queryByRole("region", { name: "Bulk actions" })).toBeNull();
      await actor.click(
        screen.getByRole("checkbox", { name: "Select all on this page" }),
      );
      expect(otherBox).toBeChecked();
      expect(
        screen.queryByRole("checkbox", { name: "Select item first" }),
      ).toBeNull();
      await actor.click(screen.getByRole("button", { name: "Previous page" }));
      expect(
        await screen.findByRole("checkbox", { name: "Select item first" }),
      ).not.toBeChecked();
    },
  );
}
