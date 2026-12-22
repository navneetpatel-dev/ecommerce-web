"use client";
import {
  SelectFilterField,
  type SelectFilterFieldProps,
} from "@/shared/components/filters/SelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";
export type { SelectFilterOption } from "@/shared/components/filters/SelectFilterField.component";
export type AdminSelectFilterFieldProps = Omit<
  SelectFilterFieldProps,
  "triggerClassName"
>;
export function AdminSelectFilterField(props: AdminSelectFilterFieldProps) {
  return (
    <SelectFilterField
      {...props}
      triggerClassName={styles.filterSelectTrigger}
    />
  );
}
