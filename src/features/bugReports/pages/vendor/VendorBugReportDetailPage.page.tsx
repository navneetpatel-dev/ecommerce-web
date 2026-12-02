"use client";

import { useParams } from "next/navigation";
import { DetailQuerySkeleton } from "@/shared/components/Skeletons/DetailQuerySkeleton.component";
import { VisuallyHiddenHeading } from "@/shared/components/a11y/VisuallyHiddenHeading.component";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_SUPPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { PATHS } from "@/shared/constants/paths/paths";
import { resolveQueryDetailState } from "@/shared/utils/resolveQueryDetailState";
import { useBugReport } from "../../api/list/bugReports.queries";
import { BugReportDetail } from "../../components/detail/BugReportDetail.component";
import { bugReportsPagesStyles } from "../customer/bugReportsPages.styles";

export function VendorBugReportDetailPage() {
  const params = useParams<{ id: string }>();
  return (
    <RequirePermission permission={VENDOR_SUPPORT_ACCESS}>
      <VendorBugReportDetailContent id={params.id} />
    </RequirePermission>
  );
}

function VendorBugReportDetailContent({ id }: { id: string }) {
  const query = useBugReport(id);
  const { data, isLoading, isEmpty, error } = resolveQueryDetailState(query, {
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <>
        <VisuallyHiddenHeading>{LABELS.bugDetailHeading}</VisuallyHiddenHeading>
        <DetailQuerySkeleton
          className={bugReportsPagesStyles.detailSkeletonMargin}
        />
      </>
    );
  }

  if (isEmpty) {
    return (
      <div className={bugReportsPagesStyles.customerDetailErrorContainer}>
        <VisuallyHiddenHeading>{LABELS.bugDetailHeading}</VisuallyHiddenHeading>
        <div className={bugReportsPagesStyles.errorBox}>
          <QueryErrorAlert
            error={error}
            fallback={LABELS.bugCouldNotLoadDetail}
            onRetry={query.refetch}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={bugReportsPagesStyles.customerDetailRoot}>
      <div aria-hidden className={bugReportsPagesStyles.customerDetailGlow} />
      <div className={bugReportsPagesStyles.customerDetailContainer}>
        <BugReportDetail
          report={data!}
          mode="reporter"
          backHref={PATHS.vendor.bugReports}
        />
      </div>
    </div>
  );
}
