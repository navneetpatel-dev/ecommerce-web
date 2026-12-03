"use client";
import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import Link from "next/link";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";
import { Button } from "@/shared/components/ui/button";
import {
  ViewDetailsDialog,
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type {
  ImportGroup,
  ImportDraft,
} from "../../types/imports/import.types";
import { useImportPreview } from "../../hooks/imports/useImportPreview.hook";
import { ImportImageAssignment } from "./ImportImageAssignment.component";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
type Props = {
  groups: ImportGroup[];
  draft: ImportDraft;
  assign: (key: string, images: ImportDraft["imageOverrides"][string]) => void;
  disabled: boolean;
  productPath: string;
};
function GroupIssues({ group }: { group: ImportGroup }) {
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
function VariantPreview({ group }: { group: ImportGroup }) {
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
function AssignedImages({ group }: { group: ImportGroup }) {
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

function ImportResultDetails({
  group,
  productPath,
}: Pick<Props, "productPath"> & { group: ImportGroup }) {
  const draftHref = group.productId
    ? `${productPath}?edit=${group.productId}`
    : null;
  const facts = [
    { label: "Status", value: group.status },
    { label: "Product key", value: group.key },
    { label: "Category", value: group.category },
    { label: "Source rows", value: group.lines.join(", ") },
  ];

  return (
    <ViewDetailsDialog
      title={group.name}
      description="Product import result"
      size="xl"
      trigger={
        <Button
          variant="outline"
          size="sm"
          aria-label={`View import result for ${group.name}`}
        >
          View result details
        </Button>
      }
    >
      <ViewDetailsSection title="Import details">
        <ViewDetailsFacts facts={facts} />
      </ViewDetailsSection>
      {group.variants.length > 0 && (
        <ViewDetailsSection title="Variants">
          <ul className={s.list}>
            <VariantPreview group={group} />
          </ul>
        </ViewDetailsSection>
      )}
      {group.issues.length > 0 || group.warnings.length > 0 || group.error ? (
        <ViewDetailsSection title="Validation and warnings">
          <GroupIssues group={group} />
        </ViewDetailsSection>
      ) : null}
      {draftHref ? (
        <Link href={draftHref} className={s.link}>
          View created draft
        </Link>
      ) : null}
    </ViewDetailsDialog>
  );
}

function GroupCards({ groups, draft, assign, disabled, productPath }: Props) {
  return groups.map((group) => (
    <article className={s.group} key={group.key}>
      <div className={s.header}>
        <div>
          <h3 className={s.groupTitle}>{group.name}</h3>
          <p className={s.hint}>
            Product key: {group.key} · Category: {group.category} · Source rows{" "}
            {group.lines.join(", ")}
          </p>
        </div>
        <div className={s.controls}>
          <span className={s.badge}>{group.status}</span>
          <ImportResultDetails group={group} productPath={productPath} />
        </div>
      </div>
      {group.product ? (
        <p className={s.hint}>
          {group.product.description} · MRP{" "}
          {group.product.compareAtPrice != null
            ? formatInr(group.product.compareAtPrice)
            : "not supplied"}
        </p>
      ) : null}
      <ul className={s.list}>
        <VariantPreview group={group} />
      </ul>
      <div className={s.gallery}>
        <AssignedImages group={group} />
      </div>
      <GroupIssues group={group} />
      {group.productId ? (
        <Link
          className={s.link}
          href={`${productPath}?edit=${group.productId}`}
        >
          View created draft
        </Link>
      ) : (
        <ImportImageAssignment
          group={group}
          assets={draft.assets}
          overrides={draft.imageOverrides}
          assign={assign}
          disabled={disabled}
        />
      )}
    </article>
  ));
}
export function ImportPreview(props: Props) {
  const page = useImportPreview(props.groups);
  return (
    <section className={s.card} aria-labelledby="import-preview-title">
      <h2 id="import-preview-title" className={s.heading}>
        4. Review products and variants
      </h2>
      <div className={filterFieldGridStyles.three}>
        <FormFieldFrame label="Show results" htmlFor="import-preview-filter">
          <Select value={page.filter} onValueChange={page.chooseFilter}>
            <SelectTrigger id="import-preview-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All products</SelectItem>
              <SelectItem value="READY">Ready</SelectItem>
              <SelectItem value="BLOCKED">Needs correction</SelectItem>
              <SelectItem value="CREATED">Created</SelectItem>
              <SelectItem value="FAILED">Failed to create</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
            </SelectContent>
          </Select>
        </FormFieldFrame>
      </div>
      <p role="status" className={s.hint}>
        {page.count} products · Page {page.currentPage} of {page.totalPages}
      </p>
      <GroupCards {...props} groups={page.groups} />
      <div className={s.row}>
        <Button
          variant="outline"
          onClick={page.previous}
          disabled={page.currentPage === 1}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          onClick={page.next}
          disabled={page.currentPage === page.totalPages}
        >
          Next
        </Button>
      </div>
    </section>
  );
}
