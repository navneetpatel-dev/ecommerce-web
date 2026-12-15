"use client";

import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminReturnsFilters } from "../../components/returns/AdminReturnsFilters.component";
import { useAdminReturnsPage } from "../../hooks/returns/useAdminReturnsPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminReturnsPage() {
  const page = useAdminReturnsPage();

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{page.title}</h1>
      </header>
      <AdminReturnsFilters {...page.filters} />
      <AdminDataPage
        detailPresentation="return"
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        columnPresentation={page.columnPresentation}
        cellOverrides={page.cellOverrides}
        hideTitle
        fetchRowDetail={page.fetchDetail}
      />
    </div>
  );
}
