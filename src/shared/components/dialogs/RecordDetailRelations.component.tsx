"use client";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { adminVendorViewLabels } from "@/shared/constants/labels/adminVendorView";
import { useExpandableList } from "@/shared/hooks/dialogs/useExpandableList.hook";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useRecordRelation } from "@/shared/hooks/dialogs/useRecordRelation.hook";
import {
  getRecordRelations,
  type RecordRelation,
  type RelatedItem,
} from "@/shared/utils/formatting/recordRelations";
import { recordRelationsStyles as styles } from "@/shared/styles/dialogs/recordRelations.styles";
import { RecordDetailCopyButton } from "./RecordDetailCopyButton.component";

export function RelatedRecordCard({ item }: { item: RelatedItem }) {
  return (
    <div className={styles.card}>
      <div className={styles.image}>
        <PreviewableMediaImage
          src={item.imageUrl}
          alt={item.name}
          sizes="48px"
          imageClassName={styles.imageContent}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.name}>
          {item.href ? (
            <Link
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand hover:underline tap-target"
            >
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </p>
        {item.path && <p className={styles.path}>{item.path}</p>}
        {item.unavailable && (
          <p className={styles.path}>Deleted or inaccessible record</p>
        )}
      </div>
      {item.href && (
        <Link
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.name}`}
          className="inline-flex items-center justify-center rounded-md p-1.5 text-brand hover:bg-brand/10 transition-colors tap-target"
        >
          <ExternalLink className="size-4" aria-hidden />
        </Link>
      )}
      <RecordDetailCopyButton value={item.id} label={`Copy ${item.name} ID`} />
    </div>
  );
}

function RelatedRecordList({ items }: { items: RelatedItem[] }) {
  return items.map((item, index) => (
    <RelatedRecordCard key={`${item.id}-${index}`} item={item} />
  ));
}

export function RecordDetailRelation({
  relation,
  limit,
}: {
  relation: RecordRelation;
  limit?: number;
}) {
  const view = useRecordRelation(relation);
  const list = useExpandableList(view.items, limit);
  return (
    <section
      data-dialog-section="surface"
      className={styles.section}
      aria-label={relation.label}
    >
      <div className={styles.heading}>
        <span>{relation.label}</span>
        <div className={styles.meta}>
          <span>{relation.ids.length}</span>
          <RecordDetailCopyButton
            value={view.copyAll}
            label={`Copy all ${relation.label} IDs`}
          />
        </div>
      </div>
      <div className={styles.list}>
        <RelatedRecordList items={list.shown} />
      </div>
      {list.collapsible ? (
        <button
          type="button"
          className={styles.expandButton}
          aria-expanded={list.expanded}
          onClick={list.toggle}
        >
          {list.expanded
            ? adminVendorViewLabels.showLess
            : formatLabel(adminVendorViewLabels.showAll, {
                count: view.items.length,
              })}
        </button>
      ) : null}
    </section>
  );
}

export function RecordDetailRelations({
  record,
  limit,
}: {
  record: Record<string, unknown>;
  /** Show this many of each relation until asked for the rest. */
  limit?: number;
}) {
  return (
    <div className={styles.stack}>
      <RecordDetailRelationList record={record} limit={limit} />
    </div>
  );
}

function RecordDetailRelationList({
  record,
  limit,
}: {
  record: Record<string, unknown>;
  limit?: number;
}) {
  return getRecordRelations(record).map((relation) => (
    <RecordDetailRelation
      key={relation.key}
      relation={relation}
      limit={limit}
    />
  ));
}
