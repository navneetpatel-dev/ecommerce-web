"use client";

import type { UseFormReturn } from "react-hook-form";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import type { AdminCreateUserFormValues } from "./useAdminCreateUserDialog.hook";
import { adminCreateUserDialogStyles as styles } from "./AdminCreateUserDialog.styles";

interface AdminCreateUserAddressFieldsProps {
  form: UseFormReturn<AdminCreateUserFormValues>;
}

export function AdminCreateUserAddressFields({
  form,
}: AdminCreateUserAddressFieldsProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className={styles.addressBox}>
      <FormFieldFrame
        label="Address Line 1"
        error={errors.addressLine1?.message}
        required
      >
        <Input
          maxLength={255}
          placeholder="House / Street / Area"
          {...register("addressLine1")}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label="Address Line 2 (optional)"
        error={errors.addressLine2?.message}
      >
        <Input
          maxLength={255}
          placeholder="Landmark / Apartment"
          {...register("addressLine2")}
        />
      </FormFieldFrame>
      <div className={styles.radioGroup}>
        <FormFieldFrame
          label="City"
          error={errors.addressCity?.message}
          required
        >
          <Input
            maxLength={100}
            placeholder="Mumbai"
            {...register("addressCity")}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label="State"
          error={errors.addressState?.message}
          required
        >
          <Input
            maxLength={100}
            placeholder="Maharashtra"
            {...register("addressState")}
          />
        </FormFieldFrame>
      </div>
      <FormFieldFrame
        label="Pincode"
        error={errors.addressPincode?.message}
        required
      >
        <Input
          maxLength={6}
          inputMode="numeric"
          placeholder="400001"
          {...register("addressPincode")}
        />
      </FormFieldFrame>
    </div>
  );
}
