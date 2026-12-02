import type {
  BreadcrumbItem,
  ProductSeoData,
  CategorySeoData,
  BackendCategory,
} from "./types";
import { canonicalUrl } from "./canonical";
import {
  fetchSeoApi,
  fetchSeoApiEntry,
  type SeoFetchEntry,
} from "./fetchSeoApi";
import { API } from "@/shared/constants/apiRoutes";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { customerPrice } from "@/shared/utils/pricing/customerPrice";

interface BackendProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  basePrice: number;
  /** GST-inclusive price customers see. */
  displayPrice?: number;
  avgRating: number;
  reviewCount: number;
  stock: number;
  imageUrl: string;
  tags: string[];
  vendor: { businessName: string };
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
    parentId: string | null;
    parent?: BackendProduct["category"] | null;
  } | null;
}

/** Maps a backend product onto the SEO shape: breadcrumbs, price, vendor. */
function toProductSeoData(product: BackendProduct): ProductSeoData {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: LABELS.categoryBreadcrumbHome, href: canonicalUrl(PATHS.home) },
  ];
  if (product.category) {
    const chain: Array<{ name: string; slug: string }> = [];
    let cursor: BackendProduct["category"] | null | undefined =
      product.category;
    while (cursor) {
      chain.unshift({ name: cursor.name, slug: cursor.slug });
      cursor = cursor.parent ?? null;
    }
    chain.forEach((node, index) => {
      const slugs = chain.slice(0, index + 1).map((item) => item.slug);
      breadcrumbs.push({
        name: node.name,
        href: canonicalUrl(PATHS.category(...slugs)),
      });
    });
  }
  breadcrumbs.push({ name: product.name, href: "" });

  return {
    name: product.name,
    description: product.description || "",
    seoTitle: product.seoTitle ?? null,
    seoDescription: product.seoDescription ?? null,
    slug: product.slug,
    imageUrl: product.imageUrl || "",
    // Offers carry the price the customer pays, GST included.
    price: customerPrice(product),
    currency: "INR",
    avgRating: product.avgRating || 0,
    reviewCount: product.reviewCount || 0,
    stock: product.stock || 0,
    category: {
      name: product.category?.name || "",
      slug: product.category?.slug || "",
      breadcrumbs,
    },
    vendor: {
      businessName: product.vendor?.businessName || "",
    },
    tags: product.tags || [],
  };
}

/**
 * Reports *why* a lookup found nothing, which is what lets a route answer with a
 * real 404 for a product that does not exist without 404-ing a valid one during
 * an API outage.
 */
export async function getProductSeoEntry(
  slug: string,
): Promise<SeoFetchEntry<ProductSeoData>> {
  const entry = await fetchSeoApiEntry<BackendProduct>(
    API.products.bySlug(slug),
  );
  if (entry.status !== "found") return entry;
  return { status: "found", data: toProductSeoData(entry.data) };
}

/** Metadata / JSON-LD lookup: missing and unavailable both yield null. */
export async function getProductBySlug(
  slug: string,
): Promise<ProductSeoData | null> {
  const entry = await getProductSeoEntry(slug);
  return entry.status === "found" ? entry.data : null;
}

export async function getCategories(): Promise<CategorySeoData[]> {
  const categories = await fetchSeoApi<BackendCategory[]>(API.categories.list);
  if (!categories) return [];
  return categories.map((cat) => ({
    name: cat.name,
    slug: cat.slug,
    breadcrumbs: [
      { name: LABELS.categoryBreadcrumbHome, href: canonicalUrl(PATHS.home) },
      { name: cat.name, href: "" },
    ],
  }));
}

export async function getCategorySlugs(): Promise<
  { name: string; slug: string }[]
> {
  const categories = await fetchSeoApi<BackendCategory[]>(API.categories.list);
  if (!categories) return [];

  const result: { name: string; slug: string }[] = [];
  function collect(cats: BackendCategory[]) {
    for (const cat of cats) {
      result.push({ name: cat.name, slug: cat.slug });
      if (cat.children) collect(cat.children);
    }
  }
  collect(categories);
  return result;
}

export { getLiveProductSlugs } from "./sitemapData";
