"use client";

import { useState } from "react";
import {
  SUPPORT_TICKET_STATUS,
  type SupportTicketPriority,
} from "@/shared/constants/statuses";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { usePublicSettings } from "@/shared/hooks/usePublicSettings.hook";
import type { SupportTicket } from "../../api/list/supportTickets.api";
import type { UploadedMediaAttachment } from "../../components/form/TicketAttachmentUploader/index";
import {
  useTicketActions,
  useTicketRating,
  useTicketReply,
} from "./useTicketActions.hook";
import { useTicketMessages } from "./useTicketMessages.hook";
import {
  isWithinReopenWindow,
  type RoleMode,
} from "../../utils/detail/ticketThreadShared";

/**
 * Composes the ticket-thread concerns: messages thread, mutations, composer
 * and rating state, plus derived permission/visibility flags (Rule 3).
 */
export function useTicketThreadState(ticket: SupportTicket, mode: RoleMode) {
  const { hasPermission } = usePermissions();
  const currentUserId = useAuthStore((s) => s.currentUser?.id);
  const { data: publicSettings } = usePublicSettings();
  const thread = useTicketMessages(ticket.id);
  const actions = useTicketActions(ticket.id);
  const [uploading, setUploading] = useState(false);
  const [attachments, setAttachments] = useState<UploadedMediaAttachment[]>([]);
  const [assigneeId, setAssigneeId] = useState(ticket.assignedToId ?? "");
  const [priority, setPriority] = useState<SupportTicketPriority>(
    ticket.priority,
  );
  const replyState = useTicketReply(
    ticket.id,
    actions.reply,
    thread.scrollToBottom,
  );
  const ratingState = useTicketRating(actions.rate);

  // Re-sync assignee/priority from the ticket during render when they change
  // (React's "adjust state on prop change" pattern; no sync-in-effect).
  const ticketSyncKey = `${ticket.assignedToId ?? ""}|${ticket.priority}`;
  const [syncedTicketKey, setSyncedTicketKey] = useState<string | null>(null);
  if (ticketSyncKey !== syncedTicketKey) {
    setSyncedTicketKey(ticketSyncKey);
    setAssigneeId(ticket.assignedToId ?? "");
    setPriority(ticket.priority);
  }

  const [mountedAt] = useState(() => Date.now());
  const withinReopenWindow = isWithinReopenWindow(
    ticket.resolvedAt ?? ticket.closedAt,
    mountedAt,
    publicSettings?.ticketReopenWindowDays ?? 7,
  );

  const canManage =
    mode === "admin" && hasPermission(PERMISSIONS.TICKET_MANAGE);
  const isReporter = currentUserId === ticket.customerId;
  const mayActForReporter =
    isReporter || Boolean(canManage && ticket.sellerIsReporter);
  const replyClosed = ticket.status === SUPPORT_TICKET_STATUS.CLOSED;
  const replyNeedsReopen = ticket.status === SUPPORT_TICKET_STATUS.RESOLVED;
  const canReopen =
    mayActForReporter &&
    withinReopenWindow &&
    (replyClosed || replyNeedsReopen);
  const canRate =
    mayActForReporter &&
    ticket.customerSatisfactionRating == null &&
    (replyNeedsReopen || (replyClosed && Boolean(ticket.resolvedAt)));
  const canClose = !replyClosed && (canManage || isReporter);
  const replyBlocked = replyClosed || replyNeedsReopen;
  const showResolve =
    ticket.status === SUPPORT_TICKET_STATUS.OPEN ||
    ticket.status === SUPPORT_TICKET_STATUS.IN_PROGRESS ||
    ticket.status === SUPPORT_TICKET_STATUS.REOPENED;

  const sendReply = async (asVendor = false) => {
    if (uploading) return;
    const sent = await replyState.onSend(attachments, replyBlocked, asVendor);
    if (sent) setAttachments([]);
  };

  const actionHandler = (run: () => Promise<unknown>, message: string) => () =>
    void actions.runAction(run, message);

  return {
    currentUserId,
    ratePending: actions.rate.isPending,
    ...thread,
    ...actions,
    ...replyState,
    attachments,
    uploading,
    setUploading,
    setAttachments,
    assigneeId,
    setAssigneeId,
    priority,
    setPriority,
    ...ratingState,
    existingImageCount: ticket.imageAttachmentCount ?? 0,
    existingVideoCount: ticket.videoAttachmentCount ?? 0,
    canManage,
    isReporter,
    canClose,
    canReopen,
    canRate,
    replyBlocked,
    replyClosed,
    showResolve,
    onSendReply: () => sendReply(),
    onSendReplyAsVendor:
      canManage && ticket.relatedVendorId ? () => sendReply(true) : undefined,
    onResolve: actionHandler(
      () => actions.resolve.mutateAsync(),
      LABELS.ticketCouldNotResolve,
    ),
    onReopen: actionHandler(
      () => actions.reopen.mutateAsync(),
      LABELS.ticketCouldNotReopen,
    ),
    onClose: actionHandler(
      () => actions.close.mutateAsync(),
      LABELS.ticketCouldNotClose,
    ),
    onReassign: actionHandler(
      () => actions.reassign.mutateAsync(assigneeId.trim()),
      LABELS.ticketCouldNotReassign,
    ),
    onSavePriority: actionHandler(
      () => actions.updatePriority.mutateAsync(priority),
      LABELS.ticketCouldNotUpdatePriority,
    ),
    onEscalate: actionHandler(
      () => actions.escalate.mutateAsync(),
      LABELS.ticketCouldNotEscalate,
    ),
  };
}
