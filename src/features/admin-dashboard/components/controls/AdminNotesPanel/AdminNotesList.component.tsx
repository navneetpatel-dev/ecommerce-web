import { adminNotesStyles as styles } from "../../../styles/controls/adminNotes.styles";
import type { AdminNote } from "../../../types/controls/adminControls.types";
import { AdminNoteItem } from "./AdminNoteItem.component";

interface AdminNotesListProps {
  notes: AdminNote[];
  onSave: (noteId: string, body: string) => Promise<unknown>;
  onTogglePin: (noteId: string, pinned: boolean) => void;
  onDelete: (noteId: string) => Promise<unknown>;
}

export function AdminNotesList({ notes, ...handlers }: AdminNotesListProps) {
  return (
    <ul className={styles.list}>
      {notes.map((note) => (
        <AdminNoteItem key={note.id} note={note} {...handlers} />
      ))}
    </ul>
  );
}
