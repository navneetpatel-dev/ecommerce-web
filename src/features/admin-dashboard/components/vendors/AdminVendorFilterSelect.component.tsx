"use client";

import { InfiniteSingleSelect } from "@/shared/components/InfiniteSingleSelect";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { useAdminVendorFilterSelect } from "../../hooks/vendors/useAdminVendorFilterSelect.hook";

interface AdminVendorFilterSelectProps {
  value: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  status?: string;
  /** Offer an "all" choice (filters). Pickers that must choose a vendor turn it off. */
  allowNone?: boolean;
  required?: boolean;
  disabled?: boolean;
  disabledHint?: string;
  hint?: string;
  currentLabel?: string;
}

export function AdminVendorFilterSelect({
  value,
  onChange,
  label = "Vendor",
  placeholder = "All Vendors",
  status,
  allowNone = true,
  required = false,
  disabled = false,
  disabledHint = "",
  hint,
  currentLabel,
}: AdminVendorFilterSelectProps) {
  const { fetchPage, pinnedOption, handleChange, resetKey } =
    useAdminVendorFilterSelect({ value, onChange, status });

  return (
    <FormFieldFrame label={label} required={required} hint={hint}>
      <DisabledActionHint disabled={disabled} message={disabledHint} block>
        <InfiniteSingleSelect
          value={value}
          onChange={handleChange}
          fetchPage={fetchPage}
          pinnedOption={
            pinnedOption ??
            (currentLabel && value ? { id: value, label: currentLabel } : null)
          }
          resetKey={resetKey}
          allowNone={allowNone}
          disabled={disabled}
          searchable
          noneLabel={placeholder}
          placeholder={placeholder}
          searchPlaceholder="Search vendor name or slug..."
          emptyMessage="No vendors found"
          pageSize={25}
        />
      </DisabledActionHint>
    </FormFieldFrame>
  );
}
