import type { MovementRow } from "../utils/movementRows";
import { inventoryStyles as styles } from "../styles/inventory.styles";

export function StockMovementList({ rows }: { rows: MovementRow[] }) {
  return (
    <ul className={styles.list}>
      {rows.map((row) => (
        <li key={row.id} className={styles.item}>
          <span className={styles.itemText}>
            <span className={styles.itemReason}>{row.reason}</span>
            <span className={styles.itemDetail}>{row.detail}</span>
          </span>
          <span
            className={row.added ? styles.figuresAdded : styles.figuresTaken}
          >
            {row.figures}
          </span>
        </li>
      ))}
    </ul>
  );
}
