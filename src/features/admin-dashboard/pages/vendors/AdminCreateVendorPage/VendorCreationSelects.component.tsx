"use client";

import { InfiniteSingleSelect } from "@/shared/components/InfiniteSingleSelect";
import { useVendorOwnerPicker } from "./useVendorOwnerPicker.hook";
import type { UseFormReturn } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
import { useVendorCreationSelect } from "./useVendorCreationSelect.hook";
import { VendorCreationEntityOptions } from "./VendorCreationOptions.component";
import { adminCreateVendorPageStyles as styles } from "./AdminCreateVendorPage.styles";

type FormProps = { form: UseFormReturn<AdminCreateVendorFormValues> };
export function VendorCreationEntitySelect({ form }: FormProps) {
  const {
    name,
    value,
    onChange,
    onBlur,
    ref: triggerRef,
    disabled,
  } = useVendorCreationSelect(form, "entityType");
  return (
    <Select
      name={name}
      value={value}
      onValueChange={onChange}
      disabled={disabled}
    >
      <SelectTrigger ref={triggerRef} onBlur={onBlur}>
        <SelectValue placeholder="Choose an entity type" />
      </SelectTrigger>
      <SelectContent className={styles.selectContent}>
        <VendorCreationEntityOptions />
      </SelectContent>
    </Select>
  );
}
export function VendorCreationCustomerSelect({ form }: FormProps) {
  const vm = useVendorOwnerPicker(form);
  return (
    <InfiniteSingleSelect
      {...vm}
      pageSize={25}
      placeholder="Choose a customer…"
      searchPlaceholder="Search eligible customers…"
      emptyMessage="No eligible customers match this search."
      pinnedInList={false}
    />
  );
}
