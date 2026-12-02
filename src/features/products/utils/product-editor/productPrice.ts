import { z } from "zod";
import { PRODUCT_FIELD_LIMITS } from "../../constants/listing-form/productFields";

const productPrice = z
  .number()
  .min(1)
  .max(PRODUCT_FIELD_LIMITS.PRICE_MAX)
  .multipleOf(0.01);

/** The listing and variant editors accept exactly the rupee/paise values the API stores. */
export const isProductPrice = (value: string) =>
  value.trim() !== "" && productPrice.safeParse(Number(value)).success;
