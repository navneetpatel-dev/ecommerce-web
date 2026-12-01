import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AdminCreateUserDialog } from "../../components/users/AdminCreateUserDialog/AdminCreateUserDialog.component";
import { adminUsersApi } from "../../api/users/users.api.hook";
vi.mock("../../api/users/users.api.hook", () => ({
  adminUsersApi: { create: vi.fn() },
}));
function show() {
  const onOpenChange = vi.fn();
  const onCreated = vi.fn();
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AdminCreateUserDialog
        open
        onOpenChange={onOpenChange}
        onCreated={onCreated}
      />
    </QueryClientProvider>,
  );
  return { onOpenChange, onCreated };
}
afterEach(() => {
  vi.unstubAllGlobals();
});
beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.mocked(adminUsersApi.create).mockReset();
});
describe("customer creation modal", () => {
  it("submits an invite and optional address from the modal form", async () => {
    const user = userEvent.setup();
    vi.mocked(adminUsersApi.create).mockResolvedValue({} as never);
    const callbacks = show();
    expect(
      screen.getByRole("dialog", { name: "Create user" }),
    ).toBeInTheDocument();
    await user.type(screen.getByLabelText(/Full Name/), "Priya Sharma");
    await user.type(
      screen.getByLabelText(/Email Address/),
      "priya@example.com",
    );
    await user.click(
      screen.getByRole("checkbox", { name: "Add initial shipping address" }),
    );
    await user.type(screen.getByLabelText(/^Address Line 1/), "14 Main Road");
    await user.type(screen.getByLabelText(/^City/), "Mumbai");
    await user.type(screen.getByLabelText(/^State/), "Maharashtra");
    await user.type(screen.getByLabelText(/^Pincode/), "400001");
    await user.click(screen.getByRole("button", { name: "Create User" }));
    expect(adminUsersApi.create).not.toHaveBeenCalled();
    const confirmation = await screen.findByRole("dialog", {
      name: "Create user?",
    });
    expect(within(confirmation).getByText(/Priya Sharma/)).toBeInTheDocument();
    await user.click(
      within(confirmation).getByRole("button", { name: "Create User" }),
    );
    await waitFor(() =>
      expect(adminUsersApi.create).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "Priya Sharma",
          email: "priya@example.com",
          onboardingMode: "INVITE",
          initialAddress: {
            line1: "14 Main Road",
            line2: null,
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400001",
          },
        }),
        expect.any(String),
      ),
    );
    expect(callbacks.onCreated).toHaveBeenCalledOnce();
    expect(callbacks.onOpenChange).toHaveBeenCalledWith(false);
  });
  it("validates password setup and keeps errors inside the form", async () => {
    const user = userEvent.setup();
    show();
    await user.click(
      screen.getByRole("radio", { name: "Set Initial Password" }),
    );
    expect(screen.getByLabelText(/^Initial Password/)).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: /Require password change/ }),
    ).toBeChecked();
    await user.type(screen.getByLabelText(/^Initial Password/), "short");
    await user.tab();
    expect(screen.getByRole("button", { name: "Create User" })).toBeDisabled();
    expect(
      await screen.findByText("Password must be at least 8 characters"),
    ).toBeInTheDocument();
    expect(adminUsersApi.create).not.toHaveBeenCalled();
  });
  it("explains disabled creation, tracks validity as you type, and allows cancelling confirmation", async () => {
    const user = userEvent.setup();
    show();
    const button = screen.getByRole("button", { name: "Create User" });
    expect(button).toBeDisabled();
    await user.hover(button.parentElement!);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent("Full name: Name is required");
    expect(tooltip).toHaveTextContent(
      "Email address: Enter a valid email address",
    );
    await user.type(screen.getByLabelText(/Full Name/), "Priya Sharma");
    await user.type(
      screen.getByLabelText(/Email Address/),
      "priya@example.com",
    );
    expect(button).toBeEnabled();
    await user.click(button);
    const confirmation = await screen.findByRole("dialog", {
      name: "Create user?",
    });
    await user.click(
      within(confirmation).getByRole("button", { name: "Keep editing" }),
    );
    expect(adminUsersApi.create).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/Full Name/)).toHaveValue("Priya Sharma");
    await user.clear(screen.getByLabelText(/Email Address/));
    expect(button).toBeDisabled();
  });
  it("keeps edits when cancel is dismissed and discards only on confirmation", async () => {
    const user = userEvent.setup();
    const { onOpenChange } = show();
    await user.type(screen.getByLabelText(/Full Name/), "In progress");
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: /Keep editing/i }));
    expect(screen.getByLabelText(/Full Name/)).toHaveValue("In progress");
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: /Discard changes/i }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
