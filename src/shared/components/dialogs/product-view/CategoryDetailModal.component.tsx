"use client";

import { productDetailSectionStyles } from "@/shared/styles/dialogs/dialogComponents.styles";
import { ChevronRight, ExternalLink, FolderTree } from "lucide-react";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { Button } from "@/shared/components/ui/button";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { useCategoryDetail } from "../../../hooks/dialogs/useCategoryDetail.hook";
import { RecordDetailCopyButton } from "../RecordDetailCopyButton.component";
import { ProductCategoryMetrics } from "./ProductCategoryMetrics.component";

export interface CategoryModalTarget {
  id?: string | null;
  name?: string | null;
  slug?: string | null;
  preview?: Record<string, unknown> | null;
}

interface CategoryDetailModalProps {
  target: CategoryModalTarget | null;
  onClose: () => void;
  onSelectCategory?: (next: CategoryModalTarget) => void;
}

export function CategoryDetailModal({
  target,
  onClose,
  onSelectCategory,
}: CategoryDetailModalProps) {
  const categoryId = target?.id ?? null;
  const { fetched, isLoading } = useCategoryDetail(categoryId);

  const cat = (fetched ?? target?.preview ?? {}) as Record<string, unknown>;
  const name = String(cat.name ?? target?.name ?? "Category Details");
  const slug = typeof cat.slug === "string" ? cat.slug : (target?.slug ?? null);
  const status = typeof cat.status === "string" ? cat.status : null;
  const description =
    typeof cat.description === "string" ? cat.description : null;
  const imageUrl = typeof cat.imageUrl === "string" ? cat.imageUrl : null;
  const parent = (cat.parent as Record<string, unknown>) ?? null;
  const parentId = typeof parent?.id === "string" ? parent.id : null;
  const parentName = typeof parent?.name === "string" ? parent.name : null;

  return (
    <ViewDetailsDialog
      open={Boolean(target)}
      onOpenChange={(open) => !open && onClose()}
      icon={FolderTree}
      title={name}
      size="xl"
      footer={
        <div className="flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-xl"
            onClick={onClose}
          >
            {LABELS.done}
          </Button>
        </div>
      }
    >
      <div
        data-dialog-section="surface"
        className={productDetailSectionStyles.summary}
      >
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <div className="relative size-16 sm:size-20 rounded-xl overflow-hidden border border-line bg-paper shrink-0">
            <PreviewableMediaImage
              src={imageUrl}
              alt={name}
              sizes="80px"
              imageClassName="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-caption font-semibold text-brand">
                <FolderTree className="size-3.5" /> Category
              </span>
              {status && <StatusBadge status={status} />}
              {isLoading && (
                <span className="text-caption text-ink-muted">
                  Refreshing...
                </span>
              )}
            </div>
            {parentName && (
              <div className="flex items-center gap-1 text-caption text-ink-muted">
                {parentId && onSelectCategory ? (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCategory({
                        id: parentId,
                        name: parentName,
                        preview: parent,
                      })
                    }
                    className="hover:text-brand hover:underline tap-target"
                  >
                    {parentName}
                  </button>
                ) : (
                  <span>{parentName}</span>
                )}
                <ChevronRight className="size-3" />
              </div>
            )}
            {slug && (
              <div className="flex items-center gap-1.5 font-mono text-caption text-ink-muted">
                <span>slug: {slug}</span>
                <RecordDetailCopyButton
                  value={slug}
                  label="Copy category slug"
                />
              </div>
            )}
          </div>
        </div>
        {description && (
          <p className="text-body-sm text-ink-muted pt-3 border-t border-line/60 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <ProductCategoryMetrics
        category={cat}
        secondaryCategories={[]}
        onSelectCategory={() => {}}
      />

      <div className={productDetailSectionStyles.links}>
        {categoryId && (
          <a
            href={`${PATHS.admin.products}?tab=all&categoryId=${categoryId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line-strong/80 bg-surface text-ink text-caption font-semibold hover:border-brand hover:bg-brand-subtle hover:text-brand transition-all tap-target"
          >
            <span>Filter Products in Category</span>
            <ExternalLink className="size-3.5" />
          </a>
        )}
        <a
          href={`${PATHS.admin.categories}?search=${encodeURIComponent(name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line-strong/80 bg-surface text-ink text-caption font-semibold hover:border-brand hover:bg-brand-subtle hover:text-brand transition-all tap-target"
        >
          <span>Open Categories Manager</span>
          <ExternalLink className="size-3.5" />
        </a>
      </div>
    </ViewDetailsDialog>
  );
}
