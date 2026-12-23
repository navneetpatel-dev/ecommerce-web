"use client";

import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { extractAllProductImages } from "./ProductGalleryCard.component";
import { productDetailSectionStyles } from "@/shared/styles/dialogs/dialogComponents.styles";
import { Expand, ExternalLink, Star } from "lucide-react";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { PATHS } from "@/shared/constants/paths/paths";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { RecordDetailCopyButton } from "../RecordDetailCopyButton.component";
import { ProductHeroPriceBadge } from "./ProductHeroPriceBadge.component";
import { ProductHeroBadges } from "./ProductHeroBadges.component";
import type { CategoryModalTarget } from "./CategoryDetailModal.component";

interface ProductHeroCardProps {
  product: Record<string, unknown>;
  showTitle?: boolean;
  onCategoryClick?: (target: CategoryModalTarget) => void;
}

function resolveHeroImage(product: Record<string, unknown>): string | null {
  if (typeof product.imageUrl === "string" && product.imageUrl.trim()) {
    return product.imageUrl.trim();
  }
  if (Array.isArray(product.images) && product.images.length > 0) {
    const first = product.images[0];
    if (typeof first === "string") return first;
    if (typeof first?.url === "string") return first.url;
  }
  return null;
}

export function ProductHeroCard({
  product,
  onCategoryClick,
  showTitle = true,
}: ProductHeroCardProps) {
  const imageUrl = resolveHeroImage(product);
  const name = String(product.name ?? product.productName ?? "Product Details");
  const brand = typeof product.brand === "string" ? product.brand : null;
  const category = (product.category as Record<string, unknown>) ?? null;
  const categoryName =
    typeof product.categoryName === "string"
      ? product.categoryName
      : typeof category?.name === "string"
        ? String(category.name)
        : null;
  const categoryId =
    typeof category?.id === "string"
      ? category.id
      : typeof product.categoryId === "string"
        ? product.categoryId
        : null;

  const displayPrice =
    product.displayPrice ?? product.basePrice ?? product.price;
  const compareAtPrice = product.compareAtPrice ?? product.mrp;
  const discountPercent = product.discountPercent;
  const stock = typeof product.stock === "number" ? product.stock : null;
  const avgRating =
    typeof product.avgRating === "number" ? product.avgRating : null;
  const reviewCount =
    typeof product.reviewCount === "number" ? product.reviewCount : 0;
  const status = typeof product.status === "string" ? product.status : null;
  const slug = typeof product.slug === "string" ? product.slug : null;
  const isPending =
    status === PRODUCT_STATUS.PENDING_APPROVAL || status === "PENDING";
  const isActive = status === PRODUCT_STATUS.LIVE || status === "ACTIVE";
  const catalogUrl = isPending
    ? `${PATHS.admin.products}?tab=pending&search=${encodeURIComponent(name)}`
    : `${PATHS.admin.products}?tab=all&search=${encodeURIComponent(name)}`;
  const viewerItems = extractAllProductImages(product).map((image) => ({
    ...image,
    id: image.url,
  }));
  const storeUrl = isActive && slug ? PATHS.product(slug) : catalogUrl;
  const statusFilterUrl = isPending
    ? `${PATHS.admin.products}?tab=pending`
    : `${PATHS.admin.products}?tab=all&status=${status}`;

  return (
    <div
      data-dialog-section="surface"
      className={productDetailSectionStyles.summary}
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
        <ImageViewerTrigger
          src={imageUrl}
          items={viewerItems.length ? viewerItems : undefined}
          title={name}
          className="group relative size-20 sm:size-24 rounded-xl overflow-hidden border border-line bg-paper shrink-0 shadow-elevation-1 hover:border-brand/40 transition-colors"
        >
          <MediaImage
            src={imageUrl}
            alt={name}
            sizes="96px"
            imageClassName="object-cover group-hover:scale-105 transition-transform"
          />
          <div className="absolute inset-0 bg-media-scrim/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-media-ink">
            <Expand className="size-4 drop-shadow" aria-hidden />
          </div>
        </ImageViewerTrigger>

        <div className="min-w-0 flex-1 space-y-2">
          <ProductHeroBadges
            status={status}
            statusFilterUrl={statusFilterUrl}
            isPending={isPending}
            brand={brand}
            categoryName={categoryName}
            categoryId={categoryId}
            category={category}
            onCategoryClick={onCategoryClick}
          />

          {typeof product.id === "string" && (
            <RecordDetailCopyButton
              value={product.id}
              label="Copy product ID"
            />
          )}
          {showTitle && (
            <h2 className="text-lg sm:text-xl font-bold text-ink tracking-tight line-clamp-2">
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand hover:underline inline-flex items-center gap-1.5 transition-colors tap-target"
              >
                <span>{name}</span>
                <ExternalLink className="size-4 opacity-60 inline shrink-0" />
              </a>
            </h2>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-caption text-ink-muted">
            {avgRating != null && avgRating > 0 && (
              <a
                href={`${PATHS.admin.reviews}?search=${encodeURIComponent(name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 font-semibold text-ink hover:text-brand transition-colors tap-target"
              >
                <Star className="size-3.5 fill-warning text-warning" />
                <span>{avgRating.toFixed(1)}</span>
                <span className="text-ink-muted font-normal">
                  ({reviewCount} reviews)
                </span>
                <ExternalLink className="size-2.5 opacity-60" />
              </a>
            )}
            {slug && (
              <div className="inline-flex items-center gap-1 font-mono text-caption tap-target">
                <span className="text-ink-muted">slug:</span>
                <span className="text-ink font-medium">{slug}</span>
                <RecordDetailCopyButton value={slug} label="Copy slug" />
              </div>
            )}
          </div>
        </div>

        <ProductHeroPriceBadge
          displayPrice={displayPrice}
          compareAtPrice={compareAtPrice}
          discountPercent={discountPercent}
          stock={stock}
        />
      </div>

      <div className="pt-2 border-t border-line/60 flex items-center justify-between flex-wrap gap-2 text-caption">
        <span className="text-ink-muted">
          Open the full product view in a new tab
        </span>
        <a
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line-strong/80 bg-surface text-ink font-semibold hover:border-brand hover:bg-brand-subtle hover:text-brand transition-all shadow-elevation-1 tap-target"
        >
          <ExternalLink className="size-3.5 text-brand" />
          <span>
            {isActive ? "View on Storefront" : "View in Admin Catalog"}
          </span>
        </a>
      </div>
    </div>
  );
}
