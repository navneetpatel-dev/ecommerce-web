import Link from "next/link";
import { PATHS } from "@/shared/constants/paths/paths";
import type { ProductListItem } from "@/shared/api/types";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { customerPrice } from "@/shared/utils/pricing/customerPrice";
import { productCompareSectionStyles } from "../../../styles/compare/productCompareSection.styles";
import { shopperStockText } from "../../../utils/card/stockText";

interface ProductCompareCardProps {
  product: ProductListItem;
}

export function ProductCompareCard({ product }: ProductCompareCardProps) {
  const stockText = shopperStockText(product.stock);

  const vendorName = product.vendor?.businessName ?? "Marketplace vendor";
  const price = customerPrice(product);

  return (
    <article className={productCompareSectionStyles.card}>
      <Link
        href={PATHS.product(product.slug)}
        aria-label={product.name}
        className={productCompareSectionStyles.cardLink}
      >
        <h3 className={productCompareSectionStyles.cardTitle}>
          {product.name}
        </h3>
        <dl className={productCompareSectionStyles.dl}>
          <div>
            <dt className={productCompareSectionStyles.dt}>Price</dt>
            <dd className={productCompareSectionStyles.priceDd}>
              <MoneyAmount value={price} />
            </dd>
          </div>
          <div>
            <dt className={productCompareSectionStyles.dt}>Rating</dt>
            <dd className={productCompareSectionStyles.dd}>
              {product.avgRating.toFixed(1)} / 5
            </dd>
          </div>
          <div>
            <dt className={productCompareSectionStyles.dt}>Reviews</dt>
            <dd className={productCompareSectionStyles.dd}>
              {product.reviewCount}
            </dd>
          </div>
          <div>
            <dt className={productCompareSectionStyles.dt}>Stock</dt>
            <dd className={productCompareSectionStyles.dd}>{stockText}</dd>
          </div>
          <div>
            <dt className={productCompareSectionStyles.dt}>Vendor</dt>
            <dd className={productCompareSectionStyles.dd}>{vendorName}</dd>
          </div>
        </dl>
      </Link>
    </article>
  );
}
