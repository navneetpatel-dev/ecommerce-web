import { useAdminCreationOperation } from "../../../hooks/shared/useAdminCreationOperation.hook";
import { useState, useCallback } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/shared/types/apiError.types";
import { normalisePhoneNumber } from "@/shared/utils/validation/phoneNumber";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminUsersApi } from "../../../api/users/users.api.hook";
import { adminUserKeys } from "../../../api/users/users.queries";
import {
  AdminCreateUserFormSchema,
  type AdminCreateUserFormValues,
} from "./adminCreateUser.schema";
import {
  USER_CREATION_FIELD_LABELS,
  describeUserCreation,
} from "./adminCreateUser.review";
import { useAdminCreationReview } from "../../../hooks/shared/useAdminCreationReview.hook";
const USER_SERVER_FIELDS = {
  "initialAddress.line1": "addressLine1",
  "initialAddress.line2": "addressLine2",
  "initialAddress.city": "addressCity",
  "initialAddress.state": "addressState",
  "initialAddress.pincode": "addressPincode",
} as const;
export function useAdminCreateUserSubmission(
  form: UseFormReturn<AdminCreateUserFormValues>,
  onOpenChange: (open: boolean) => void,
  onCreated: () => void,
) {
  const errorScope = useWatch({
    control: form.control,
    name: "onboardingMode",
  });
  const qc = useQueryClient();
  const operation = useAdminCreationOperation("USER", adminUsersApi.create);
  const review = useAdminCreationReview(
    form,
    AdminCreateUserFormSchema,
    USER_CREATION_FIELD_LABELS,
    describeUserCreation,
  );
  const [submitError, setSubmitError] = useState<unknown>(null);
  const [deletedAccountPrompt, setDeletedAccountPrompt] = useState(false);
  const { formLevelError } = useApiFormErrors(
    form,
    submitError,
    "Could not create user",
    USER_SERVER_FIELDS,
    errorScope,
  );

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const phone = values.phone ? normalisePhoneNumber(values.phone) : null;
      const result = await operation.submit({
        name: values.name.trim(),
        email: values.email.trim(),
        ...(phone ? { phone } : {}),
        onboardingMode: values.onboardingMode,
        ...(values.onboardingMode === "PASSWORD"
          ? {
              password: values.password,
              emailVerified: values.emailVerified,
              mustChangePassword: values.mustChangePassword,
            }
          : {}),
        restoreIfDeleted: values.restoreIfDeleted,
        ...(values.addInitialAddress
          ? {
              initialAddress: {
                line1: values.addressLine1!.trim(),
                line2: values.addressLine2?.trim() || null,
                city: values.addressCity!.trim(),
                state: values.addressState!.trim(),
                pincode: values.addressPincode!.trim(),
              },
            }
          : {}),
        ...(values.emailMarketingConsent
          ? { emailMarketingConsent: true }
          : {}),
      });

      notifySuccess(
        (result.receipt?.outcome ?? result.value?.creation?.outcome) ===
          "RESTORED"
          ? "Deleted account restored and onboarded"
          : values.onboardingMode === "INVITE"
            ? "User created; setup email scheduled"
            : "User created successfully",
      );
      void qc.invalidateQueries({ queryKey: adminUserKeys.all });
      setDeletedAccountPrompt(false);
      onOpenChange(false);
      onCreated();
    } catch (err) {
      if (err instanceof ApiError && err.code === "DELETED_ACCOUNT_EXISTS") {
        setDeletedAccountPrompt(true);
      }
      setSubmitError(err);
    }
  });

  const recoverCreated = () => {
    if (!operation.takeReceipt()) return;
    void qc.invalidateQueries({ queryKey: adminUserKeys.all });
    notifySuccess("Earlier user creation completed successfully");
    onOpenChange(false);
    onCreated();
  };
  const reset = useCallback(() => {
    setSubmitError(null);
    setDeletedAccountPrompt(false);
  }, []);
  return {
    ...review,
    operation,
    recoverCreated,
    rootError: formLevelError,
    deletedAccountPrompt,
    onSubmit,
    reset,
  };
}
