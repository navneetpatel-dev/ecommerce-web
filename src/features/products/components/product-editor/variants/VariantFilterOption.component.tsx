"use client";

import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import { VARIANT_LIMITS } from "../../../constants/listing-form/productFields";
import { useVariantFilterOption } from "../../../hooks/product-editor/useVariantFilterOption.hook";
import { VariantChoiceItems } from "./VariantChoiceItems.component";

export interface VariantFilterOptionProps {
  name: string;
  /** The only values the filter takes; empty: any value may be typed. */
  choices: string[];
  value: string;
  disabled: boolean;
  onChange: (name: string, value: string) => void;
}

/** One of the category's filters: a dropdown when it fixes the values, a text field otherwise. */
export function VariantFilterOption(props: VariantFilterOptionProps) {
  const field = useVariantFilterOption(props);

  if (!field.fixed) {
    return (
      <FormFieldFrame label={props.name}>
        <Input
          value={props.value}
          maxLength={VARIANT_LIMITS.ATTRIBUTE_VALUE_MAX}
          disabled={props.disabled}
          onChange={field.handleText}
        />
      </FormFieldFrame>
    );
  }
  return (
    <FormFieldFrame label={props.name}>
      <Select
        value={field.selected}
        disabled={props.disabled}
        onValueChange={field.handleSelect}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={field.notSet}>
            {LABELS.variantOptionNotSet}
          </SelectItem>
          <VariantChoiceItems choices={field.choices} />
        </SelectContent>
      </Select>
    </FormFieldFrame>
  );
}
