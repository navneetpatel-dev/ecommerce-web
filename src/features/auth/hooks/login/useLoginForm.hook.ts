"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { LoginSchema, type LoginInput } from "../../schemas/auth/auth.schema";
import { useLogin } from "../../api/auth/auth.queries";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { LABELS } from "@/shared/constants/labels";
import { ERROR_CODES } from "@/shared/constants/http/errors";
import { isApiErrorCode } from "@/shared/types/apiError.types";
import {
  consumeForcedSignOut,
  consumeSignOutReason,
} from "@/shared/utils/auth/sessionExpiryNotice";

export function useLoginForm() {
  const login = useLogin();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const oauthError = searchParams.get("oauthError");
  const [signOutReason, setSignOutReason] = useState<string | null>(null);
  const [forcedSignOut, setForcedSignOut] = useState(false);
  // Session storage is browser-only. Wait until the first render has matched
  // the server, and cancel the discarded mount in React Strict Mode.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setSignOutReason(consumeSignOutReason());
      setForcedSignOut(consumeForcedSignOut());
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const form = useForm<LoginInput>({
    mode: "onTouched",
    resolver: zodResolver(LoginSchema),
  });

  const { formLevelError } = useApiFormErrors(
    form,
    login.error,
    LABELS.loginFailed,
  );

  const error = useMemo(
    () => formLevelError ?? oauthError ?? signOutReason,
    [formLevelError, oauthError, signOutReason],
  );

  const needsVerification = isApiErrorCode(
    login.error,
    ERROR_CODES.EMAIL_NOT_VERIFIED,
  );

  const onSubmit = (data: LoginInput) => {
    form.clearErrors();
    login.mutate({ ...data, redirect });
  };

  return {
    form,
    error,
    redirect,
    isPending: login.isPending,
    needsVerification,
    unverifiedEmail: needsVerification ? form.getValues("email") : null,
    forcedSignOut,
    onSubmit,
  };
}
