import { LABELS } from "@/shared/constants/labels";
import type { ProductDetail } from "@/shared/api/types";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import {
  listingValuesFromProduct,
  type ProductListingFormField,
  type ProductListingFormValues,
} from "../../schemas/listing-form/products.schema";

export type FieldNotes = Partial<Record<ProductListingFormField, string>>;

const money = (value: string) => (value === "" ? null : Number(value));

/** For each pricing field the form now differs in, a note with the approved figure. */
export function reviewFieldNotes(
  product: ProductDetail,
  values: ProductListingFormValues,
): FieldNotes {
  const approved = listingValuesFromProduct(product);
  const cod = {
    inherit: LABELS.productCodInherit,
    on: LABELS.productCodOn,
    off: LABELS.productCodOff,
  };
  const changed: Array<[ProductListingFormField, boolean, string]> = [
    [
      "price",
      money(values.price) !== money(approved.price),
      formatInr(approved.price),
    ],
    [
      "compareAtPrice",
      money(values.compareAtPrice) !== money(approved.compareAtPrice),
      approved.compareAtPrice === ""
        ? LABELS.listingReviewNoValue
        : formatInr(approved.compareAtPrice),
    ],
    [
      "categoryId",
      values.categoryId !== approved.categoryId,
      product.category?.name ?? LABELS.listingReviewNoValue,
    ],
    [
      "hsnCode",
      values.hsnCode.trim() !== approved.hsnCode.trim(),
      approved.hsnCode || LABELS.listingReviewNoValue,
    ],
    ["codMode", values.codMode !== approved.codMode, cod[approved.codMode]],
  ];
  return Object.fromEntries(
    changed
      .filter(([, differs]) => differs)
      .map(([field, , value]) => [
        field,
        formatLabel(LABELS.listingReviewFieldChanged, { value }),
      ]),
  );
}
