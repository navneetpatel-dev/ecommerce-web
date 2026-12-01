import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AdminCreateVendorDialog } from "../../pages/vendors/AdminCreateVendorPage/AdminCreateVendorDialog.component";
import { adminApi } from "../../api/analytics/admin.api";
const navigation = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => navigation }));
vi.mock("../../api/analytics/admin.api", () => ({
  adminApi: { createVendor: vi.fn() },
}));
vi.mock("../../api/users/users.api.hook", () => ({
  adminUsersApi: {
    ownerCandidates: async () => ({
      items: [
        {
          id: "11111111-2222-4333-8444-555555555555",
          name: "Asha",
          email: "asha@example.com",
        },
      ],
      page: 1,
      limit: 25,
      total: 1,
      totalPages: 1,
    }),
    listRoles: async () => [{ id: "role-customer", name: "CUSTOMER" }],
    list: async () => ({
      items: [
        {
          id: "11111111-2222-4333-8444-555555555555",
          name: "Asha",
          email: "asha@example.com",
        },
      ],
    }),
  },
}));
vi.mock("@/features/products", () => ({
  productsApi: {
    categoryPicker: async () => ({
      items: [
        {
          id: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee",
          name: "Fashion",
          imageUrl: null,
          path: null,
          childCount: 0,
        },
      ],
      page: 1,
      total: 1,
      totalPages: 1,
      limit: 6,
    }),
  },
}));
function renderVendor(onClose = vi.fn()) {
  return render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      <AdminCreateVendorDialog onClose={onClose} />
    </QueryClientProvider>,
  );
}
vi.mock(
  "@/features/vendors/api/directory/vendors.api",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("@/features/vendors/api/directory/vendors.api")
    >()),
    vendorsApi: {
      previewRequiredDocuments: async () => ({
        requiredDocumentTypes: ["PAN", "BANK_PROOF"],
      }),
    },
  }),
);
afterEach(() => {
  vi.unstubAllGlobals();
});
beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
  );
  HTMLElement.prototype.hasPointerCapture = vi.fn().mockReturnValue(false);
  HTMLElement.prototype.setPointerCapture = vi.fn();
  HTMLElement.prototype.releasePointerCapture = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.mocked(adminApi.createVendor).mockReset();
  navigation.push.mockReset();
});
describe("vendor creation modal", () => {
  it("creates a vendor for an existing customer while preserving bank and category data", async () => {
    const user = userEvent.setup();
    vi.mocked(adminApi.createVendor).mockResolvedValue({
      vendor: { id: "new-store" },
    } as never);
    renderVendor();
    expect(
      screen.getByRole("dialog", { name: "Create vendor" }),
    ).toBeInTheDocument();
    const createButton = screen.getByRole("button", {
      name: "Create Vendor Store",
    });
    expect(createButton).toBeDisabled();
    await user.hover(createButton.parentElement!);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Bank name: Bank name is required",
    );
    await user.click(
      screen.getByRole("radio", { name: "Link Existing Customer" }),
    );
    expect(screen.queryByLabelText(/Owner Full Name/)).not.toBeInTheDocument();
    await user.click(screen.getByLabelText(/Select Customer/));
    await user.click(
      await screen.findByRole("option", { name: "Asha (asha@example.com)" }),
    );
    await user.click(screen.getByRole("combobox", { name: /Entity Type/ }));
    await user.click(screen.getByRole("option", { name: "Partnership" }));
    await user.type(screen.getByLabelText(/Business Name/), "Asha Studio");
    await user.click(await screen.findByRole("checkbox", { name: "Fashion" }));
    await user.type(screen.getByLabelText(/^Bank Name/), "Test Bank");
    await user.type(screen.getByLabelText(/^Account Holder Name/), "Asha");
    await user.type(screen.getByLabelText(/^Account Number/), "123456789012");
    await user.type(screen.getByLabelText(/^IFSC Code/), "HDFC0001234");
    await user.click(
      screen.getByRole("button", { name: "Create Vendor Store" }),
    );
    expect(adminApi.createVendor).not.toHaveBeenCalled();
    const confirmation = await screen.findByRole("dialog", {
      name: "Create vendor?",
    });
    expect(within(confirmation).getByText(/Asha Studio/)).toBeInTheDocument();
    await user.click(
      within(confirmation).getByRole("button", { name: "Create Vendor Store" }),
    );
    await waitFor(() =>
      expect(adminApi.createVendor).toHaveBeenCalledWith(
        expect.objectContaining({
          ownerMode: "EXISTING_USER",
          existingUserId: "11111111-2222-4333-8444-555555555555",
          businessName: "Asha Studio",
          entityType: "PARTNERSHIP",
          categoryIds: ["aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee"],
          bankDetails: {
            bankName: "Test Bank",
            accountHolderName: "Asha",
            accountNumber: "123456789012",
            ifscCode: "HDFC0001234",
          },
        }),
        expect.any(String),
      ),
    );
    expect(navigation.push).toHaveBeenCalledWith("/admin/vendors/new-store");
  });
  it("protects onboarding mode changes when cancelling", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderVendor(onClose);
    await user.click(screen.getByRole("radio", { name: "Set Password" }));
    expect(screen.getByLabelText(/Initial Password/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Discard changes" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
