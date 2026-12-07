import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import type { CartLine } from "../../types/controls/customerControls.types";
import { CustomerCartLine } from "./CustomerCartLine.component";

/** The rows of the customer's cart. */
export function CustomerCartLines({
  userId,
  lines,
}: {
  userId: string;
  lines: CartLine[];
}) {
  return (
    <ul className={panel.list}>
      {lines.map((line) => (
        <CustomerCartLine key={line.id} userId={userId} line={line} />
      ))}
    </ul>
  );
}
