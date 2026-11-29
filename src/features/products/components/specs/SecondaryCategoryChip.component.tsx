import { memo } from "react";
import Link from "next/link";
import { categoryPathHref } from "@/shared/utils/navigation/categoryPathHref";
import type { ProductSecondaryCategory } from "@/shared/api/types";
import { PRODUCT_SPECIFICATIONS_STYLES } from "../../styles/specs/productSpecifications.styles";

interface SecondaryCategoryChipProps {
  category: ProductSecondaryCategory;
}

export const SecondaryCategoryChip = memo(function SecondaryCategoryChip({
  category,
}: SecondaryCategoryChipProps) {
  return (
    <Link
      href={categoryPathHref(category.path)}
      className={PRODUCT_SPECIFICATIONS_STYLES.categoryChip}
    >
      {category.name}
    </Link>
  );
});
