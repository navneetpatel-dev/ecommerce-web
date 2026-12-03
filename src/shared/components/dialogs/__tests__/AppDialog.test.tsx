import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Store } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { AppDialog } from "../AppDialog.component";
import { AppDialogSection } from "../AppDialogSection.component";

describe("AppDialog", () => {
  it("renders a title, description, and named section, and submits the form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());

    render(
      <AppDialog
        open
        onOpenChange={vi.fn()}
        icon={Store}
        title="Edit item"
        description="Update item details."
        onSubmit={onSubmit}
        submitLabel="Save item"
        footerNote="Changes apply immediately."
      >
        <AppDialogSection title="General" hint="Basic info" icon={Store}>
          <input aria-label="Name" defaultValue="Widget" />
        </AppDialogSection>
      </AppDialog>,
    );

    expect(
      screen.getByRole("dialog", { name: "Edit item" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Edit item" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Update item details.")).toBeInTheDocument();
    expect(screen.getByText("Changes apply immediately.")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "General" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Save item" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("shows disabled reason and blocks submission when submitDisabled is true", () => {
    render(
      <AppDialog
        open
        onOpenChange={vi.fn()}
        icon={Store}
        title="Create item"
        onSubmit={vi.fn()}
        submitLabel="Create"
        submitDisabled
        disabledReason="Name is required"
      >
        <div>Fields</div>
      </AppDialog>,
    );

    expect(screen.getByRole("button", { name: "Create" })).toBeDisabled();
    expect(
      screen.getByLabelText("Create unavailable: Name is required"),
    ).toBeInTheDocument();
  });

  it("guards unsaved changes with DiscardChangesDialog when dirty is true", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(
      <AppDialog
        open
        onOpenChange={onOpenChange}
        icon={Store}
        title="Edit item"
        dirty
        onSubmit={vi.fn()}
      >
        <div>Body</div>
      </AppDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.getByText(LABELS.discardChangesTitle)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: LABELS.keepEditing }));
    expect(onOpenChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(
      screen.getByRole("button", { name: LABELS.discardChanges }),
    );
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("supports uncontrolled trigger mode and custom footer", async () => {
    const user = userEvent.setup();

    render(
      <AppDialog
        trigger={<button type="button">Open modal</button>}
        icon={Store}
        title="Details"
        footer={<button type="button">Custom Done</button>}
      >
        <div>Detail content</div>
      </AppDialog>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Custom Done" }),
    ).toBeInTheDocument();
  });
});
