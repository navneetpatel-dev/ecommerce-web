import type { ComponentProps } from "react";
import { LABELS } from "@/shared/constants/labels";
import { suspendedOrdersStyles as styles } from "../../../styles/vendors/suspendedOrders.styles";
import { SuspendedPartList } from "./SuspendedPartList.component";

type SuspendedOrdersBodyProps = ComponentProps<typeof SuspendedPartList> & {
  failed: boolean;
};

export function SuspendedOrdersBody({
  failed,
  parts,
  onChanged,
}: SuspendedOrdersBodyProps) {
  if (failed) {
    return (
      <p role="alert" className={styles.error}>
        {LABELS.suspendedOrdersFailed}
      </p>
    );
  }
  if (parts.length === 0) {
    return <p className={styles.note}>{LABELS.suspendedOrdersEmpty}</p>;
  }
  return <SuspendedPartList parts={parts} onChanged={onChanged} />;
}
