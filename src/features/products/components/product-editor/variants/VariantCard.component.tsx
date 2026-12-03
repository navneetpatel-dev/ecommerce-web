"use client";

import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import type { ReactNode } from "react";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { variantsEditorStyles } from "../../../styles/product-editor/variantsEditor.styles";

interface VariantCardProps {
  title: string;
  imageUrl?: string;
  actions: ReactNode;
  children: ReactNode;
}

/** One variant: a title and its actions on top, the fields below. */
export function VariantCard({
  title,
  imageUrl,
  actions,
  children,
}: VariantCardProps) {
  return (
    <section className={variantsEditorStyles.card}>
      <header className={variantsEditorStyles.cardHeader}>
        <div className="flex min-w-0 items-center gap-2.5">
          {imageUrl ? (
            <ImageViewerTrigger
              src={imageUrl}
              title={title}
              className="relative size-9 shrink-0 overflow-hidden rounded-md border border-line"
            >
              <MediaImage
                src={imageUrl}
                alt={title}
                imageClassName="object-cover"
              />
            </ImageViewerTrigger>
          ) : null}
          <h4 className={variantsEditorStyles.cardTitle}>{title}</h4>
        </div>
        <div className={variantsEditorStyles.cardActions}>{actions}</div>
      </header>
      {children}
    </section>
  );
}
