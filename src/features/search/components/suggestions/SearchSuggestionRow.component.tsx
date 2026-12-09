"use client";

import { useState, type MouseEvent } from "react";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { ArrowUpRight, LayoutGrid, Package, Store } from "lucide-react";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { cn } from "@/shared/utils/dom/cn";
import { SEARCH_SUGGESTION_TYPE } from "../../constants/search/index";
import type { SearchSuggestion } from "../../types/search/index";
import { HighlightedText } from "./HighlightedText.component";
import { searchSuggestionRowStyles as styles } from "../../styles/suggestions/searchSuggestionRow.styles";

interface SearchSuggestionRowProps {
  suggestion: SearchSuggestion;
  /** What the shopper typed, marked in the name (B-15). */
  term?: string;
  active?: boolean;
  id?: string;
  onSelect: (suggestion: SearchSuggestion) => void;
  onPreview: (suggestion: SearchSuggestion) => void;
}

function suggestionTypeLabel(type: SearchSuggestion["type"]): string {
  switch (type) {
    case SEARCH_SUGGESTION_TYPE.VENDOR:
      return LABELS.searchSuggestionTypeVendor;
    case SEARCH_SUGGESTION_TYPE.CATEGORY:
      return LABELS.searchSuggestionTypeCategory;
    case SEARCH_SUGGESTION_TYPE.PRODUCT:
    default:
      return LABELS.searchSuggestionTypeProduct;
  }
}

function suggestionMeta(suggestion: SearchSuggestion): string | null {
  if (suggestion.type === SEARCH_SUGGESTION_TYPE.PRODUCT) {
    if (suggestion.sku) {
      return formatLabel(LABELS.searchSuggestionSku, { sku: suggestion.sku });
    }
    const price = suggestion.displayPrice ?? suggestion.basePrice;
    if (price != null) {
      return formatInr(price);
    }
  }
  return null;
}

function TypeIcon({ type }: { type: SearchSuggestion["type"] }) {
  const Icon =
    type === SEARCH_SUGGESTION_TYPE.VENDOR
      ? Store
      : type === SEARCH_SUGGESTION_TYPE.CATEGORY
        ? LayoutGrid
        : Package;

  return <Icon className={styles.typeIcon} strokeWidth={1.5} aria-hidden />;
}

function SuggestionThumb({
  src,
  name,
  type,
}: {
  src?: string;
  name: string;
  type: SearchSuggestion["type"];
}) {
  const [unavailable, setUnavailable] = useState(!src);
  const markUnavailable = () => setUnavailable(true);

  const fallback = (
    <span aria-hidden className={styles.fallbackThumb}>
      {name.trim() ? (
        <span className={styles.fallbackInitial}>
          {name.trim().slice(0, 1).toUpperCase()}
        </span>
      ) : (
        <TypeIcon type={type} />
      )}
    </span>
  );

  if (!unavailable && src) {
    return (
      <span className={styles.thumbImageWrapper}>
        <SafeImage
          src={src}
          alt=""
          width={44}
          height={44}
          className={styles.thumbImage}
          onError={markUnavailable}
          fallback={fallback}
        />
      </span>
    );
  }

  return fallback;
}

export function SearchSuggestionRow({
  suggestion,
  term = "",
  active = false,
  id,
  onSelect,
  onPreview,
}: SearchSuggestionRowProps) {
  const meta = suggestionMeta(suggestion);
  const typeLabel = suggestionTypeLabel(suggestion.type);
  // One name per option for screen readers: "Audio Plus 225, ₹2,189, Product" (B-15).
  const accessibleName = [suggestion.name, meta, typeLabel]
    .filter(Boolean)
    .join(", ");

  const canPreview =
    suggestion.type === SEARCH_SUGGESTION_TYPE.PRODUCT &&
    Boolean(suggestion.imageUrl?.trim());
  const thumbnail = (
    <SuggestionThumb
      src={suggestion.imageUrl}
      name={suggestion.name}
      type={suggestion.type}
    />
  );
  const handleMouseDown = (event: MouseEvent<HTMLButtonElement>) =>
    event.preventDefault();
  const handleSelect = () => onSelect(suggestion);
  const handlePreview = () => onPreview(suggestion);

  return (
    <div
      className={cn(styles.row, active ? styles.rowActive : styles.rowInactive)}
    >
      {canPreview && (
        <button
          type="button"
          aria-label={formatLabel(LABELS.productImageView, {
            name: suggestion.name,
            index: 1,
          })}
          aria-haspopup="dialog"
          className={styles.previewButton}
          onClick={handlePreview}
        >
          {thumbnail}
        </button>
      )}
      <button
        type="button"
        role="option"
        aria-selected={active}
        aria-label={accessibleName}
        id={id}
        className={cn(styles.rowButton, canPreview && styles.optionWithPreview)}
        onMouseDown={handleMouseDown}
        onClick={handleSelect}
      >
        {canPreview ? null : thumbnail}

        <span className={styles.contentCol}>
          <span className={styles.nameRow}>
            <span className={cn(styles.nameText, active && styles.nameActive)}>
              <HighlightedText text={suggestion.name} term={term} />
            </span>
          </span>
          <span className={styles.metaRow}>
            <span className={styles.typeBadge}>
              <TypeIcon type={suggestion.type} />
              {typeLabel}
            </span>
            {meta ? <span className={styles.metaText}>{meta}</span> : null}
          </span>
        </span>

        <span
          className={cn(styles.arrowButton, active && styles.arrowActive)}
          aria-hidden
        >
          <ArrowUpRight className={styles.arrowIcon} strokeWidth={1.75} />
        </span>
      </button>
    </div>
  );
}
