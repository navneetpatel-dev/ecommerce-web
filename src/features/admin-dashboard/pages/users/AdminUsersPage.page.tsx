"use client";

import { Plus, UserPlus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminListControlFilters } from "../../components/controls/AdminListControlFilters.component";
import { AdminUsersFilters } from "../../components/users/AdminUsersFilters.component";
import { AdminCreateUserDialog } from "../../components/users/AdminCreateUserDialog/AdminCreateUserDialog.component";
import { useAdminUsersPage } from "../../hooks/users/useAdminUsersPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminUsersPage() {
  const page = useAdminUsersPage();

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{page.title}</h1>
        <Button
          type="button"
          onClick={page.openCreateDialog}
          className={styles.createButton}
        >
          <Plus className={styles.createIconMobile} aria-hidden />
          <UserPlus className={styles.createIconDesktop} aria-hidden />
          <span className={styles.createLabelMobile}>Create</span>
          <span className={styles.createLabelDesktop}>Create User</span>
        </Button>
      </header>

      <AdminUsersFilters {...page.filters} />
      <AdminListControlFilters
        kind="user"
        tag={page.controlFilters.tag}
        restricted={page.controlFilters.restricted}
        onTagChange={page.controlFilters.onTagChange}
        onRestrictedChange={page.controlFilters.onRestrictedChange}
      />

      <AdminDataPage
        detailPresentation="user"
        key={page.refreshNonce}
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        hideTitle
        fetchRowDetail={page.fetchDetail}
        onRowClick={page.onRowClick}
        exportActions={page.exportActions}
        selectable={page.selectable}
        bulkActions={page.bulkActions}
      />

      {page.createDialogOpen && (
        <AdminCreateUserDialog
          open={page.createDialogOpen}
          onOpenChange={page.setCreateDialogOpen}
          onCreated={page.handleUserCreated}
        />
      )}
    </div>
  );
}
