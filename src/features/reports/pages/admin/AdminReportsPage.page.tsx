import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { ADMIN_REPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { ReportsWorkspace } from "../../components/filters/ReportsWorkspace.component";

export function AdminReportsPage() {
  return (
    <RequirePermission permission={ADMIN_REPORT_ACCESS}>
      <ReportsWorkspace />
    </RequirePermission>
  );
}
