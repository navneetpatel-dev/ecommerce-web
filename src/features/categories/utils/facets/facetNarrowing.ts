/** What a results page is narrowed to besides its category filters; option counts follow it. */
export interface FacetNarrowing {
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  search?: string;
}

export function facetNarrowingOf(filters: FacetNarrowing): FacetNarrowing {
  const { minPrice, maxPrice, rating, inStock, search } = filters;
  return { minPrice, maxPrice, rating, inStock, search };
}
