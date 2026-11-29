import {
  listingNotes,
  type ListingState,
  type ListingViewer,
} from "../../utils/status/listingNotes";
import { productStatusNoteStyles as styles } from "../../styles/status/productStatusNote.styles";

/** Why a listing is paused, off sale or archived. Nothing for any other. */
export function ProductListingNotes({
  viewer,
  ...state
}: ListingState & { viewer: ListingViewer }) {
  return (
    <>
      {listingNotes(state, viewer).map((note) => (
        <p key={note} className={styles.listing}>
          {note}
        </p>
      ))}
    </>
  );
}
