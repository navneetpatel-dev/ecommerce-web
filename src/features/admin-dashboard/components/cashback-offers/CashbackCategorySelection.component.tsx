"use client";

import { Layers } from "lucide-react";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { CashbackCategorySelection } from "../../hooks/cashback-offers/useCashbackCategorySelection.hook";
import { adminCashbackOffersStyles as styles } from "../../styles/cashback-offers/adminCashbackOffers.styles";

interface CashbackCategorySelectionProps {
  items: CashbackCategorySelection[];
  loading: boolean;
  onRemove: (id: string) => void;
}

function IncludedCategoryChip({
  item,
  onRemove,
}: {
  item: CashbackCategorySelection;
  onRemove: (id: string) => void;
}) {
  const name = item.path ? `${item.path} › ${item.name}` : item.name;
  const removeLabel = formatLabel(LABELS.removeNamed, { name });
  const handleRemove = () => onRemove(item.id);

  return (
    <li className={styles.scopeItem}>
      <div className={styles.scopeChip}>
        <span className={styles.scopeThumb} aria-hidden>
          <MediaImage src={item.imageUrl} alt="" sizes="28px" />
        </span>
        <span className={styles.scopeChipText}>
          <span className={styles.scopeChipName}>{item.name}</span>
          {item.path ? (
            <span className={styles.scopeChipPath}>{item.path}</span>
          ) : null}
        </span>
        <IconCloseButton
          variant="inline"
          label={removeLabel}
          title={removeLabel}
          onClick={handleRemove}
        />
      </div>
    </li>
  );
}

export function CashbackCategorySelectionSummary({
  items,
  loading,
  onRemove,
}: CashbackCategorySelectionProps) {
  if (items.length === 0) {
    return (
      <p className={styles.scopeAll}>
        <Layers className={styles.scopeIcon} aria-hidden />
        {LABELS.cashbackOfferAllCategories}
      </p>
    );
  }

  const chips = items.map((item) => (
    <IncludedCategoryChip key={item.id} item={item} onRemove={onRemove} />
  ));

  return (
    <div className={styles.scopePanel}>
      <div className={styles.scopeHeader}>
        <p className={styles.scopeHeading}>
          {LABELS.cashbackOfferIncludedCategories}
        </p>
        <p className={styles.scopeNote} role="status">
          {formatLabel(LABELS.selectedCount, { count: String(items.length) })}
        </p>
      </div>
      {loading ? (
        <p className={styles.scopeNote} role="status">
          {LABELS.cashbackOfferLoadingCategories}
        </p>
      ) : (
        <ul
          className={styles.scopeList}
          aria-label={LABELS.cashbackOfferIncludedCategories}
        >
          {chips}
        </ul>
      )}
    </div>
  );
}
