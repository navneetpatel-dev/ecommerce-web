"use client";

import { UserPlus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminUsersFilters } from "../../components/users/AdminUsersFilters.component";
import { AdminCreateUserDialog } from "../../components/users/AdminCreateUserDialog/AdminCreateUserDialog.component";
import { adminCreateUserDialogStyles } from "../../components/users/AdminCreateUserDialog/AdminCreateUserDialog.styles";
import { useAdminUsersPage } from "../../hooks/users/useAdminUsersPage";
import { adminPagesStyles } from "../shared/adminPages.styles";

export function AdminUsersPage() {
  const page = useAdminUsersPage();

  return (
    <div className={adminPagesStyles.stack6}>
      <div className={adminCreateUserDialogStyles.headerActions}>
        <Button type="button" onClick={page.openCreateDialog}>
          <UserPlus size={16} aria-hidden />
          Create User
        </Button>
      </div>
      <AdminUsersFilters {...page.filters} />
      <AdminDataPage
        key={page.refreshNonce}
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        fetchRowDetail={page.fetchDetail}
      />
      <AdminCreateUserDialog
        open={page.createDialogOpen}
        onOpenChange={page.setCreateDialogOpen}
        onCreated={page.handleUserCreated}
      />
    </div>
  );
}
