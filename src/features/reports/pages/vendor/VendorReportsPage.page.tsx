import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { ReportsWorkspace } from "../../components/filters/ReportsWorkspace.component";

export function VendorReportsPage() {
  return (
    <RequirePermission
      permission={[
        PERMISSIONS.PAYOUT_VIEW,
        PERMISSIONS.SUBORDER_MANAGE,
        PERMISSIONS.PRODUCT_UPDATE,
      ]}
    >
      <ReportsWorkspace preferAudience="vendor" />
    </RequirePermission>
  );
}
