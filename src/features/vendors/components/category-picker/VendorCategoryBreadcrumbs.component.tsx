import { ChevronRight, Layers3 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import type { CategoryCrumb } from "./vendorCategoryPicker.types";
import { categoryPickerStyles as styles } from "./vendorCategoryPicker.styles";
function Crumb({
  item,
  index,
  current,
  navigate,
}: {
  item: CategoryCrumb;
  index: number;
  current: boolean;
  navigate: (index: number) => void;
}) {
  const click = () => navigate(index);
  return (
    <span className={styles.crumb}>
      <ChevronRight className={styles.icon} aria-hidden />
      <Button
        type="button"
        variant="ghost"
        onClick={click}
        aria-current={current ? "location" : undefined}
        className={current ? styles.currentCrumb : styles.crumbButton}
      >
        {item.name}
      </Button>
    </span>
  );
}
function Crumbs({
  trail,
  navigate,
}: {
  trail: CategoryCrumb[];
  navigate: (index: number) => void;
}) {
  return trail.map((item, index) => (
    <Crumb
      key={item.id}
      item={item}
      index={index}
      current={index === trail.length - 1}
      navigate={navigate}
    />
  ));
}
export function VendorCategoryBreadcrumbs({
  trail,
  navigate,
}: {
  trail: CategoryCrumb[];
  navigate: (index: number) => void;
}) {
  const root = () => navigate(-1);
  return (
    <nav aria-label="Category hierarchy" className={styles.breadcrumbs}>
      <Button
        type="button"
        variant="ghost"
        onClick={root}
        className={styles.crumbButton}
      >
        <Layers3 className={styles.icon} aria-hidden />
        All categories
      </Button>
      <Crumbs trail={trail} navigate={navigate} />
    </nav>
  );
}
