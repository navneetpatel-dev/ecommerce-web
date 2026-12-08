"use client";

import { MessageSquare, MessageSquareOff } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useContentCounts } from "../../api/controls/customerControls.queries";
import { useModerateContent } from "../../hooks/controls/useModerateContent.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";
import { AdminSectionCard } from "./AdminSectionCard.component";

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

interface CustomerContentTabProps {
  userId: string;
  name: string;
  readOnly: boolean;
}

/** Everything the customer posted (reviews, questions, answers), with one action to hide, un-verify or delete it all. */
export function CustomerContentTab({
  userId,
  name,
  readOnly,
}: CustomerContentTabProps) {
  const counts = useCustomerCounts(userId);
  const action = useModerateContent(userId);
  return (
    <AdminSectionCard
      id={`content-${userId}`}
      title={copy.title}
      icon={MessageSquare}
      hint={copy.hint}
      error={counts.error}
      errorFallback={copy.loadFailed}
      onRetry={counts.refetch}
    >
      {counts.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : (
        <p className={panel.lead}>
          {formatLabel(copy.counts, { ...counts.data })}
        </p>
      )}
      {readOnly || !counts.data ? null : (
        <div className={styles.actions}>
          <AdminConfirmAction
            inline
            label={copy.action}
            icon={MessageSquareOff}
            dialogVariant="warning"
            tone="neutral"
            title={formatLabel(copy.actionTitle, { name })}
            description={formatLabel(copy.actionBody, {
              counts: formatLabel(copy.counts, { ...counts.data }),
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
        </div>
      )}
    </AdminSectionCard>
  );
}

const useCustomerCounts = useContentCounts;
