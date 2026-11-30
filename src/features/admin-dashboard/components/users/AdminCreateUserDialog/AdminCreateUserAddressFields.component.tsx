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
          placeholder="House / Street / Area"
          {...register("addressLine1")}
        />
      </FormFieldFrame>
      <FormFieldFrame label="Address Line 2 (optional)">
        <Input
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
          <Input placeholder="Mumbai" {...register("addressCity")} />
        </FormFieldFrame>
        <FormFieldFrame
          label="State"
          error={errors.addressState?.message}
          required
        >
          <Input placeholder="Maharashtra" {...register("addressState")} />
        </FormFieldFrame>
      </div>
      <FormFieldFrame
        label="Pincode"
        error={errors.addressPincode?.message}
        required
      >
        <Input placeholder="400001" {...register("addressPincode")} />
      </FormFieldFrame>
    </div>
  );
}
