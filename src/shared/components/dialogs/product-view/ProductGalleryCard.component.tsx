"use client";

import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { productDetailSectionStyles } from "@/shared/styles/dialogs/dialogComponents.styles";
import { Expand, Image as ImageIcon } from "lucide-react";
import { MediaImage } from "@/shared/components/media/MediaImage.component";

interface ProductGalleryCardProps {
  product: Record<string, unknown>;
}

interface ResolvedImage {
  url: string;
  isPrimary: boolean;
  variantSku?: string;
}

export function extractAllProductImages(
  product: Record<string, unknown>,
): ResolvedImage[] {
  const variantSkuById = new Map<string, string>();
  if (Array.isArray(product.variants)) {
    for (const v of product.variants) {
      if (v && typeof v === "object" && "id" in v && "sku" in v) {
        const id = (v as { id?: unknown }).id;
        const sku = (v as { sku?: unknown }).sku;
        if (typeof id === "string" && typeof sku === "string") {
          variantSkuById.set(id, sku);
        }
      }
    }
  }

  const images: ResolvedImage[] = [];
  const seen = new Set<string>();

  const add = (url: unknown, isPrimary = false, variantId?: unknown) => {
    if (typeof url === "string" && url.trim() && !seen.has(url.trim())) {
      seen.add(url.trim());
      const variantSku =
        typeof variantId === "string"
          ? variantSkuById.get(variantId)
          : undefined;
      images.push({ url: url.trim(), isPrimary, variantSku });
    }
  };

  if (typeof product.imageUrl === "string") {
    add(product.imageUrl, true);
  }

  if (Array.isArray(product.images)) {
    for (const it of product.images) {
      if (typeof it === "string") {
        add(it, false);
      } else if (typeof it?.url === "string") {
        add(it.url, Boolean(it.isPrimary), it.variantId);
      }
    }
  }

  return images;
}

export function ProductGalleryCard({ product }: ProductGalleryCardProps) {
  const images = extractAllProductImages(product);
  if (images.length === 0) return null;
  const viewerItems = images.map((img) => ({ ...img, id: img.url }));

  return (
    <div
      data-dialog-section="surface"
      className={productDetailSectionStyles.denseSection}
    >
      <div className="flex items-center justify-between pb-2 border-b border-line/60">
        <div className="flex items-center gap-2 text-ink font-semibold text-body-sm">
          <ImageIcon className="size-4 text-brand" aria-hidden />
          <span>Product Gallery</span>
        </div>
        <span className="text-caption font-mono px-2 py-0.5 rounded-full bg-paper border border-line text-ink-muted">
          {images.length} {images.length === 1 ? "photo" : "photos"}
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {images.map((img, i) => (
          <ImageViewerTrigger
            key={img.url}
            items={viewerItems}
            index={i}
            title={typeof product.name === "string" ? product.name : undefined}
            className="group relative size-24 sm:size-28 rounded-xl overflow-hidden border border-line bg-paper hover:border-brand/40 transition-all shadow-elevation-1 shrink-0"
          >
            <MediaImage
              src={img.url}
              alt={`Product photo ${i + 1}`}
              sizes="112px"
              imageClassName="object-cover group-hover:scale-105 transition-transform duration-200"
            />
            {img.isPrimary && (
              <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-brand backdrop-blur-xs text-caption font-bold text-on-brand shadow-elevation-1">
                Primary
              </span>
            )}
            {img.variantSku && (
              <span className="absolute inset-x-1 bottom-1 truncate rounded bg-media-scrim/80 px-1.5 py-0.5 text-center font-mono text-caption font-medium text-media-ink backdrop-blur-xs">
                {img.variantSku}
              </span>
            )}
            <div className="absolute inset-0 bg-media-scrim/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-media-ink">
              <Expand className="size-4 drop-shadow" aria-hidden />
            </div>
          </ImageViewerTrigger>
        ))}
      </div>
    </div>
  );
}
