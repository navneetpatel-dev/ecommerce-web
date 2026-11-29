"use client";

import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { wishlistViewStyles as styles } from "../../styles/view/wishlistView.styles";

interface WishlistRemovedCardProps {
  name: string;
  onRemove: () => void;
}

/** A saved product its seller removed: nothing to open or buy, only to take off the list. */
export function WishlistRemovedCard({
  name,
  onRemove,
}: WishlistRemovedCardProps) {
  const removeName = formatLabel(LABELS.removeNamedFromWishlist, { name });

  return (
    <div className={styles.removedCard}>
      <p className={styles.removedImage}>{LABELS.wishlistRemovedHeading}</p>
      <p className={styles.removedName}>{name}</p>
      <p className={styles.removedBody}>{LABELS.wishlistRemovedBody}</p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={styles.removedAction}
        aria-label={removeName}
        onClick={onRemove}
      >
        {LABELS.wishlistRemove}
      </Button>
    </div>
  );
}
