import { ChevronRight } from "lucide-react";
import type { CategoryPickerItem } from "@/features/products";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { Button } from "@/shared/components/ui/button";
import { categoryPickerStyles as styles } from "./vendorCategoryPicker.styles";
interface RowProps {
  item: CategoryPickerItem;
  checked: boolean;
  toggle: (item: CategoryPickerItem, checked: boolean) => void;
  open: (item: CategoryPickerItem) => void;
}
export function CategoryIdentity({ item }: { item: CategoryPickerItem }) {
  return (
    <span className={styles.identity}>
      <span className={styles.image} aria-hidden>
        <MediaImage
          src={item.imageUrl}
          alt=""
          sizes="40px"
          imageClassName={styles.imageFill}
        />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{item.name}</span>
        {item.path ? <span className={styles.path}> {item.path}</span> : null}
      </span>
    </span>
  );
}
function CategoryRow({ item, checked, toggle, open }: RowProps) {
  const change = (value: boolean) => toggle(item, value);
  const browse = () => open(item);
  const accessibleName = [item.name, item.path].filter(Boolean).join(" ");
  return (
    <div className={checked ? styles.checkedCard : styles.card}>
      <CheckboxField
        id={`vendor-category-${item.id}`}
        ariaLabel={accessibleName}
        checked={checked}
        onCheckedChange={change}
        label={<CategoryIdentity item={item} />}
        className={styles.checkbox}
        labelClassName={styles.checkboxLabel}
      />
      {item.childCount ? (
        <Button
          type="button"
          variant="ghost"
          className={styles.browse}
          onClick={browse}
          aria-label={`Browse subcategories of ${item.name}`}
        >
          <span>{item.childCount} subcategories</span>
          <ChevronRight className={styles.icon} aria-hidden />
        </Button>
      ) : (
        <span className={styles.leaf}>No subcategories</span>
      )}
    </div>
  );
}
export function VendorCategoryRows({
  items,
  selectedIds,
  toggle,
  open,
}: {
  items: CategoryPickerItem[];
  selectedIds: string[];
  toggle: RowProps["toggle"];
  open: RowProps["open"];
}) {
  return items.map((item) => (
    <CategoryRow
      key={item.id}
      item={item}
      checked={selectedIds.includes(item.id)}
      toggle={toggle}
      open={open}
    />
  ));
}
