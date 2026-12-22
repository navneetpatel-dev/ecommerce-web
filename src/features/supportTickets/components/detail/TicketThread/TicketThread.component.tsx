"use client";

import { LABELS } from "@/shared/constants/labels";
import type { SupportTicket } from "../../../api/list/supportTickets.api";
import { TicketConversation } from "./TicketConversation.component";
import { TicketDetailsPanel } from "./TicketDetailsPanel.component";
import {
  TicketRatingError,
  TicketRatingSection,
  TicketRatedBanner,
} from "./TicketRatingSection.component";
import {
  TicketReplyBlockedNotice,
  TicketReplyComposer,
} from "./TicketReplyComposer.component";
import { TicketThreadHeader } from "./TicketThreadHeader.component";
import { useTicketThreadState } from "../../../hooks/detail/useTicketThreadState.hook";
import { ticketThreadStyles } from "../../../styles/detail/ticketThread.styles";
import type { RoleMode } from "../../../utils/detail/ticketThreadShared";

type Props = {
  ticket: SupportTicket;
  mode: RoleMode;
};

export function TicketThread({ ticket, mode }: Props) {
  const state = useTicketThreadState(ticket, mode);
  const {
    ratePending,
    currentUserId,
    messagesQuery,
    messages,
    virtualizer,
    messagesParentRef,
    body,
    setBody,
    attachments,
    uploading,
    setUploading,
    setAttachments,
    assigneeId,
    setAssigneeId,
    priority,
    setPriority,
    rating,
    setRating,
    error,
    actionError,
    ratingError,
    existingImageCount,
    existingVideoCount,
    useVirtual,
    canManage,
    isReporter,
    canClose,
    canReopen,
    canRate,
    replyBlocked,
    replyClosed,
    showResolve,
    onSendReply,
    onSendReplyAsVendor,
    onLoadEarlier,
    onRateSubmit,
    onResolve,
    onReopen,
    onClose,
    onReassign,
    onSavePriority,
    onEscalate,
    resolve,
    reopen,
    close,
    reassign,
    updatePriority,
    escalate,
    reply,
  } = state;

  const blockedNoticeText = replyClosed
    ? canReopen
      ? LABELS.ticketClosedCanReopenNotice
      : LABELS.ticketClosedNotice
    : isReporter
      ? LABELS.ticketMustReopenToReplyCustomer
      : LABELS.ticketMustReopenToReplyStaff;

  return (
    <div className={ticketThreadStyles.root}>
      <TicketThreadHeader ticket={ticket} mode={mode} />

      <div className={ticketThreadStyles.grid}>
        <div className={ticketThreadStyles.mainCol}>
          <TicketConversation
            messages={messages}
            currentUserId={currentUserId}
            isLoading={messagesQuery.isLoading}
            hasNextPage={messagesQuery.hasNextPage}
            isFetchingNextPage={messagesQuery.isFetchingNextPage}
            useVirtual={useVirtual}
            virtualizer={virtualizer}
            messagesParentRef={messagesParentRef}
            onLoadEarlier={onLoadEarlier}
          />

          {replyBlocked ? (
            <TicketReplyBlockedNotice message={blockedNoticeText} />
          ) : (
            <TicketReplyComposer
              ticketId={ticket.id}
              body={body}
              onBodyChange={setBody}
              attachments={attachments}
              onAttachmentsChange={setAttachments}
              onUploadingChange={setUploading}
              replyPending={reply.isPending || uploading}
              existingImageCount={existingImageCount}
              existingVideoCount={existingVideoCount}
              error={error}
              onSend={onSendReply}
              onSendAsVendor={onSendReplyAsVendor}
            />
          )}

          {canRate && canManage && ticket.sellerIsReporter ? (
            <p>Record the rating provided by the seller.</p>
          ) : null}
          {canRate ? (
            <TicketRatingSection
              rating={rating}
              onRatingChange={setRating}
              ratePending={ratePending}
              onSubmit={onRateSubmit}
            />
          ) : null}

          {ratingError ? <TicketRatingError message={ratingError} /> : null}

          {ticket.customerSatisfactionRating != null ? (
            <TicketRatedBanner rating={ticket.customerSatisfactionRating} />
          ) : null}
        </div>

        <aside className={ticketThreadStyles.aside}>
          <section className={ticketThreadStyles.panelCard}>
            <div aria-hidden className={ticketThreadStyles.accentBar} />
            <TicketDetailsPanel
              ticket={ticket}
              mode={mode}
              showResolve={showResolve}
              canReopen={canReopen}
              canManage={canManage}
              canClose={canClose}
              resolvePending={resolve.isPending}
              reopenPending={reopen.isPending}
              closePending={close.isPending}
              onResolve={onResolve}
              onReopen={onReopen}
              onClose={onClose}
              assigneeId={assigneeId}
              onAssigneeChange={setAssigneeId}
              reassignPending={reassign.isPending}
              onReassign={onReassign}
              priority={priority}
              onPriorityChange={setPriority}
              priorityPending={updatePriority.isPending}
              onSavePriority={onSavePriority}
              escalatePending={escalate.isPending}
              onEscalate={onEscalate}
              actionError={actionError}
            />
          </section>
        </aside>
      </div>
    </div>
  );
}
