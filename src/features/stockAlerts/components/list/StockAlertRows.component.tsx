import type { WaitingStockAlert } from "../../api/notify-me/stockAlerts.api";
import { stockAlertListStyles as styles } from "../../styles/list/stockAlertList.styles";
import { StockAlertRow } from "./StockAlertRow.component";

interface StockAlertRowsProps {
  alerts: WaitingStockAlert[];
  disabled: boolean;
  onStop: (alert: WaitingStockAlert) => void;
}

export function StockAlertRows({
  alerts,
  disabled,
  onStop,
}: StockAlertRowsProps) {
  return (
    <ul className={styles.list}>
      {alerts.map((alert) => (
        <StockAlertRow
          key={alert.id}
          alert={alert}
          disabled={disabled}
          onStop={onStop}
        />
      ))}
    </ul>
  );
}
