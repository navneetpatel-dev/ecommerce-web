"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { CategoryIdentity } from "./VendorCategoryRows.component";
import type { SelectedCategory } from "./vendorCategoryPicker.types";
import { categoryPickerStyles as styles } from "./vendorCategoryPicker.styles";

const INLINE_SELECTION_LIMIT = 4;

function SelectedItem({
  entry,
  remove,
}: {
  entry: SelectedCategory;
  remove: (id: string) => void;
}) {
  const handleRemove = () => remove(entry.id);
  const name = entry.item?.name ?? "category";
  return (
    <div className={styles.selectedItem}>
      <div className={styles.selectedText}>
        {entry.item ? (
          <CategoryIdentity item={entry.item} />
        ) : (
          <span className={styles.path}>
            {entry.loading
              ? "Loading category…"
              : entry.failed
                ? "Category details unavailable"
                : "Unavailable category"}
          </span>
        )}
      </div>
      <IconCloseButton
        label={`Remove ${name}`}
        className={styles.remove}
        onClick={handleRemove}
      />
    </div>
  );
}

export function VendorCategorySelection({
  items,
  remove,
}: {
  items: SelectedCategory[];
  remove: (id: string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);

  if (!items.length) return null;

  const hasOverflow = items.length > INLINE_SELECTION_LIMIT;
  const visibleItems = hasOverflow
    ? items.slice(0, INLINE_SELECTION_LIMIT)
    : items;
  const hiddenCount = items.length - visibleItems.length;

  return (
    <section
      className={styles.selected}
      aria-label="Selected selling categories"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={styles.hint}>
          {hasOverflow
            ? `Showing ${visibleItems.length} of ${items.length} selected categories.`
            : "Your selections stay here as you browse."}
        </p>
        {hasOverflow ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setModalOpen(true)}
          >
            View all ({items.length})
          </Button>
        ) : null}
      </div>

      <div className={styles.selectedGrid}>
        {visibleItems.map((entry) => (
          <SelectedItem key={entry.id} entry={entry} remove={remove} />
        ))}
      </div>

      {hasOverflow ? (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="text-left text-caption font-medium text-brand hover:underline"
        >
          +{hiddenCount} more selected — click to view &amp; manage all
        </button>
      ) : null}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Selected selling categories ({items.length})
            </DialogTitle>
            <DialogDescription>
              Review or remove any of your selected selling categories below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid max-h-[60vh] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {items.map((entry) => (
              <SelectedItem key={entry.id} entry={entry} remove={remove} />
            ))}
          </div>
          <DialogFooter>
            <Button type="button" onClick={() => setModalOpen(false)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
