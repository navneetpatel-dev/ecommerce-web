"use client";

import { Pin, PinOff } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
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
      <div className={styles.meta}>
        {note.pinned ? (
          <span className={styles.pinnedTag}>{copy.pinned}</span>
        ) : null}
        <span>
          {note.authorName ? `${copy.by} ${note.authorName} · ` : ""}
          {formatDateTime(note.createdAt)}
        </span>
      </div>
      {editing ? (
        <div className={styles.editor}>
          <Textarea
            value={text}
            onChange={changeText}
            rows={3}
            maxLength={NOTE_MAX_LENGTH}
            aria-label={copy.edit}
          />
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
        <>
          <p className={styles.body}>{note.body}</p>
          <div className={styles.actions}>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={togglePin}
            >
              {note.pinned ? (
                <PinOff size={14} aria-hidden />
              ) : (
                <Pin size={14} aria-hidden />
              )}
              {note.pinned ? copy.unpin : copy.pin}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={startEditing}
            >
              {copy.edit}
            </Button>
            <AdminConfirmAction
              inline
              label={copy.delete}
              dialogVariant="danger"
              title={copy.confirmDeleteTitle}
              description={copy.confirmDeleteBody}
              onConfirm={remove}
            />
          </div>
        </>
      )}
    </li>
  );
}
