"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { categoriesApi } from "@/features/categories";
import { vendorsApi } from "@/features/vendors";
import type { Category, CurrentUser } from "@/shared/api/types";
import {
  VENDOR_ENTITY_TYPE,
  type VendorDocumentType,
} from "@/shared/constants/statuses";
import { useUnsavedChanges } from "@/shared/hooks/forms/useUnsavedChanges.hook";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminApi } from "../../../api/analytics/admin.api";
import { adminUsersApi } from "../../../api/users/users.api.hook";
import {
  AdminCreateVendorFormSchema,
  toAdminCreateVendorPayload,
  type AdminCreateVendorFormValues,
} from "./adminCreateVendor.schema";

export function useAdminCreateVendorPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [customerSearch, setCustomerSearch] = useState("");
  const debouncedCustomerSearch = useDebouncedValue(customerSearch.trim(), 300);
  const [customerOptions, setCustomerOptions] = useState<CurrentUser[]>([]);
  const [customerRoleId, setCustomerRoleId] = useState<string | undefined>();
  const [requiredDocs, setRequiredDocs] = useState<VendorDocumentType[]>([]);

  const form = useForm<AdminCreateVendorFormValues>({
    resolver: zodResolver(AdminCreateVendorFormSchema),
    mode: "onTouched",
    defaultValues: {
      ownerMode: "NEW_USER",
      existingUserId: "",
      ownerName: "",
      ownerEmail: "",
      ownerPhone: "",
      onboardingMode: "INVITE",
      ownerPassword: "",
      ownerEmailVerified: false,
      ownerMustChangePassword: true,
      businessName: "",
      entityType: VENDOR_ENTITY_TYPE.SOLE_PROPRIETORSHIP,
      categoryIds: [],
      gstNumber: "",
      state: "",
      addressLine1: "",
      city: "",
      pincode: "",
      description: "",
      panHolderName: "",
      bankName: "",
      accountHolderName: "",
      accountNumber: "",
      ifscCode: "",
      commissionRate: "",
      codEnabled: true,
    },
  });

  useUnsavedChanges(form.formState.isDirty);
  const [submitError, setSubmitError] = useState<unknown>(null);
  const { formLevelError } = useApiFormErrors(
    form,
    submitError,
    "Could not create vendor store",
    {
      "owner.name": "ownerName",
      "owner.email": "ownerEmail",
      "owner.phone": "ownerPhone",
      "owner.password": "ownerPassword",
      "bankDetails.bankName": "bankName",
      "bankDetails.accountHolderName": "accountHolderName",
      "bankDetails.accountNumber": "accountNumber",
      "bankDetails.ifscCode": "ifscCode",
    },
  );

  const ownerMode = useWatch({ control: form.control, name: "ownerMode" });
  const onboardingMode = useWatch({
    control: form.control,
    name: "onboardingMode",
  });
  const ownerEmailVerified = useWatch({
    control: form.control,
    name: "ownerEmailVerified",
  });
  const ownerMustChangePassword = useWatch({
    control: form.control,
    name: "ownerMustChangePassword",
  });
  const entityType = useWatch({ control: form.control, name: "entityType" });
  const selectedCategoryIds = useWatch({
    control: form.control,
    name: "categoryIds",
  });
  const panHolderName = useWatch({
    control: form.control,
    name: "panHolderName",
  });
  const accountHolderName = useWatch({
    control: form.control,
    name: "accountHolderName",
  });
  const codEnabled = useWatch({ control: form.control, name: "codEnabled" });

  const nameMismatch = useMemo(() => {
    const a = (panHolderName ?? "").trim().toLowerCase();
    const b = (accountHolderName ?? "").trim().toLowerCase();
    return Boolean(a && b && a !== b);
  }, [panHolderName, accountHolderName]);

  useEffect(() => {
    categoriesApi
      .list()
      .then(setCategories)
      .catch(() => setCategories([]));
    adminUsersApi
      .listRoles()
      .then((roles) => {
        const customer = roles.find((r) => r.name === "CUSTOMER");
        if (customer) setCustomerRoleId(customer.id);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (ownerMode !== "EXISTING_USER") return;
    adminUsersApi
      .list({
        page: 1,
        limit: 25,
        status: "ACTIVE",
        roleId: customerRoleId,
        unlinkedOnly: true,
        search: debouncedCustomerSearch || undefined,
      })
      .then((res) => setCustomerOptions(res.items))
      .catch(() => setCustomerOptions([]));
  }, [ownerMode, customerRoleId, debouncedCustomerSearch]);

  useEffect(() => {
    vendorsApi
      .previewRequiredDocuments(entityType, selectedCategoryIds)
      .then((res) => setRequiredDocs(res.requiredDocumentTypes))
      .catch(() => setRequiredDocs([]));
  }, [entityType, selectedCategoryIds]);

  const selectNewUserMode = useCallback(
    () => form.setValue("ownerMode", "NEW_USER", { shouldValidate: true }),
    [form],
  );
  const selectExistingUserMode = useCallback(
    () => form.setValue("ownerMode", "EXISTING_USER", { shouldValidate: true }),
    [form],
  );
  const selectInviteMode = useCallback(
    () => form.setValue("onboardingMode", "INVITE", { shouldValidate: true }),
    [form],
  );
  const selectPasswordMode = useCallback(
    () => form.setValue("onboardingMode", "PASSWORD", { shouldValidate: true }),
    [form],
  );
  const handleOwnerEmailVerifiedChange = useCallback(
    (checked: boolean) => form.setValue("ownerEmailVerified", checked),
    [form],
  );
  const handleOwnerMustChangePasswordChange = useCallback(
    (checked: boolean) => form.setValue("ownerMustChangePassword", checked),
    [form],
  );
  const handleCodEnabledChange = useCallback(
    (checked: boolean) => form.setValue("codEnabled", checked),
    [form],
  );
  const handleCustomerSearchChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setCustomerSearch(e.target.value),
    [],
  );
  const handleCancel = useCallback(
    () => router.push("/admin/vendors"),
    [router],
  );

  const toggleCategory = useCallback(
    (categoryId: string, checked: boolean) => {
      const current = form.getValues("categoryIds");
      const next = checked
        ? Array.from(new Set([...current, categoryId]))
        : current.filter((id: string) => id !== categoryId);
      form.setValue("categoryIds", next, {
        shouldDirty: true,
        shouldValidate: true,
      });
    },
    [form],
  );

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const res = await adminApi.createVendor(
        toAdminCreateVendorPayload(values),
      );
      notifySuccess(
        "Vendor store created in PENDING status. Upload and verify KYC documents to approve.",
      );
      router.push(`/admin/vendors/${res.vendor.id}`);
    } catch (err) {
      setSubmitError(err);
    }
  });

  return {
    form,
    categories,
    customerOptions,
    customerSearch,
    requiredDocs,
    ownerMode,
    onboardingMode,
    ownerEmailVerified,
    ownerMustChangePassword,
    selectedCategoryIds,
    codEnabled,
    nameMismatch,
    rootError: formLevelError,
    submitting: form.formState.isSubmitting,
    selectNewUserMode,
    selectExistingUserMode,
    selectInviteMode,
    selectPasswordMode,
    handleOwnerEmailVerifiedChange,
    handleOwnerMustChangePasswordChange,
    handleCodEnabledChange,
    handleCustomerSearchChange,
    toggleCategory,
    handleCancel,
    onSubmit,
  };
}
