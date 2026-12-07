"use client";

import { Pencil, Pin, PinOff } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FormFieldFrame } from "@/shared/components/forms";
import { Textarea } from "@/shared/components/ui/textarea";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import { adminNotesStyles as styles } from "../../../styles/controls/adminNotes.styles";
import { useNoteEditor } from "../../../hooks/controls/useNoteEditor.hook";
import { NOTE_MAX_LENGTH } from "../../../hooks/controls/useAdminNotesPanel.hook";
import type { AdminNote } from "../../../types/controls/adminControls.types";

const copy = adminControlsLabels.notes;

interface AdminNoteItemProps {
  note: AdminNote;
  onSave: (noteId: string, body: string) => Promise<unknown>;
  onTogglePin: (noteId: string, pinned: boolean) => void;
  onDelete: (noteId: string) => Promise<unknown>;
}

/** One note: read it, pin it, edit it in place, or delete it. */
export function AdminNoteItem({
  note,
  onSave,
  onTogglePin,
  onDelete,
}: AdminNoteItemProps) {
  const { editing, text, startEditing, stopEditing, save, changeText } =
    useNoteEditor(note, onSave);
  const togglePin = () => onTogglePin(note.id, !note.pinned);
  const remove = () => onDelete(note.id);

  return (
    <li className={styles.item}>
      <div className={styles.headerRow}>
        <div className={styles.meta}>
          {note.pinned ? (
            <span className={styles.pinnedTag}>{copy.pinned}</span>
          ) : null}
          <span>
            {note.authorName ? `${copy.by} ${note.authorName} · ` : ""}
            {formatDateTime(note.createdAt)}
          </span>
        </div>
        {editing ? null : (
          <div className={styles.actions}>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className={styles.actionButton}
              onClick={togglePin}
            >
              {note.pinned ? (
                <PinOff size={13} aria-hidden />
              ) : (
                <Pin size={13} aria-hidden />
              )}
              <span>{note.pinned ? copy.unpin : copy.pin}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className={styles.actionButton}
              onClick={startEditing}
            >
              <Pencil size={13} aria-hidden />
              <span>{copy.edit}</span>
            </Button>
            <AdminConfirmAction
              inline
              label={copy.delete}
              dialogVariant="danger"
              triggerVariant="ghost"
              triggerClassName={styles.deleteActionButton}
              title={copy.confirmDeleteTitle}
              description={copy.confirmDeleteBody}
              onConfirm={remove}
            />
          </div>
        )}
      </div>
      {editing ? (
        <div className={styles.editor}>
          <FormFieldFrame
            label={copy.edit}
            htmlFor={`note-edit-${note.id}`}
            counter={{ value: text, max: NOTE_MAX_LENGTH }}
            error={!text.trim() ? "Write a note" : undefined}
          >
            <Textarea
              id={`note-edit-${note.id}`}
              value={text}
              onChange={changeText}
              rows={3}
              maxLength={NOTE_MAX_LENGTH}
              aria-label={copy.edit}
            />
          </FormFieldFrame>
          <div className={styles.actions}>
            <Button
              type="button"
              size="sm"
              disabled={!text.trim()}
              onClick={save}
            >
              {copy.save}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={stopEditing}
            >
              {copy.cancel}
            </Button>
          </div>
        </div>
      ) : (
        <p className={styles.body}>{note.body}</p>
      )}
    </li>
  );
}
