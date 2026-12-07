import { Fragment, type ReactNode } from "react";
import { vendorPerformanceStyles as styles } from "../../styles/controls/vendorPerformance.styles";

interface AdminRecordListProps<T> {
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
}

/** A divided list of records; the one place the admin detail tabs turn rows into list items. */
export function AdminRecordList<T>({
  items,
  getKey,
  renderItem,
}: AdminRecordListProps<T>) {
  return (
    <ul className={styles.strikeList}>
      {items.map((item) => (
        <Fragment key={getKey(item)}>{renderItem(item)}</Fragment>
      ))}
    </ul>
  );
}
