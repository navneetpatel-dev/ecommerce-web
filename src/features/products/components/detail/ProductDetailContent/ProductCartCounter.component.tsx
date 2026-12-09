import { CardQuantityControl } from "../../card/CardQuantityControl.component";
import { PRODUCT_DETAIL_CONTENT_STYLES } from "../../../styles/detail/productDetailContent.styles";
import type { ProductCartControl } from "../../../types/detail/types";

interface ProductCartCounterProps {
  control: ProductCartControl;
  increaseDisabled: boolean;
}

export function ProductCartCounter({
  control,
  increaseDisabled,
}: ProductCartCounterProps) {
  return (
    <CardQuantityControl
      value={control.quantity}
      max={increaseDisabled ? control.quantity : control.max}
      disabled={control.disabled}
      onChange={control.onChange}
      className={PRODUCT_DETAIL_CONTENT_STYLES.cartCounter}
    />
  );
}
