"use client";

import { useState } from "react";
import { History, Mail, RotateCcw } from "lucide-react";
import {
  giftCardsApi,
  type GiftCardTimelineEvent,
  type GiftCardView,
} from "@/features/giftCards";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { DeactivateGiftCardAction } from "./DeactivateGiftCardAction.component";
import { ExtendGiftCardExpiryAction } from "./ExtendGiftCardExpiryAction.component";

interface GiftCardLifecycleActionsProps {
  card: GiftCardView;
  onDeactivate: (
    id: string,
    reason?: string,
    refund?: boolean,
  ) => Promise<void>;
  onRetryRefund: (id: string) => Promise<void>;
  onResend: (
    id: string,
    recipientEmail?: string,
    reason?: string,
  ) => Promise<void>;
  onExtendExpiry: (
    id: string,
    expiresAt: string,
    reason: string,
  ) => Promise<void>;
}

export function GiftCardLifecycleActions({
  card,
  onDeactivate,
  onRetryRefund,
  onResend,
  onExtendExpiry,
}: GiftCardLifecycleActionsProps) {
  const [resendEmail, setResendEmail] = useState(card.recipientEmail);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [timelineLoading, setTimelineLoading] = useState(false);
  const [timelineError, setTimelineError] = useState<string | null>(null);
  const [timelineEvents, setTimelineEvents] = useState<GiftCardTimelineEvent[]>(
    [],
  );

  const openTimeline = async () => {
    setTimelineOpen(true);
    setTimelineLoading(true);
    setTimelineError(null);
    try {
      const events = await giftCardsApi.adminTimeline(card.id);
      setTimelineEvents(events);
    } catch (err) {
      setTimelineError(getApiErrorMessage(err, LABELS.genericActionFailed));
    } finally {
      setTimelineLoading(false);
    }
  };

  const canExtend =
    (card.status === "ACTIVE" || card.status === "EXPIRED") &&
    card.paid !== false &&
    !card.redeemedAt;

  const canRetryRefund =
    card.status === "CANCELLED" && card.refundStatus === "FAILED";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {card.status === "ACTIVE" ? (
        <AdminConfirmAction
          label="Resend"
          icon={Mail}
          dialogVariant="info"
          tone="neutral"
          title={`Resend gift card ${card.code}`}
          description="Send the gift card email again, or update the recipient email before resending."
          confirmLabel="Resend email"
          reasonLabel="Reason (optional)"
          reasonHint="e.g. Customer reported typo in recipient email"
          onOpen={() => setResendEmail(card.recipientEmail)}
          onConfirm={(reason) =>
            onResend(card.id, resendEmail.trim() || undefined, reason)
          }
        >
          <FormFieldFrame
            label="Recipient email"
            htmlFor={`gc-resend-${card.id}`}
          >
            <Input
              id={`gc-resend-${card.id}`}
              type="email"
              value={resendEmail}
              onChange={(e) => setResendEmail(e.target.value)}
            />
          </FormFieldFrame>
        </AdminConfirmAction>
      ) : null}

      {canExtend && card.expiresAt ? (
        <ExtendGiftCardExpiryAction
          cardId={card.id}
          code={card.code}
          expiresAt={card.expiresAt}
          onExtend={onExtendExpiry}
        />
      ) : null}

      <DeactivateGiftCardAction card={card} onDeactivate={onDeactivate} />

      {canRetryRefund ? (
        <AdminConfirmAction
          label="Retry refund"
          icon={RotateCcw}
          dialogVariant="warning"
          tone="edit"
          title={`Retry Razorpay refund for ${card.code}`}
          description="Attempt the Razorpay refund again for this cancelled gift card."
          confirmLabel="Retry refund"
          onConfirm={() => onRetryRefund(card.id)}
        />
      ) : null}

      <RowActionButton
        label="Timeline"
        icon={History}
        onClick={() => void openTimeline()}
      />

      <StatusDialog
        open={timelineOpen}
        onOpenChange={setTimelineOpen}
        title={`Activity timeline · ${card.code}`}
        description="Audit history and lifecycle events for this gift card."
        variant="info"
        icon={History}
        size="wide"
        secondaryAction={{
          label: LABELS.close,
          onClick: () => setTimelineOpen(false),
        }}
      >
        <div className="space-y-3 py-2 max-h-80 overflow-y-auto">
          {timelineLoading ? (
            <p className="text-body-sm text-muted-foreground">
              {LABELS.loading}
            </p>
          ) : timelineError ? (
            <p role="alert" className="text-body-sm text-destructive">
              {timelineError}
            </p>
          ) : timelineEvents.length === 0 ? (
            <p className="text-body-sm text-muted-foreground">
              No audit events recorded yet.
            </p>
          ) : (
            timelineEvents.map((ev) => (
              <div
                key={ev.id}
                className="rounded-md border border-border/70 bg-muted/20 p-3 text-body-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-foreground">
                    {ev.action.replace(/_/g, " ")}
                  </span>
                  <span className="text-caption text-muted-foreground">
                    {formatDate(ev.timestamp)}
                  </span>
                </div>
                {ev.actor ? (
                  <p className="text-caption text-muted-foreground mt-0.5">
                    By {ev.actor.name || ev.actor.email} ({ev.actor.email})
                  </p>
                ) : null}
                {Object.keys(ev.metadata).length > 0 ? (
                  <p className="text-caption text-muted-foreground mt-1 break-all">
                    {Object.entries(ev.metadata)
                      .map(([k, v]) => `${k}: ${String(v)}`)
                      .join(" · ")}
                  </p>
                ) : null}
              </div>
            ))
          )}
        </div>
      </StatusDialog>
    </div>
  );
}
