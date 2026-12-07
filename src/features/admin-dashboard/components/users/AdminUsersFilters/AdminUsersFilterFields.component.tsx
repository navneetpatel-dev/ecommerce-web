"use client";

import type { ReactNode } from "react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { adminUsersFiltersLabels } from "@/shared/constants/labels/adminUsersFilters";
import { AdminSelectFilterField } from "../../shared/AdminSelectFilterField.component";
import {
  UserStatusOptionsList,
  ALL_STATUSES_VALUE,
} from "./UserStatusOptionsList.component";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

const VERIFICATION_OPTIONS = [
  { value: "true", label: "Verified" },
  { value: "false", label: "Unverified" },
] as const;

const MARKETING_OPTIONS = [
  { value: "true", label: "Opted In" },
  { value: "false", label: "Opted Out" },
] as const;

export interface AdminUsersFilterFieldsProps {
  status: string;
  emailVerified: string;
  emailMarketingConsent: string;
  createdFrom: string;
  createdTo: string;
  onStatusChange: (value: string) => void;
  onEmailVerifiedChange: (value: string) => void;
  onMarketingConsentChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  children?: ReactNode;
}

export function AdminUsersFilterFields({
  status,
  emailVerified,
  emailMarketingConsent,
  createdFrom,
  createdTo,
  onStatusChange,
  onEmailVerifiedChange,
  onMarketingConsentChange,
  onCreatedFromChange,
  onCreatedToChange,
  children,
}: AdminUsersFilterFieldsProps) {
  return (
    <div className={styles.filterPanelStack}>
      <div className={styles.filterGridThree}>
        <DateRangeFields
          from={createdFrom}
          to={createdTo}
          fromLabel="Created from"
          toLabel="Created to"
          onFromChange={onCreatedFromChange}
          onToChange={onCreatedToChange}
          fromId="admin-users-filter-from"
          toId="admin-users-filter-to"
          layout="inline"
        />
        <FormFieldFrame
          label={adminUsersFiltersLabels.usersStatus}
          htmlFor="admin-users-filter-status"
        >
          <Select
            value={status || ALL_STATUSES_VALUE}
            onValueChange={onStatusChange}
          >
            <SelectTrigger
              id="admin-users-filter-status"
              className={styles.filterSelectTrigger}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <UserStatusOptionsList />
            </SelectContent>
          </Select>
        </FormFieldFrame>

        <AdminSelectFilterField
          id="admin-users-filter-email-verified"
          label="Email Verification"
          value={emailVerified}
          allLabel="All"
          options={VERIFICATION_OPTIONS}
          onChange={onEmailVerifiedChange}
        />
        <AdminSelectFilterField
          id="admin-users-filter-marketing"
          label="Marketing Consent"
          value={emailMarketingConsent}
          allLabel="All"
          options={MARKETING_OPTIONS}
          onChange={onMarketingConsentChange}
        />
        {children}
      </div>
    </div>
  );
}
