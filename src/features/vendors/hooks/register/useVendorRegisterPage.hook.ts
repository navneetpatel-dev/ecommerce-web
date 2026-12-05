"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LABELS, VENDOR_ROLES } from "@/shared/constants/labels";
import { VENDOR_ENTITY_TYPE } from "@/shared/constants/statuses";
import { PATHS } from "@/shared/constants/paths/paths";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { isAdminRole, isCustomerRole } from "@/shared/utils/roles/roles";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { useUnsavedChanges } from "@/shared/hooks/forms/useUnsavedChanges.hook";
import { STORAGE_KEYS } from "@/shared/constants/storage/storage";
import { useLogout } from "@/features/auth";
import { vendorsApi } from "../../api/directory/vendors.api";
import {
  VendorSignupSchema,
  type VendorRegisterInput,
} from "../../schemas/register/vendor.schema";

export function useVendorRegisterPage() {
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const authBootstrapped = useAuthStore((s) => s.authBootstrapped);
  const logoutToVendorRegister = useLogout(PATHS.vendor.register);
  const [signupSuccessEmail, setSignupSuccessEmail] = useState<string | null>(
    null,
  );

  const isSignedInCustomer = Boolean(
    authBootstrapped && currentUser && isCustomerRole(currentUser.role),
  );

  const signup = useMutation({
    mutationFn: (body: VendorRegisterInput) =>
      vendorsApi.signup({
        name: body.name ?? "",
        email: body.email ?? "",
        password: body.password ?? "",
        businessName: body.businessName,
        entityType: body.entityType,
        categoryIds: body.categoryIds,
        gstNumber: body.gstNumber,
        description: body.description,
        panHolderName: body.panHolderName,
        bankAccountHolderName: body.bankAccountHolderName,
        bankDetails: {
          bankName: body.bankName,
          accountHolderName: body.accountHolderName,
          accountNumber: body.accountNumber,
          ifscCode: body.ifscCode,
        },
      }),
    onSuccess: (result, variables) => {
      if (result.nameMismatchWarning && typeof window !== "undefined") {
        try {
          sessionStorage.setItem(STORAGE_KEYS.KYC_NAME_MISMATCH_WARNING, "1");
        } catch {
          /* Advisory only. */
        }
      }
      setSignupSuccessEmail(result.user?.email ?? variables.email ?? "");
    },
  });

  useEffect(() => {
    if (isAdminRole(currentUser?.role)) {
      router.replace(PATHS.admin.root);
      return;
    }
    const isVendor =
      (currentUser?.role &&
        (VENDOR_ROLES as readonly string[]).includes(currentUser.role)) ||
      Boolean(currentUser?.vendorId);
    if (isVendor) {
      router.replace(PATHS.vendor.analytics);
    }
  }, [currentUser?.role, currentUser?.vendorId, router]);

  const form = useForm<VendorRegisterInput>({
    mode: "onTouched",
    resolver: zodResolver(VendorSignupSchema) as Resolver<VendorRegisterInput>,
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      businessName: "",
      entityType: VENDOR_ENTITY_TYPE.SOLE_PROPRIETORSHIP,
      bankName: "",
      accountHolderName: "",
      accountNumber: "",
      ifscCode: "",
      categoryIds: [],
      description: "",
      gstNumber: "",
      panHolderName: "",
      bankAccountHolderName: "",
    },
  });

  useUnsavedChanges(form.formState.isDirty && !signupSuccessEmail);

  const { formLevelError } = useApiFormErrors(
    form,
    signup.error,
    LABELS.registrationFailed,
  );

  return {
    form,
    error: formLevelError,
    isPending: signup.isPending,
    signedInCustomerEmail: isSignedInCustomer
      ? (currentUser?.email ?? "")
      : null,
    isSigningOut: logoutToVendorRegister.isPending,
    onSignOutCustomer: () => logoutToVendorRegister.mutate(),
    signupSuccessEmail,
    onSubmit: (data: VendorRegisterInput) => {
      if (signup.isPending || isSignedInCustomer) return;
      signup.mutate(data);
    },
  };
}
