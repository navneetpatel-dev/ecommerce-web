"use client";

import { useState } from "react";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminOrdersFilters } from "../../components/orders/AdminOrdersFilters.component";
import { AdminOrderDetailDrawer } from "../../components/orders/AdminOrderDetailDrawer.component";
import { useAdminOrdersPage } from "../../hooks/orders/useAdminOrdersPage";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import type { Order } from "@/shared/api/types";
import {
  formatOrderTableCreatedAt,
  formatOrderTablePaymentMethod,
  orderDateColumn,
} from "@/shared/utils/orders/orderTableLabels";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

const orderColumnPresentation = {
  createdAt: orderDateColumn,
  status: { exportValue: (row: AdminDataRow) => String(row.status ?? "") },
  paymentStatus: {
    exportValue: (row: AdminDataRow) => String(row.paymentStatus ?? ""),
  },
};

const orderCells = {
  paymentMethod: (row: AdminDataRow) =>
    formatOrderTablePaymentMethod(row.paymentMethod),
  createdAt: (row: AdminDataRow) => formatOrderTableCreatedAt(row.createdAt),
};

export function AdminOrdersPage() {
  const page = useAdminOrdersPage();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleRowClick = (row: AdminDataRow) => {
    setSelectedOrder(row as unknown as Order);
  };

  const handleCloseDrawer = () => {
    setSelectedOrder(null);
  };

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{page.title}</h1>
      </header>
      <AdminOrdersFilters {...page.filters} />
      <AdminDataPage
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        columnPresentation={orderColumnPresentation}
        cellOverrides={orderCells}
        hideTitle
        onRowClick={handleRowClick}
        fetchRowDetail={page.fetchDetail}
      />
      {selectedOrder ? (
        <AdminOrderDetailDrawer
          order={selectedOrder}
          onClose={handleCloseDrawer}
        />
      ) : null}
    </div>
  );
}
