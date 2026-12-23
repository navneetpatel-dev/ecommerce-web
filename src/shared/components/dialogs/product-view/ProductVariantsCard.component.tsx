"use client";

import { productDetailSectionStyles } from "@/shared/styles/dialogs/dialogComponents.styles";
import { ExternalLink, Layers } from "lucide-react";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { PATHS } from "@/shared/constants/paths/paths";
import { RecordDetailCopyButton } from "../RecordDetailCopyButton.component";

interface VariantAttributeMap {
  [key: string]: string;
}

interface ProductVariantItem {
  id?: string;
  sku?: string;
  price?: number;
  stock?: number;
  lowStockAt?: number;
  displayPrice?: number;
  attributes?: VariantAttributeMap;
  weightGrams?: number;
}

interface ProductVariantsCardProps {
  product: Record<string, unknown>;
  audience?: "admin" | "vendor";
}

export function ProductVariantsCard({
  product,
  audience = "admin",
}: ProductVariantsCardProps) {
  const variants = Array.isArray(product.variants)
    ? (product.variants as ProductVariantItem[])
    : [];

  if (variants.length === 0) return null;
  const inventoryPath =
    audience === "vendor" ? PATHS.vendor.inventory : PATHS.admin.inventory;

  const imageByVariantId = new Map<string, string>();
  if (Array.isArray(product.images)) {
    for (const img of product.images) {
      if (
        img &&
        typeof img === "object" &&
        "variantId" in img &&
        "url" in img &&
        typeof (img as { variantId?: unknown }).variantId === "string" &&
        typeof (img as { url?: unknown }).url === "string"
      ) {
        const vid = (img as { variantId: string }).variantId;
        if (!imageByVariantId.has(vid)) {
          imageByVariantId.set(vid, (img as { url: string }).url);
        }
      }
    }
  }

  return (
    <div
      data-dialog-section="surface"
      className={productDetailSectionStyles.denseSection}
    >
      <div className="flex items-center justify-between pb-2 border-b border-line/60">
        <div className="flex items-center gap-2 text-ink font-semibold text-body-sm">
          <Layers className="size-4 text-brand" aria-hidden />
          <span>Variants & Inventory Matrix</span>
        </div>
        <span className="text-caption font-mono px-2 py-0.5 rounded-full bg-paper border border-line text-ink-muted">
          {variants.length} {variants.length === 1 ? "variant" : "variants"}
        </span>
      </div>

      <div className="space-y-2">
        {variants.map((v, idx) => {
          const sku = v.sku ?? `Variant ${idx + 1}`;
          const price = v.displayPrice ?? v.price;
          const stock = v.stock;
          const lowStockAt = v.lowStockAt;
          const attributes =
            v.attributes && typeof v.attributes === "object"
              ? Object.entries(v.attributes)
              : [];

          const thumbUrl = v.id ? imageByVariantId.get(v.id) : undefined;

          return (
            <div
              key={v.id ?? idx}
              className={productDetailSectionStyles.companyRow}
            >
              <div className="flex items-start gap-3 min-w-0">
                {thumbUrl ? (
                  <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-line bg-paper">
                    <PreviewableMediaImage
                      src={thumbUrl}
                      alt={sku}
                      sizes="40px"
                      imageClassName="object-cover"
                    />
                  </div>
                ) : null}
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={`${inventoryPath}?search=${encodeURIComponent(sku)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Search ${sku} in inventory in new tab`}
                      className="inline-flex items-center gap-1 font-mono text-caption font-semibold text-ink bg-surface px-2 py-0.5 rounded border border-line hover:border-brand hover:text-brand hover:bg-brand-subtle transition-all tap-target"
                    >
                      <span>{sku}</span>
                      <ExternalLink className="size-2.5 opacity-60" />
                    </a>
                    <RecordDetailCopyButton value={sku} label="Copy SKU" />

                    {attributes.map(([attrKey, attrVal]) => (
                      <span
                        key={attrKey}
                        className="inline-flex items-center gap-1 text-caption px-2 py-0.5 rounded-md bg-surface text-ink-muted border border-line"
                      >
                        <strong className="text-ink font-medium">
                          {attrKey}:
                        </strong>{" "}
                        <span>{attrVal}</span>
                      </span>
                    ))}
                  </div>

                  {v.weightGrams != null && (
                    <p className="text-caption text-ink-muted">
                      Weight: {v.weightGrams}g
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                {price != null && (
                  <span className="font-bold text-sm text-ink tabular-nums">
                    {formatInr(price)}
                  </span>
                )}
                <span
                  className={`px-2 py-0.5 rounded text-caption font-semibold ${
                    stock === 0
                      ? "bg-danger-subtle text-danger border border-danger/30"
                      : stock != null &&
                          lowStockAt != null &&
                          stock <= lowStockAt
                        ? "bg-warning-subtle text-warning border border-warning/30"
                        : "bg-success-subtle text-success border border-success/30"
                  }`}
                >
                  {stock == null
                    ? "Stock unavailable"
                    : stock === 0
                      ? "Out of Stock"
                      : `${stock} in stock`}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
