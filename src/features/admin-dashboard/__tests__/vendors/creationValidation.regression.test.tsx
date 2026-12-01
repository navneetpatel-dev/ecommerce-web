import { AdminCreateUserFormSchema } from "../../components/users/AdminCreateUserDialog/adminCreateUser.schema";
import { getFormLevelApiError } from "@/shared/utils/api-errors/applyApiFormErrors";
import { useMemo, type ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { ApiError } from "@/shared/types/apiError.types";
import { adminApi } from "../../api/analytics/admin.api";
import { useAdminCreateVendorSubmission } from "../../pages/vendors/AdminCreateVendorPage/useAdminCreateVendorSubmission.hook";
import {
  AdminCreateVendorFormSchema,
  type AdminCreateVendorFormValues,
} from "../../pages/vendors/AdminCreateVendorPage/adminCreateVendor.schema";
import { ADMIN_CREATE_VENDOR_DEFAULTS } from "../../pages/vendors/AdminCreateVendorPage/adminCreateVendor.defaults";
import { useAdminCreateUserDialog } from "../../components/users/AdminCreateUserDialog/useAdminCreateUserDialog.hook";
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("../../api/analytics/admin.api", () => ({
  adminApi: { createVendor: vi.fn() },
}));
const valid: AdminCreateVendorFormValues = {
  ...ADMIN_CREATE_VENDOR_DEFAULTS,
  ownerMode: "EXISTING_USER",
  existingUserId: "22222222-2222-4222-8222-222222222222",
  businessName: "Audit",
  categoryIds: ["11111111-1111-4111-8111-111111111111"],
  bankName: "Test Bank",
  accountHolderName: "Fixture",
  accountNumber: "123456789",
  ifscCode: "TEST0000001",
};
vi.mock("../../api/users/users.api.hook", () => ({
  adminUsersApi: { listRoles: vi.fn(), list: vi.fn(), create: vi.fn() },
}));
describe("creation validation regressions", () => {
  it("applies a vendor server field error once without a render loop", async () => {
    let count = 0;
    vi.mocked(adminApi.createVendor).mockRejectedValueOnce(
      new ApiError("VALIDATION_ERROR", "Invalid", {
        fieldErrors: { "owner.email": ["Already registered"] },
      }),
    );
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const hook = renderHook(
      () => {
        const form = useForm({ defaultValues: valid });
        useMemo(() => {
          const original = form.setError;
          form.setError = (...args) => {
            count++;
            if (count < 8) original(...args);
          };
        }, [form]);
        const submission = useAdminCreateVendorSubmission(form);
        return { ...submission, errors: form.formState.errors };
      },
      { wrapper },
    );
    await act(async () => {
      await hook.result.current.onSubmit();
    });
    await waitFor(() => expect(count).toBe(1));
    expect(hook.result.current.errors.ownerEmail?.message).toBe(
      "Already registered",
    );
  });
  it("inactive owner phone does not block an existing customer", () => {
    const result = AdminCreateVendorFormSchema.safeParse({
      ...valid,
      ownerPhone: "bad-phone",
    });
    expect(result.success).toBe(true);
  });
  it("checkbox-only edits activate discard protection", () => {
    const client = new QueryClient();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const hook = renderHook(
      () =>
        useAdminCreateUserDialog({
          open: true,
          onOpenChange: vi.fn(),
          onCreated: vi.fn(),
        }),
      { wrapper },
    );
    expect(hook.result.current.form.formState.isDirty).toBe(false);
    act(() => hook.result.current.handleAddInitialAddressChange(true));
    expect(hook.result.current.form.getValues("addInitialAddress")).toBe(true);
    expect(hook.result.current.form.formState.isDirty).toBe(true);
  });
  it("rejects an unsupported all-zero delivery pincode in the admin user form", () => {
    const result = AdminCreateUserFormSchema.safeParse({
      name: "Fixture",
      email: "audit@example.invalid",
      phone: "",
      onboardingMode: "INVITE",
      emailVerified: false,
      mustChangePassword: true,
      restoreIfDeleted: false,
      addInitialAddress: true,
      addressLine1: "1 Test Road",
      addressCity: "Mumbai",
      addressState: "Maharashtra",
      addressPincode: "000000",
      emailMarketingConsent: false,
    });
    expect(result.success).toBe(false);
  });
  it("keeps unmapped nested errors visible in the summary", () => {
    const error = new ApiError("VALIDATION_ERROR", "Bad input", {
      fieldErrors: { initialAddress: ["Enter a valid delivery pincode"] },
    });
    expect(getFormLevelApiError(error, "Could not create user", true)).toBe(
      "Enter a valid delivery pincode",
    );
  });
});
