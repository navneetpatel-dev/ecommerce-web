"use client";

import type { ChangeEventHandler } from "react";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { adminUsersFiltersLabels } from "@/shared/constants/labels/adminUsersFilters";
import { ALL_STATUSES_VALUE } from "./UserStatusOptionsList.component";
import { ALL_ROLES_VALUE } from "./UserRoleOptionsList.component";
import { useAdminUsersFiltersHandlers } from "../../../hooks/users/useAdminUsersFiltersHandlers.hook";
import { AdminListControlFilters } from "../../controls/AdminListControlFilters.component";
import { AdminUsersFilterFields } from "./AdminUsersFilterFields.component";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

export type AdminUsersControlFilters = {
  tag: string;
  restricted: string;
  onTagChange: (value: string) => void;
  onRestrictedChange: (value: string) => void;
};

export type AdminUsersFiltersProps = {
  search: string;
  status: string;
  roleId: string;
  accountType: string;
  emailVerified: string;
  emailMarketingConsent: string;
  createdFrom: string;
  createdTo: string;
  roles: { id: string; name: string }[];
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onRoleIdChange: (value: string) => void;
  onAccountTypeChange: (value: string) => void;
  onEmailVerifiedChange: (value: string) => void;
  onMarketingConsentChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  onClear: () => void;
  controlFilters?: AdminUsersControlFilters;
  desktopOpen: boolean;
  mobileSheetOpen: boolean;
  handleSearchInputChange: ChangeEventHandler<HTMLInputElement>;
  handleSearchClear: () => void;
  handleToggleDesktop: () => void;
  handleOpenMobileSheet: () => void;
  handleCloseMobileSheet: () => void;
};

export function AdminUsersFilters({
  search,
  status,
  roleId,
  accountType,
  emailVerified,
  emailMarketingConsent,
  createdFrom,
  createdTo,
  roles,
  onSearchChange,
  onStatusChange,
  onRoleIdChange,
  onAccountTypeChange,
  onEmailVerifiedChange,
  onMarketingConsentChange,
  onCreatedFromChange,
  onCreatedToChange,
  onClear,
  controlFilters,
  desktopOpen,
  mobileSheetOpen,
  handleSearchInputChange,
  handleSearchClear,
  handleToggleDesktop,
  handleOpenMobileSheet,
  handleCloseMobileSheet,
}: AdminUsersFiltersProps) {
  const { handleStatusChange, handleRoleIdChange } =
    useAdminUsersFiltersHandlers({
      onSearchChange,
      onStatusChange,
      onRoleIdChange,
      onAccountTypeChange,
      onEmailVerifiedChange,
      onMarketingConsentChange,
    });

  const activeFilterCount =
    (status && status !== ALL_STATUSES_VALUE ? 1 : 0) +
    (roleId && roleId !== ALL_ROLES_VALUE ? 1 : 0) +
    (accountType ? 1 : 0) +
    (emailVerified ? 1 : 0) +
    (emailMarketingConsent ? 1 : 0) +
    (createdFrom ? 1 : 0) +
    (createdTo ? 1 : 0) +
    (controlFilters?.tag ? 1 : 0) +
    (controlFilters?.restricted ? 1 : 0);

  const handleClear = () => {
    onClear();
    controlFilters?.onTagChange("");
    controlFilters?.onRestrictedChange("");
  };

  const searchBar = (
    <ResponsiveSearchBar
      id="admin-users-filter-search"
      value={search}
      placeholder={adminUsersFiltersLabels.usersSearchPlaceholder}
      onChange={handleSearchInputChange}
      onClear={handleSearchClear}
      onOpenMobileFilters={handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.pageStack}>
      <ResponsiveFiltersPanel
        title={adminUsersFiltersLabels.usersFilters}
        activeFilterCount={activeFilterCount}
        desktopOpen={desktopOpen}
        mobileSheetOpen={mobileSheetOpen}
        onToggleDesktop={handleToggleDesktop}
        onCloseMobileSheet={handleCloseMobileSheet}
        onClear={handleClear}
        searchBar={searchBar}
      >
        <AdminUsersFilterFields
          status={status}
          roleId={roleId}
          accountType={accountType}
          emailVerified={emailVerified}
          emailMarketingConsent={emailMarketingConsent}
          createdFrom={createdFrom}
          createdTo={createdTo}
          roles={roles}
          onStatusChange={handleStatusChange}
          onRoleIdChange={handleRoleIdChange}
          onAccountTypeChange={onAccountTypeChange}
          onEmailVerifiedChange={onEmailVerifiedChange}
          onMarketingConsentChange={onMarketingConsentChange}
          onCreatedFromChange={onCreatedFromChange}
          onCreatedToChange={onCreatedToChange}
        >
          {controlFilters ? (
            <AdminListControlFilters
              kind="user"
              tag={controlFilters.tag}
              restricted={controlFilters.restricted}
              onTagChange={controlFilters.onTagChange}
              onRestrictedChange={controlFilters.onRestrictedChange}
            />
          ) : null}
        </AdminUsersFilterFields>
      </ResponsiveFiltersPanel>
    </div>
  );
}
