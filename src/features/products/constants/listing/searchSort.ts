/** How search results are ordered unless the shopper picks otherwise; listings have no such order. */
export const RELEVANCE_SORT = "relevance";
const LISTING_DEFAULT_SORT = "newest";

/** The sort a results page is showing, for its sort control. */
export function shownSort(
  sort: string | undefined,
  searching: boolean,
): string {
  const explicit = sort === "trending" || sort === "popular" ? "rating" : sort;
  if (searching) return explicit || RELEVANCE_SORT;
  return explicit && explicit !== RELEVANCE_SORT
    ? explicit
    : LISTING_DEFAULT_SORT;
}
