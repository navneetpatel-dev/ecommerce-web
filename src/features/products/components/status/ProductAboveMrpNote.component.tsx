import { aboveMrpNote } from "../../utils/status/listingNotes";
import { productStatusNoteStyles as styles } from "../../styles/status/productStatusNote.styles";

interface ProductAboveMrpNoteProps {
  /** Every price is above the MRP. */
  all?: boolean;
  /** How many options are, when only some. */
  count?: number;
}

/** Tells the team which listings have stopped selling because they are priced above their MRP. */
export function ProductAboveMrpNote({
  all = false,
  count = 0,
}: ProductAboveMrpNoteProps) {
  const note = aboveMrpNote(all, count);
  return note ? <p className={styles.rejection}>{note}</p> : null;
}
