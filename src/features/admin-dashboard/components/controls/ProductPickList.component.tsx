import { Button } from "@/shared/components/ui/button";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import type { PickableProduct } from "../../api/controls/productPicker.api";

interface ProductPickListProps {
  products: PickableProduct[];
  onPick: (id: string) => void;
}

function ProductPickButton({
  product,
  onPick,
}: {
  product: PickableProduct;
  onPick: (id: string) => void;
}) {
  const handlePick = () => onPick(product.id);
  return (
    <li>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={styles.pickButton}
        onClick={handlePick}
      >
        {product.name}
      </Button>
    </li>
  );
}

/** The products a search found, each a button that picks it. */
export function ProductPickList({ products, onPick }: ProductPickListProps) {
  return (
    <ul className={styles.pickList}>
      {products.map((product) => (
        <ProductPickButton key={product.id} product={product} onPick={onPick} />
      ))}
    </ul>
  );
}
