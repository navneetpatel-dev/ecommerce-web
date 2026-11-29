import { useMemo } from "react";
import type { ProductVariant } from "@/shared/api/types";
import { useProductSpecifications } from "../../hooks/specs/useProductSpecifications.hook";
import { ProductSpecsList } from "./ProductSpecsList.component";
import { SecondaryCategoriesList } from "./SecondaryCategoriesList.component";
import { PRODUCT_SPECIFICATIONS_STYLES } from "../../styles/specs/productSpecifications.styles";
import type { ProductSecondaryCategory } from "@/shared/api/types";

interface ProductSpecificationsProps {
  specs?:
    | Record<string, unknown>
    | Array<{ key?: string; name?: string; value?: unknown }>
    | string
    | null;
  matchedVariant?: ProductVariant | null;
  categoryName?: string | null;
  secondaryCategories?: ProductSecondaryCategory[];
  displayStock: number;
  brand?: string | null;
  vendorName?: string | null;
  hsnCode?: string | null;
  warrantyMonths?: number | null;
  warrantyType?: string | null;
  returnsAllowed?: boolean;
  returnWindowDays?: number | null;
  returnNote?: string | null;
  deliveryNote?: string | null;
  codAvailable?: boolean;
}

export function ProductSpecifications({
  specs,
  matchedVariant,
  categoryName,
  secondaryCategories,
  displayStock,
  brand,
  vendorName,
  hsnCode,
  warrantyMonths,
  warrantyType,
  returnsAllowed,
  returnWindowDays,
  returnNote,
  deliveryNote,
  codAvailable,
}: ProductSpecificationsProps) {
  const { rows } = useProductSpecifications({
    specs,
    matchedVariant,
    categoryName,
    displayStock,
    brand,
    vendorName,
    hsnCode,
    warrantyMonths,
    warrantyType,
    returnsAllowed,
    returnWindowDays,
    returnNote,
    deliveryNote,
    codAvailable,
  });

  const categories = useMemo(() => {
    return (secondaryCategories ?? []).filter((category) => category.path);
  }, [secondaryCategories]);

  if (!rows.length) return null;

  return (
    <div className={PRODUCT_SPECIFICATIONS_STYLES.root}>
      <ProductSpecsList rows={rows} />
      <SecondaryCategoriesList categories={categories} />
    </div>
  );
}
