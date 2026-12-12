import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import {
  adminList,
  first,
  openAction,
  page,
  run,
  second,
} from "./adminBulkActions.fixtures";

for (const kind of ["user", "vendor"] as const) {
  it.each([false, true])(
    kind + " runs all actions with multiple selection = %s",
    async (multiple) => {
      const actor = userEvent.setup();
      const load = vi.fn().mockResolvedValue(page([first, second]));
      render(adminList(kind, load));
      const selected = multiple ? [first.id, second.id] : [first.id];
      const select = () =>
        screen.findByLabelText(
          multiple ? "Select all rows" : "Select row first",
        );
      const action = async (
        name: string,
        setup: (dialog: ReturnType<typeof within>) => Promise<void>,
      ) => {
        await actor.click(await select());
        const dialog = await openAction(actor, name);
        expect(
          dialog.getByText(`This will change ${selected.length} account(s).`),
        ).toBeInTheDocument();
        await setup(dialog);
        await actor.click(dialog.getByRole("button", { name }));
        await waitFor(() =>
          expect(
            screen.queryByRole("region", { name: "Bulk actions" }),
          ).toBeNull(),
        );
      };
      for (const [name, type] of [
        ["Add tag", "TAG_ADD"],
        ["Remove tag", "TAG_REMOVE"],
      ]) {
        await action(name!, async (dialog) => {
          const field = dialog.getByRole("textbox", { name: "Tag" });
          await actor.type(field, "bad!");
          expect(dialog.getByRole("button", { name })).toBeDisabled();
          await actor.clear(field);
          await actor.type(field, "High Value");
        });
        expect(run).toHaveBeenLastCalledWith(kind, selected, {
          action: type,
          tag: "high-value",
        });
      }
      await action("Message", async (dialog) => {
        expect(dialog.getByRole("button", { name: "Message" })).toBeDisabled();
        await actor.type(
          dialog.getByRole("textbox", { name: "Subject" }),
          "Important",
        );
        await actor.type(
          dialog.getByRole("textbox", { name: "Message" }),
          "Please review your account",
        );
      });
      expect(run).toHaveBeenLastCalledWith(kind, selected, {
        action: "MESSAGE",
        operationId: expect.any(String),
        subject: "Important",
        message: "Please review your account",
        channels: ["EMAIL", "IN_APP"],
      });
      await action("Change status", async (dialog) => {
        expect(
          dialog.getByRole("button", { name: "Change status" }),
        ).toBeDisabled();
        expect(
          dialog.getByRole("button", {
            name:
              kind === "user"
                ? "Block until (optional)"
                : "Suspend until (optional)",
          }),
        ).toBeVisible();
        await actor.type(
          dialog.getByRole("textbox", { name: /Reason/ }),
          "Reviewed by support",
        );
      });
      expect(run).toHaveBeenLastCalledWith(kind, selected, {
        action: "STATUS",
        status: kind === "user" ? "BLOCKED" : "SUSPENDED",
        reason: "Reviewed by support",
      });
      await action("Change status", async (dialog) => {
        await actor.click(dialog.getByRole("combobox", { name: "New status" }));
        await actor.click(
          screen.getByRole("option", {
            name: kind === "user" ? "Unblock" : "Unsuspend",
          }),
        );
        expect(dialog.queryByRole("textbox", { name: /Reason/ })).toBeNull();
      });
      expect(run).toHaveBeenLastCalledWith(kind, selected, {
        action: "STATUS",
        status: kind === "user" ? "ACTIVE" : "APPROVED",
      });
    },
  );
}
