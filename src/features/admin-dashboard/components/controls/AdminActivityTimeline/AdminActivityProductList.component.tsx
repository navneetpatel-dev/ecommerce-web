import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import type { ActivityProduct } from "../../../types/controls/adminControls.types";
import { ProductIdentity } from "../ProductIdentity.component";

export function AdminActivityProductList({
  products,
}: {
  products: ActivityProduct[];
}) {
  return (
    <ul className={styles.products}>
      {products.map((product, index) => (
        <li key={`${product.sku}-${index}`} className={styles.product}>
          <ProductIdentity
            name={product.name}
            sellerName={product.sellerName}
            sku={product.sku}
            quantity={product.quantity}
          />
          {product.amount === null ? null : (
            <span className={styles.productAmount}>
              {formatInr(product.amount)}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
