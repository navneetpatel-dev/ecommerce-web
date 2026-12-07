"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { adminUsersApi } from "../../api/users/users.api.hook";
import { AdminUserRowActions } from "../../components/users/AdminUserRowActions.component";
import { useAdminListControls } from "../controls/useAdminListControls.hook";
import { useAdminUsersFiltersState } from "./useAdminUsersFiltersState.hook";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";
import type { AdminListPageModel } from "../../types/shared/adminListPage.types";
import type { AdminUsersFiltersProps } from "../../components/users/AdminUsersFilters.component";

export type AdminUsersPageModel = AdminListPageModel & {
  filters: AdminUsersFiltersProps;
  controlFilters: ReturnType<typeof useAdminListControls>;
  createDialogOpen: boolean;
  refreshNonce: number;
  openCreateDialog: () => void;
  setCreateDialogOpen: (open: boolean) => void;
  handleUserCreated: () => void;
};

export function useAdminUsersPage(): AdminUsersPageModel {
  const currentUserId = useAuthStore((s) => s.currentUser?.id);
  const f = useAdminUsersFiltersState();
  const controls = useAdminListControls("user", {
    search: f.debouncedSearch || undefined,
    status: f.status || undefined,
    roleId: f.roleId || undefined,
    emailVerified: f.emailVerified || undefined,
    createdFrom: f.createdFrom || undefined,
    createdTo: f.createdTo || undefined,
  });

  const [roles, setRoles] = useState<{ id: string; name: string }[]>([]);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [refreshNonce, setRefreshNonce] = useState(0);

  useEffect(() => {
    adminUsersApi
      .listRoles()
      .then(setRoles)
      .catch(() => setRoles([]));
  }, []);

  const load = useCallback(
    ({ page, limit }: { page: number; limit: number }) =>
      adminUsersApi.list({
        page,
        limit,
        search: f.debouncedSearch || undefined,
        status: f.status || undefined,
        roleId: f.roleId || undefined,
        accountType:
          f.accountType === "unlinked" || f.accountType === "vendor_linked"
            ? f.accountType
            : undefined,
        emailVerified: f.emailVerified || undefined,
        emailMarketingConsent: f.emailMarketingConsent || undefined,
        createdFrom: f.createdFrom || undefined,
        createdTo: f.createdTo || undefined,
        ...controls.params,
      }),
    [
      f.debouncedSearch,
      f.status,
      f.roleId,
      f.accountType,
      f.emailVerified,
      f.emailMarketingConsent,
      f.createdFrom,
      f.createdTo,
      controls.params,
    ],
  );

  const openCreateDialog = () => setCreateDialogOpen(true);
  const handleUserCreated = () => setRefreshNonce((n) => n + 1);

  const actions = useCallback(
    (row: AdminDataRow, reload: () => void): ReactNode => (
      <AdminUserRowActions
        row={row}
        reload={reload}
        currentUserId={currentUserId}
      />
    ),
    [currentUserId],
  );

  const fetchDetail = useCallback(
    async (row: AdminDataRow) =>
      (await adminUsersApi.getById(String(row.id))) as unknown as Record<
        string,
        unknown
      >,
    [],
  );

  return {
    title: LABELS.users,
    permission: PERMISSIONS.USER_MANAGE,
    load,
    actions,
    fetchDetail,
    columnKeys: ["name", "email", "status", "role"],
    onRowClick: controls.onRowClick,
    exportActions: controls.exportActions,
    selectable: true,
    bulkActions: controls.bulkActions,
    controlFilters: controls,
    createDialogOpen,
    refreshNonce: refreshNonce + controls.refreshNonce,
    openCreateDialog,
    setCreateDialogOpen,
    handleUserCreated,
    filters: {
      roles,
      search: f.search,
      status: f.status,
      roleId: f.roleId,
      accountType: f.accountType,
      emailVerified: f.emailVerified,
      emailMarketingConsent: f.emailMarketingConsent,
      createdFrom: f.createdFrom,
      createdTo: f.createdTo,
      onSearchChange: f.onSearchChange,
      onStatusChange: f.onStatusChange,
      onRoleIdChange: f.onRoleIdChange,
      onAccountTypeChange: f.onAccountTypeChange,
      onEmailVerifiedChange: f.onEmailVerifiedChange,
      onMarketingConsentChange: f.onMarketingConsentChange,
      onCreatedFromChange: f.onCreatedFromChange,
      onCreatedToChange: f.onCreatedToChange,
      onClear: f.onClear,
      desktopOpen: f.desktopOpen,
      mobileSheetOpen: f.mobileSheetOpen,
      handleSearchInputChange: f.handleSearchInputChange,
      handleSearchClear: f.handleSearchClear,
      handleToggleDesktop: f.handleToggleDesktop,
      handleOpenMobileSheet: f.handleOpenMobileSheet,
      handleCloseMobileSheet: f.handleCloseMobileSheet,
    },
  };
}
