import { SelectItem } from "@/shared/components/ui/select";
import type { Category } from "@/shared/api/types";
import { flattenCategoriesWithDepth } from "../../utils/browse/categoryHelpers";
import { categoryTreeSelectStyles as styles } from "../../styles/select/categoryTreeSelect.styles";

/** Every category of the tree as dropdown choices, indented by level. */
export function CategoryTreeSelectItems({
  categories = [],
}: {
  categories?: Category[];
}) {
  const items = flattenCategoriesWithDepth(categories).map((category) => (
    <SelectItem
      key={category.id}
      value={category.id}
      className={
        styles.level[Math.min(category.depth, styles.level.length - 1)]
      }
    >
      {category.name}
    </SelectItem>
  ));
  return <>{items}</>;
}
