"use client";

import type { ChangeEvent, ReactNode } from "react";
import { Input } from "@/shared/components/ui/input";
import { FormFieldFrame } from "@/shared/components/forms";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { VENDOR_ENTITY_TYPE, VENDOR_STATUS } from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { LABELS } from "@/shared/constants/labels";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

const STATUS_OPTIONS = Object.values(VENDOR_STATUS).map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

const ENTITY_OPTIONS = Object.values(VENDOR_ENTITY_TYPE).map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

const KYC_OPTIONS = [
  { value: "true", label: "KYC Verified" },
  { value: "false", label: "KYC Pending" },
] as const;

const COD_OPTIONS = [
  { value: "true", label: "COD Enabled" },
  { value: "false", label: "COD Disabled" },
] as const;

const PAYOUT_OPTIONS = (["WEEKLY", "BIWEEKLY", "MONTHLY"] as const).map(
  (value) => ({
    value,
    label: formatStatusLabel(value),
  }),
);

export interface AdminVendorsFilterFieldsProps {
  status: string;
  entityType: string;
  kycVerified: string;
  codEnabled: string;
  payoutFrequency: string;
  state: string;
  createdFrom: string;
  createdTo: string;
  onStatusChange: (value: string) => void;
  onEntityTypeChange: (value: string) => void;
  onKycVerifiedChange: (value: string) => void;
  onCodEnabledChange: (value: string) => void;
  onPayoutFrequencyChange: (value: string) => void;
  onStateChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  children?: ReactNode;
}

export function AdminVendorsFilterFields({
  status,
  entityType,
  kycVerified,
  codEnabled,
  payoutFrequency,
  state,
  createdFrom,
  createdTo,
  onStatusChange,
  onEntityTypeChange,
  onKycVerifiedChange,
  onCodEnabledChange,
  onPayoutFrequencyChange,
  onStateChange,
  onCreatedFromChange,
  onCreatedToChange,
  children,
}: AdminVendorsFilterFieldsProps) {
  const handleState = (e: ChangeEvent<HTMLInputElement>) =>
    onStateChange(e.target.value);

  return (
    <div className={styles.filterPanelStack}>
      <div className={styles.filterGridThree}>
        <AdminSelectFilterField
          id="admin-vendors-filter-status"
          label={LABELS.status}
          value={status}
          allLabel="All Statuses"
          options={STATUS_OPTIONS}
          onChange={onStatusChange}
        />
        <AdminSelectFilterField
          id="admin-vendors-filter-entity"
          label="Entity Type"
          value={entityType}
          allLabel="All Entity Types"
          options={ENTITY_OPTIONS}
          onChange={onEntityTypeChange}
        />
        <AdminSelectFilterField
          id="admin-vendors-filter-kyc"
          label="KYC Verification"
          value={kycVerified}
          allLabel="All"
          options={KYC_OPTIONS}
          onChange={onKycVerifiedChange}
        />
        <AdminSelectFilterField
          id="admin-vendors-filter-cod"
          label="COD Support"
          value={codEnabled}
          allLabel="All"
          options={COD_OPTIONS}
          onChange={onCodEnabledChange}
        />
        <AdminSelectFilterField
          id="admin-vendors-filter-payout"
          label="Payout Frequency"
          value={payoutFrequency}
          allLabel="All Frequencies"
          options={PAYOUT_OPTIONS}
          onChange={onPayoutFrequencyChange}
        />
        <FormFieldFrame label="State" htmlFor="admin-vendors-filter-state">
          <Input
            id="admin-vendors-filter-state"
            maxLength={100}
            value={state}
            onChange={handleState}
            placeholder="e.g. Maharashtra"
            className={styles.filterInput}
          />
        </FormFieldFrame>
        <DateRangeFields
          from={createdFrom}
          to={createdTo}
          fromLabel="Created from"
          toLabel="Created to"
          onFromChange={onCreatedFromChange}
          onToChange={onCreatedToChange}
          fromId="admin-vendors-filter-from"
          toId="admin-vendors-filter-to"
          layout="inline"
        />
        {children}
      </div>
    </div>
  );
}
