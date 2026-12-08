"use client";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import Link from "next/link";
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
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type {
  ImportGroup,
  ImportDraft,
} from "../../types/imports/import.types";
import { useImportPreview } from "../../hooks/imports/useImportPreview.hook";
import { ImportImageAssignment } from "./ImportImageAssignment.component";
import {
  AssignedImages,
  GroupIssues,
  VariantPreview,
} from "./ImportGroupParts.component";
import { ImportResultDetails } from "./ImportResultDetails.component";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
type Props = {
  groups: ImportGroup[];
  draft: ImportDraft;
  assign: (key: string, images: ImportDraft["imageOverrides"][string]) => void;
  disabled: boolean;
  productPath: string;
};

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
          <StatusBadge status={group.status} />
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
