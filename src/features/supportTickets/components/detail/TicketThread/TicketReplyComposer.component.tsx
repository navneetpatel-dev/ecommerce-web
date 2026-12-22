"use client";

import { type ChangeEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { FormError } from "@/shared/components/forms/FormError.component";
import { Textarea } from "@/shared/components/ui/textarea";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { Send } from "lucide-react";
import { TICKET_REPLY_MAX } from "../../../constants/form/fieldLimits";
import { TicketAttachmentUploader } from "../../form/TicketAttachmentUploader/index";
import type { UploadedMediaAttachment } from "../../form/TicketAttachmentUploader/index";
import { ticketThreadStyles } from "../../../styles/detail/ticketThread.styles";

interface TicketReplyComposerProps {
  ticketId: string;
  body: string;
  onBodyChange: (body: string) => void;
  attachments: UploadedMediaAttachment[];
  onUploadingChange: (uploading: boolean) => void;
  onAttachmentsChange: (attachments: UploadedMediaAttachment[]) => void;
  replyPending: boolean;
  existingImageCount: number;
  existingVideoCount: number;
  error: string | null;
  onSend: () => void;
  onSendAsVendor?: () => void;
}

export function TicketReplyBlockedNotice({ message }: { message: string }) {
  return (
    <div className={ticketThreadStyles.composerBlockedBox}>
      <p className={ticketThreadStyles.composerBlockedText}>{message}</p>
    </div>
  );
}

/** Reply textarea, attachment uploader and send button. */
export function TicketReplyComposer(props: TicketReplyComposerProps) {
  const handleBodyChange = (event: ChangeEvent<HTMLTextAreaElement>) =>
    props.onBodyChange(event.target.value.slice(0, TICKET_REPLY_MAX));

  return (
    <div className={ticketThreadStyles.composerBox}>
      <Textarea
        value={props.body}
        onChange={handleBodyChange}
        placeholder={LABELS.ticketReplyPlaceholder}
        rows={3}
        className={ticketThreadStyles.composerTextarea}
        maxLength={TICKET_REPLY_MAX}
        aria-label={LABELS.ticketSendReply}
      />
      <p className={ticketThreadStyles.composerCounterText}>
        {formatLabel(LABELS.ticketCharCounter, {
          count: props.body.length,
          max: TICKET_REPLY_MAX,
        })}
      </p>
      <TicketAttachmentUploader
        entityId={props.ticketId}
        value={props.attachments}
        onUploadingChange={props.onUploadingChange}
        onChange={props.onAttachmentsChange}
        disabled={props.replyPending}
        existingImageCount={props.existingImageCount}
        existingVideoCount={props.existingVideoCount}
      />
      <FormError
        error={props.error ? new Error(props.error) : null}
        fallback={LABELS.ticketCouldNotReply}
      />
      <div className={ticketThreadStyles.composerActionsRow}>
        {props.onSendAsVendor ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={props.replyPending || !props.body.trim()}
            onClick={props.onSendAsVendor}
          >
            Reply on behalf of seller
          </Button>
        ) : null}
        <Button
          type="button"
          size="sm"
          loading={props.replyPending}
          disabled={props.replyPending || !props.body.trim()}
          onClick={props.onSend}
        >
          <Send
            size={14}
            className={ticketThreadStyles.composerSendIcon}
            aria-hidden
          />
          {LABELS.ticketSendReply}
        </Button>
      </div>
    </div>
  );
}
