"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VendorQnaView } from "../../components/qna/VendorQnaView.component";
import { useVendorQnaPage } from "../../hooks/qna/useVendorQnaPage.hook";

export function VendorQnaPage({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  const {
    questions,
    isLoading,
    refresh,
    loadError,
    submitting,
    handleAnswer,
    handleUpdateAnswer,
    handleDeleteAnswer,
  } = useVendorQnaPage(targetVendorId);

  return (
    <RequirePermission
      permission={
        targetVendorId
          ? PERMISSIONS.REVIEW_MODERATE
          : PERMISSIONS.REVIEW_RESPOND
      }
    >
      <VendorQnaView
        questions={questions}
        isLoading={isLoading}
        onRefresh={refresh}
        embedded={Boolean(targetVendorId)}
        loadError={loadError}
        submitting={submitting}
        onAnswer={handleAnswer}
        onUpdateAnswer={handleUpdateAnswer}
        onDeleteAnswer={targetVendorId ? handleDeleteAnswer : undefined}
      />
    </RequirePermission>
  );
}
