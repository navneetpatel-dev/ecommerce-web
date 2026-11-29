/** How search results are ordered unless the shopper picks otherwise; listings have no such order. */
export const RELEVANCE_SORT = "relevance";
const LISTING_DEFAULT_SORT = "trending";

/** The sort a results page is showing, for its sort control. */
export function shownSort(
  sort: string | undefined,
  searching: boolean,
): string {
  if (searching) return sort || RELEVANCE_SORT;
  return sort && sort !== RELEVANCE_SORT ? sort : LISTING_DEFAULT_SORT;
}
