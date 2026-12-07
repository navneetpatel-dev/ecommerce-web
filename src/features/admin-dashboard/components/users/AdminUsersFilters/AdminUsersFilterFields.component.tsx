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
import {
  UserRoleOptionsList,
  ALL_ROLES_VALUE,
} from "./UserRoleOptionsList.component";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

const ACCOUNT_TYPE_OPTIONS = [
  { value: "unlinked", label: "Customers & Staff" },
  { value: "vendor_linked", label: "Vendor Linked" },
] as const;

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
  roleId: string;
  accountType: string;
  emailVerified: string;
  emailMarketingConsent: string;
  createdFrom: string;
  createdTo: string;
  roles: { id: string; name: string }[];
  onStatusChange: (value: string) => void;
  onRoleIdChange: (value: string) => void;
  onAccountTypeChange: (value: string) => void;
  onEmailVerifiedChange: (value: string) => void;
  onMarketingConsentChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  children?: ReactNode;
}

export function AdminUsersFilterFields({
  status,
  roleId,
  accountType,
  emailVerified,
  emailMarketingConsent,
  createdFrom,
  createdTo,
  roles,
  onStatusChange,
  onRoleIdChange,
  onAccountTypeChange,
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

        <FormFieldFrame
          label={adminUsersFiltersLabels.usersRole}
          htmlFor="admin-users-filter-role"
        >
          <Select
            value={roleId || ALL_ROLES_VALUE}
            onValueChange={onRoleIdChange}
          >
            <SelectTrigger
              id="admin-users-filter-role"
              className={styles.filterSelectTrigger}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <UserRoleOptionsList roles={roles} />
            </SelectContent>
          </Select>
        </FormFieldFrame>

        <AdminSelectFilterField
          id="admin-users-filter-account-type"
          label="Account Type"
          value={accountType}
          allLabel="All Accounts"
          options={ACCOUNT_TYPE_OPTIONS}
          onChange={onAccountTypeChange}
        />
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
