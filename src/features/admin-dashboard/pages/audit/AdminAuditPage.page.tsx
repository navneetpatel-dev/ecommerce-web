"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminAuditFilters } from "../../components/audit/AdminAuditFilters.component";
import { useAdminAuditPage } from "../../hooks/audit/useAdminAuditPage.hook";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminAuditPage() {
  const page = useAdminAuditPage();
  return (
    <RequirePermission permission={PERMISSIONS.AUDIT_VIEW}>
      <div className={styles.pageStack}>
        <header className={styles.headerRow}>
          <h1 className={styles.title}>{page.title}</h1>
        </header>
        <AdminAuditFilters {...page.filters} />
        <AdminDataPage
          detailPresentation="audit"
          title={page.title}
          permission={page.permission}
          load={page.load}
          columnKeys={page.columnKeys}
          hideTitle
          fetchRowDetail={async (row) =>
            row as unknown as Record<string, unknown>
          }
        />
      </div>
    </RequirePermission>
  );
}
