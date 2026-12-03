import type { ReactNode } from "react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { shippingLayoutStyles } from "../../styles/shipping/shippingLayout.styles";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";
import type {
  ShippingFilterField,
  ShippingFilterValues,
} from "../../types/shipping/shippingListFilters.types";

interface Props {
  prefix: string;
  children?: ReactNode;
  trailing?: ReactNode;
  fields: ShippingFilterField[];
  values: ShippingFilterValues;
  onChange: (key: string, value: string) => void;
}

export function ShippingFilterFields({
  prefix,
  fields,
  values,
  onChange,
  children,
  trailing,
}: Props) {
  const controls = fields.map((field) => (
    <ShippingField
      key={field.key}
      id={`${prefix}-${field.key}`}
      field={field}
      value={values[field.key] ?? ""}
      onChange={onChange}
    />
  ));
  return (
    <div className={styles.filterGridThree}>
      {children}
      {controls}
      {trailing}
    </div>
  );
}

function ShippingField({
  id,
  field,
  value,
  onChange,
}: {
  id: string;
  field: ShippingFilterField;
  value: string;
  onChange: Props["onChange"];
}) {
  const handleSelection = (next: string) =>
    onChange(field.key, next === "all" ? "" : next);
  const options = field.options?.map(([key, label]) => (
    <SelectItem key={key} value={key}>
      {label}
    </SelectItem>
  ));
  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    if (field.type === "number" && next && !event.target.validity.valid) return;
    onChange(field.key, field.key === "pin" ? next.replace(/\D/g, "") : next);
  };

  return (
    <FormFieldFrame label={field.label} htmlFor={id} hint={field.hint}>
      {options ? (
        <Select value={value || "all"} onValueChange={handleSelection}>
          <SelectTrigger id={id} className={shippingLayoutStyles.filterControl}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {field.key === "sort" ? "Default order" : "Any"}
            </SelectItem>
            {options}
          </SelectContent>
        </Select>
      ) : (
        <Input
          id={id}
          className={shippingLayoutStyles.filterControl}
          value={value}
          type={field.type ?? "text"}
          min={field.type === "number" ? 0 : undefined}
          step={field.step}
          maxLength={field.maxLength ?? 120}
          inputMode={field.key === "pin" ? "numeric" : undefined}
          onChange={handleInput}
        />
      )}
    </FormFieldFrame>
  );
}
