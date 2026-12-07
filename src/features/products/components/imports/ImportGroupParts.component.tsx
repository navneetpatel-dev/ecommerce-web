"use client";
import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { ImportGroup } from "../../types/imports/import.types";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";

/** What is wrong with a product group (row errors, warnings, a failure message). */
export function GroupIssues({ group }: { group: ImportGroup }) {
  return (
    <>
      <ul className={s.list}>
        {group.issues.map((issue, i) => (
          <li className={s.error} key={i}>
            Source row {issue.line}
            {issue.sku ? ` · ${issue.sku}` : ""} · {issue.field}
            {issue.value ? ` (${issue.value})` : ""}: {issue.message}
          </li>
        ))}
      </ul>
      {group.warnings.map((warning) => (
        <p className={s.warning} key={warning}>
          {warning}
        </p>
      ))}
      {group.error ? <p className={s.error}>{group.error}</p> : null}
    </>
  );
}

/** One line per variant: SKU, options, prices, stock and weight. */
export function VariantPreview({ group }: { group: ImportGroup }) {
  return group.variants.map((variant, index) => (
    <li key={variant.sku}>
      {variant.sku} ·{" "}
      {Object.entries(variant.attributes)
        .map(([key, value]) => `${key}: ${value}`)
        .join(", ") || "Default option"}{" "}
      · {formatInr(variant.price)} before GST ·{" "}
      {group.displayPrices[index] != null
        ? `${formatInr(group.displayPrices[index]!)} customer price`
        : "Customer price pending validation"}{" "}
      · Stock {variant.stock} · Weight {variant.weightGrams ?? 500} g
    </li>
  ));
}

/** The images matched to a product group, with the first marked as primary. */
export function AssignedImages({ group }: { group: ImportGroup }) {
  const items = group.images.map(({ url, filename }, index) => ({
    id: String(index),
    url,
    alt: filename,
  }));
  return group.images.map((image, index) => (
    <figure key={`${image.filename}:${image.sku || ""}`}>
      <ImageViewerTrigger items={items} index={index} title={group.name}>
        <SafeImage
          src={image.url}
          alt={`${group.name}: ${image.filename}`}
          width={160}
          height={160}
          className={s.image}
        />
      </ImageViewerTrigger>
      <figcaption className={s.filename}>
        {index === 0 ? "Primary · " : ""}
        {image.filename} · {image.sku || "All variants"}
      </figcaption>
    </figure>
  ));
}
