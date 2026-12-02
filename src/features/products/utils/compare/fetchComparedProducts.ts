import { productsApi } from "../../api/listing/products.api";
import { isApiErrorCode } from "@/shared/types/apiError.types";
import { ERROR_CODES } from "@/shared/constants/http/errors";
/** Never replace current prices with persisted snapshots, even when a request fails. */
export async function fetchComparedProducts(ids: string[]) {
  const results = await Promise.allSettled(
    ids.map((id) => productsApi.publicDetail(id)),
  );
  return {
    products: results.flatMap((result) =>
      result.status === "fulfilled" ? [result.value] : [],
    ),
    unavailable: results.filter(
      (result) =>
        result.status === "rejected" &&
        isApiErrorCode(result.reason, ERROR_CODES.NOT_FOUND),
    ).length,
    failed: results.filter(
      (result) =>
        result.status === "rejected" &&
        !isApiErrorCode(result.reason, ERROR_CODES.NOT_FOUND),
    ).length,
  };
}
