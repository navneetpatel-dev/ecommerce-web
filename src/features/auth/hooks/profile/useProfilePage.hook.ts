"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChangePasswordSchema,
  type ChangePasswordInput,
} from "../../schemas/auth/auth.schema";
import { useChangePassword } from "../../api/auth/auth.queries";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { LABELS } from "@/shared/constants/labels";

export function useProfilePage() {
  const changePassword = useChangePassword();
  const form = useForm<ChangePasswordInput>({
    mode: "onTouched",
    resolver: zodResolver(ChangePasswordSchema),
  });

  const { formLevelError } = useApiFormErrors(
    form,
    changePassword.error,
    LABELS.couldNotChangePassword,
    { currentPassword: "currentPassword" },
  );

  return {
    form,
    error: formLevelError,
    isPending: changePassword.isPending,
    isSuccess: changePassword.isSuccess,
    onSubmit: (data: ChangePasswordInput) => {
      form.clearErrors();
      const { confirmPassword: _confirmPassword, ...payload } = data;
      changePassword.mutate(payload);
    },
    resetSuccess: () => {
      changePassword.reset();
      form.reset();
    },
  };
}
