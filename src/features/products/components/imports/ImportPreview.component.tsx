"use client";
import Link from "next/link";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { Button } from "@/shared/components/ui/button";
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
  return group.images.map((image, index) => (
    <figure key={`${image.filename}:${image.sku || ""}`}>
      <SafeImage
        src={image.url}
        alt={`${group.name}: ${image.filename}`}
        width={160}
        height={160}
        className={s.image}
      />
      <figcaption className={s.filename}>
        {index === 0 ? "Primary · " : ""}
        {image.filename} · {image.sku || "All variants"}
      </figcaption>
    </figure>
  ));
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
        <span className={s.badge}>{group.status}</span>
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
      <label className={s.label}>
        Show results
        <select
          className={s.input}
          value={page.filter}
          onChange={page.chooseFilter}
        >
          <option value="all">All products</option>
          <option value="READY">Ready</option>
          <option value="BLOCKED">Needs correction</option>
          <option value="CREATED">Created</option>
          <option value="FAILED">Failed to create</option>
          <option value="PENDING">Pending</option>
        </select>
      </label>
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
