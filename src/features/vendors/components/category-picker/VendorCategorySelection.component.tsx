import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { CategoryIdentity } from "./VendorCategoryRows.component";
import type { SelectedCategory } from "./vendorCategoryPicker.types";
import { categoryPickerStyles as styles } from "./vendorCategoryPicker.styles";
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
function SelectedItems({
  items,
  remove,
}: {
  items: SelectedCategory[];
  remove: (id: string) => void;
}) {
  return items.map((entry) => (
    <SelectedItem key={entry.id} entry={entry} remove={remove} />
  ));
}
export function VendorCategorySelection({
  items,
  remove,
}: {
  items: SelectedCategory[];
  remove: (id: string) => void;
}) {
  if (!items.length) return null;
  return (
    <section
      className={styles.selected}
      aria-label="Selected selling categories"
    >
      <p className={styles.hint}>Your selections stay here as you browse.</p>
      <div className={styles.selectedGrid}>
        <SelectedItems items={items} remove={remove} />
      </div>
    </section>
  );
}
