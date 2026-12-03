import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LABELS } from "@/shared/constants/labels";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { adminApi } from "../../api/analytics/admin.api";
import { adminKeys } from "../../api/analytics/admin.queries";
import {
  CouponSchema,
  COUPON_FORM_DEFAULTS,
  VENDOR_COUPON_FORM_DEFAULTS,
  toCouponCreateBody,
  type CouponFormInput,
} from "../../schemas/coupons/coupons.schema";
import { useUnsavedChanges } from "@/shared/hooks/forms/useUnsavedChanges.hook";

export function useCreateCoupon(vendorMode = false) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [ownerId, setOwnerId] = useState("");
  const defaults = vendorMode
    ? VENDOR_COUPON_FORM_DEFAULTS
    : COUPON_FORM_DEFAULTS;

  const form = useForm<CouponFormInput>({
    resolver: zodResolver(CouponSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: defaults,
  });

  useUnsavedChanges(form.formState.isDirty);

  const createCoupon = useMutation({
    mutationFn: (values: CouponFormInput) => {
      const body = toCouponCreateBody(values, {
        forceVendorId: vendorMode ? ownerId : undefined,
      });
      return vendorMode
        ? adminApi.createVendorCouponOnBehalf(ownerId, body)
        : adminApi.createCoupon(body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.coupons.all });
      form.reset(defaults);
      setOwnerId("");
      setOpen(false);
    },
  });

  const { formLevelError } = useApiFormErrors(
    form,
    createCoupon.error,
    LABELS.couldNotCreateCoupon,
  );

  const setDialogOpen = (next: boolean) => {
    setOpen(next);
    if (!next) {
      form.reset(defaults);
      setOwnerId("");
      createCoupon.reset();
    }
  };

  const changeOwner = (vendorId: string) => {
    setOwnerId(vendorId);
    form.setValue(
      "applicableScopeIds",
      form.getValues("applicableScopeType") === "vendor" && vendorId
        ? [vendorId]
        : [],
    );
    form.setValue("excludedProductIds", []);
    form.setValue("bundleProductIds", []);
  };
  return {
    open,
    setOpen: setDialogOpen,
    createCoupon,
    form,
    formLevelError,
    ownerId,
    changeOwner,
  };
}
