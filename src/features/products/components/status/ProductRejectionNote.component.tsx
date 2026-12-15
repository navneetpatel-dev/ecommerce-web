import { rejectionNote } from "../../utils/status/listingNotes";
import { productStatusNoteStyles as styles } from "../../styles/status/productStatusNote.styles";

interface ProductRejectionNoteProps {
  status?: string | null;
  note?: string | null;
}

/** Why the moderator rejected a listing, shown to the team that has to fix it. */
export function ProductRejectionNote({
  status,
  note,
}: ProductRejectionNoteProps) {
  const message = rejectionNote(status, note);
  return message ? <p className={styles.rejection}>{message}</p> : null;
}
