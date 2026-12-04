"use client";

import { LABELS } from "@/shared/constants/labels";
import { AdminVendorFilterSelect } from "@/features/admin-dashboard";

interface ReportVendorSelectProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  disabledHint?: string;
}

export function ReportVendorSelect({
  value,
  onChange,
  disabled = false,
  disabledHint,
}: ReportVendorSelectProps) {
  return (
    <AdminVendorFilterSelect
      value={value}
      onChange={onChange}
      disabled={disabled}
      disabledHint={disabledHint}
      label={LABELS.reportVendor}
      placeholder={LABELS.allVendors}
    />
  );
}
