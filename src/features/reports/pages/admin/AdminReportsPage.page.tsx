import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { ReportsWorkspace } from "../../components/filters/ReportsWorkspace.component";

export function AdminReportsPage() {
  return (
    <RequirePermission
      permission={[
        PERMISSIONS.COMMISSION_VIEW,
        PERMISSIONS.ORDER_MANAGE,
        PERMISSIONS.PRODUCT_MANAGE,
        PERMISSIONS.CATEGORY_MANAGE,
        PERMISSIONS.PRODUCT_APPROVE,
        PERMISSIONS.REVIEW_MODERATE,
        PERMISSIONS.AUDIT_VIEW,
      ]}
    >
      <ReportsWorkspace />
    </RequirePermission>
  );
}
