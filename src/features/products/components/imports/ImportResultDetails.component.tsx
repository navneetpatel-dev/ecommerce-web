"use client";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import {
  ViewDetailsDialog,
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import type { ImportGroup } from "../../types/imports/import.types";
import { GroupIssues, VariantPreview } from "./ImportGroupParts.component";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";

interface ImportResultDetailsProps {
  group: ImportGroup;
  productPath: string;
}

/** The "View result details" dialog for one imported product group. */
export function ImportResultDetails({
  group,
  productPath,
}: ImportResultDetailsProps) {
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
