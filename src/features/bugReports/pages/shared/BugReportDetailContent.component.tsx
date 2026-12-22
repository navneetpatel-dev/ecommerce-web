"use client";
import { VisuallyHiddenHeading } from "@/shared/components/a11y/VisuallyHiddenHeading.component";
import { PATHS } from "@/shared/constants/paths/paths";

import { useParams } from "next/navigation";
import { DetailQuerySkeleton } from "@/shared/components/Skeletons/DetailQuerySkeleton.component";
import { LABELS } from "@/shared/constants/labels";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { resolveQueryDetailState } from "@/shared/utils/resolveQueryDetailState";
import { useBugReport } from "../../api/list/bugReports.queries";
import { BugReportDetail } from "../../components/detail/BugReportDetail.component";
import { bugReportsPagesStyles } from "../customer/bugReportsPages.styles";

export function BugReportDetailContent({
  mode,
}: {
  mode: "admin" | "reporter";
}) {
  const params = useParams<{ id: string }>();
  const reportId = params.id;
  const query = useBugReport(reportId);
  const { data, isLoading, isEmpty, error } = resolveQueryDetailState(query, {
    enabled: Boolean(reportId),
  });

  const heading =
    mode === "reporter" ? (
      <VisuallyHiddenHeading>{LABELS.bugDetailHeading}</VisuallyHiddenHeading>
    ) : null;
  if (isLoading)
    return (
      <>
        {heading}
        <DetailQuerySkeleton
          className={bugReportsPagesStyles.detailSkeletonMargin}
        />
      </>
    );
  if (isEmpty) {
    return (
      <>
        {heading}
        <div className={bugReportsPagesStyles.errorBox}>
          <QueryErrorAlert
            error={error}
            fallback={LABELS.bugCouldNotLoadDetail}
            onRetry={query.refetch}
          />
        </div>
      </>
    );
  }

  return (
    <BugReportDetail
      report={data!}
      mode={mode}
      backHref={mode === "reporter" ? PATHS.vendor.bugReports : undefined}
    />
  );
}
