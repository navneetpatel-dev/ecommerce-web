import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  adminList,
  first,
  openAction,
  other,
  page,
  run,
  second,
} from "./adminBulkActions.fixtures";

for (const kind of ["user", "vendor"] as const) {
  describe(kind + " bulk controls", () => {
    it("clears the selection when paging or filtering, including during a pending result", async () => {
      const actor = userEvent.setup();
      let settlePrevious!: (value: unknown) => void;
      const previousPage = new Promise((resolve) => {
        settlePrevious = resolve;
      });
      const load = vi.fn(({ page: current }: { page: number }) =>
        current === 1 ? Promise.resolve(page([first, second])) : previousPage,
      );
      const result = render(adminList(kind, load));
      await actor.click(await screen.findByLabelText("Select row first"));
      const dialog = await openAction(actor, "Add tag");
      await actor.click(dialog.getByRole("button", { name: "Cancel" }));
      await actor.click(screen.getByLabelText("Select all rows"));
      expect(screen.getByLabelText("Select row second")).toBeChecked();
      await actor.click(screen.getByRole("button", { name: "Next page" }));
      expect(screen.queryByRole("region", { name: "Bulk actions" })).toBeNull();

      result.rerender(adminList(kind, async () => page([other])));
      expect(
        await screen.findByLabelText("Select row other"),
      ).not.toBeChecked();
      await act(async () => {
        settlePrevious(page([first, second], 2));
      });
      expect(screen.queryByLabelText("Select row first")).toBeNull();
      await actor.click(screen.getByLabelText("Select row other"));
      result.rerender(adminList(kind, async () => page([other])));
      expect(
        await screen.findByLabelText("Select row other"),
      ).not.toBeChecked();
      await actor.click(screen.getByLabelText("Select row other"));
      await actor.click(
        screen.getByRole("button", { name: "Clear selection" }),
      );
      expect(screen.queryByRole("region", { name: "Bulk actions" })).toBeNull();
      expect(run).not.toHaveBeenCalled();
    });

    it("keeps the same message key on an unconfirmed response and on a retry of failed rows", async () => {
      const actor = userEvent.setup();
      run.mockRejectedValueOnce(new Error("Connection lost"));
      run.mockResolvedValueOnce([
        { id: first.id, ok: true },
        { id: second.id, ok: false, error: "Try again later" },
      ]);
      const load = vi.fn().mockResolvedValue(page([first, second]));
      render(adminList(kind, load));
      await actor.click(await screen.findByLabelText("Select all rows"));
      const dialog = await openAction(actor, "Message");
      await actor.type(
        dialog.getByRole("textbox", { name: "Subject" }),
        "Important",
      );
      await actor.type(
        dialog.getByRole("textbox", { name: "Message" }),
        "Please review your account",
      );
      const confirm = dialog.getByRole("button", { name: "Message" });
      await actor.click(confirm);
      await dialog.findByRole("alert");
      await actor.click(confirm);
      const result = within(
        await screen.findByRole("dialog", { name: "Bulk action result" }),
      );
      expect(
        result.getByText(kind === "user" ? second.name : second.businessName),
      ).toBeInTheDocument();
      expect(result.getByText("Try again later")).toBeInTheDocument();
      expect(
        result.getByText("1 done, 1 could not be changed."),
      ).toBeInTheDocument();
      await actor.click(
        result.getByRole("button", { name: "Retry failed records" }),
      );
      await waitFor(() =>
        expect(
          screen.queryByRole("region", { name: "Bulk actions" }),
        ).toBeNull(),
      );
      const initial = run.mock.calls[0]![2];
      expect(run.mock.calls.map(([, ids]) => ids)).toEqual([
        [first.id, second.id],
        [first.id, second.id],
        [second.id],
      ]);
      expect(
        run.mock.calls.every(
          ([, , change]) => JSON.stringify(change) === JSON.stringify(initial),
        ),
      ).toBe(true);
      expect(load).toHaveBeenCalledTimes(2);
    });
  });
}
