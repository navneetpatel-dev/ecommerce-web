"use client";

import { useId } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Controller } from "react-hook-form";
import type { CouponFormInput } from "../../../schemas/coupons/coupons.schema";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { COUPON_TYPES } from "../../../constants/coupons/constants";
import { createCouponFormStyles } from "../../../styles/coupons/createCouponForm.styles";
import { ControlledDateTimePicker } from "./ControlledFields.component";

interface CreateCouponBasicsFieldsProps {
  form: UseFormReturn<CouponFormInput>;
  showError: (name: keyof CouponFormInput) => string | undefined;
  hasError: (name: keyof CouponFormInput) => boolean;
  vendorMode: boolean;
  hideCodeField: boolean;
  lockCodeAndType?: boolean;
}

export function CreateCouponBasicsFields({
  form,
  showError,
  hasError,
  vendorMode,
  hideCodeField,
  lockCodeAndType = false,
}: CreateCouponBasicsFieldsProps) {
  const { register, control } = form;
  const typeId = useId();
  const discountBearerId = useId();

  return (
    <FormSection
      title={
        hideCodeField ? LABELS.bulkCouponRules : LABELS.couponSectionBasics
      }
      columns={1}
    >
      {!hideCodeField ? (
        <FormFieldFrame
          label={LABELS.couponCode}
          htmlFor="coupon-code"
          required
          error={showError("code")}
        >
          <Input
            id="coupon-code"
            maxLength={64}
            error={hasError("code")}
            placeholder={LABELS.couponCode}
            className={createCouponFormStyles.codeInput}
            disabled={lockCodeAndType}
            {...register("code")}
          />
        </FormFieldFrame>
      ) : null}

      <div
        className={
          hideCodeField
            ? createCouponFormStyles.gridSm2
            : createCouponFormStyles.basicsFields
        }
      >
        <FormFieldFrame
          label={LABELS.couponType}
          htmlFor={typeId}
          required
          error={showError("type")}
        >
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={lockCodeAndType}
              >
                <SelectTrigger
                  id={typeId}
                  className={cn(
                    hasError("type") && createCouponFormStyles.borderDanger,
                  )}
                >
                  <SelectValue placeholder={LABELS.couponType} />
                </SelectTrigger>
                <SelectContent>
                  {COUPON_TYPES.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormFieldFrame>

        <FormFieldFrame
          label={LABELS.discountBearer}
          htmlFor={discountBearerId}
          hint={
            vendorMode
              ? LABELS.discountBearerHint
              : LABELS.platformDiscountBearerHint
          }
        >
          <Input
            id={discountBearerId}
            value={
              vendorMode
                ? LABELS.discountBearerVendor
                : LABELS.discountBearerPlatform
            }
            disabled
            readOnly
          />
        </FormFieldFrame>
      </div>

      <div className={createCouponFormStyles.gridSm2}>
        <FormFieldFrame
          label={LABELS.startDate}
          required
          error={showError("startDate")}
        >
          <ControlledDateTimePicker
            form={form}
            name="startDate"
            error={hasError("startDate")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label={LABELS.endDate}
          required
          error={showError("endDate")}
        >
          <ControlledDateTimePicker
            form={form}
            name="endDate"
            error={hasError("endDate")}
          />
        </FormFieldFrame>
      </div>
    </FormSection>
  );
}
