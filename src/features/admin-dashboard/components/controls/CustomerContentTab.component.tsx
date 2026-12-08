"use client";

import { MessageSquare, MessageSquareOff } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { useCustomerContentList } from "../../hooks/controls/useCustomerContentList.hook";
import { useModerateContent } from "../../hooks/controls/useModerateContent.hook";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { customerContentStyles as styles } from "../../styles/controls/customerContent.styles";
import type { CustomerContentKind } from "../../types/controls/customerControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";
import { AdminPager } from "./AdminPager.component";
import { AdminSectionCard } from "./AdminSectionCard.component";
import { CustomerContentItemRow } from "./CustomerContentItemRow.component";
import { CustomerContentToolbar } from "./CustomerContentToolbar.component";

const copy = adminCustomerControlsLabels.moderation;
const ACTIONS = [
  { value: "HIDE", label: copy.hide },
  { value: "UNVERIFY", label: copy.unverify },
  { value: "DELETE", label: copy.remove },
];
const SCOPES = [
  { value: "ALL", label: copy.scopeAll },
  { value: "REVIEWS", label: copy.scopeReviews },
  { value: "QNA", label: copy.scopeQna },
];

function emptyCopy(kind: CustomerContentKind, hasStatus: boolean): string {
  if (hasStatus) return copy.emptyFiltered;
  if (kind === "REVIEWS") return copy.emptyReviews;
  if (kind === "QUESTIONS") return copy.emptyQuestions;
  return copy.emptyAnswers;
}

interface CustomerContentTabProps {
  userId: string;
  name: string;
  readOnly: boolean;
}

/** Everything the customer posted (reviews, questions, answers) with individual and bulk moderation. */
export function CustomerContentTab({
  userId,
  name,
  readOnly,
}: CustomerContentTabProps) {
  const list = useCustomerContentList(userId);
  const action = useModerateContent(userId);
  const counts = list.counts.data;
  const pageData = list.itemsQuery.data;
  const items = pageData?.items ?? [];
  const totalPages = pageData?.totalPages ?? 1;

  const countByKind: Record<CustomerContentKind, number> = {
    REVIEWS: counts?.reviews ?? 0,
    QUESTIONS: counts?.questions ?? 0,
    ANSWERS: counts?.answers ?? 0,
  };

  const moderateAction =
    readOnly || !counts ? null : (
      <AdminConfirmAction
        inline
        label={copy.action}
        icon={MessageSquareOff}
        dialogVariant="warning"
        tone="neutral"
        title={formatLabel(copy.actionTitle, { name })}
        description={formatLabel(copy.actionBody, {
          counts: formatLabel(copy.counts, { ...counts }),
        })}
        requireReason
        reasonLabel={copy.reason}
        reasonLimits={ADMIN_REASON_LIMITS}
        onOpen={action.reset}
        onConfirm={action.submit}
      >
        <AdminOptionSelect
          id={`moderate-action-${userId}`}
          label={copy.chooseAction}
          value={action.action}
          options={ACTIONS}
          onChange={action.changeAction}
        />
        <AdminOptionSelect
          id={`moderate-scope-${userId}`}
          label={copy.scope}
          value={action.scope}
          options={SCOPES}
          onChange={action.changeScope}
        />
      </AdminConfirmAction>
    );

  return (
    <AdminSectionCard
      id={`content-${userId}`}
      title={copy.title}
      icon={MessageSquare}
      hint={copy.hint}
      actions={moderateAction}
      error={list.counts.error ?? list.itemsQuery.error}
      errorFallback={copy.loadFailed}
      onRetry={list.reload}
    >
      {counts ? (
        <CustomerContentToolbar
          kind={list.kind}
          status={list.status}
          counts={countByKind}
          onKindChange={list.changeKind}
          onStatusChange={list.changeStatus}
        />
      ) : (
        <Skeleton className={panel.skeletonMd} />
      )}

      {list.itemsQuery.isPending ? (
        <div className={styles.skeletonList}>
          <Skeleton className={styles.skeletonCard} />
          <Skeleton className={styles.skeletonCard} />
          <Skeleton className={styles.skeletonCard} />
        </div>
      ) : items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <MessageSquare className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>
            {emptyCopy(list.kind, Boolean(list.status))}
          </p>
        </div>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <CustomerContentItemRow
              key={item.id}
              item={item}
              readOnly={readOnly}
              onReload={list.reload}
            />
          ))}
        </ul>
      )}

      <AdminPager
        page={list.page}
        totalPages={totalPages}
        onPrevious={list.previousPage}
        onNext={list.nextPage}
        disabled={list.itemsQuery.isFetching}
      />
    </AdminSectionCard>
  );
}
