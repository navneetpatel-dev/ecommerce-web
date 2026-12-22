import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_REPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { ReportsWorkspace } from "../../components/filters/ReportsWorkspace.component";

export function VendorReportsPage() {
  return (
    <RequirePermission permission={VENDOR_REPORT_ACCESS}>
      <ReportsWorkspace preferAudience="vendor" />
    </RequirePermission>
  );
}
