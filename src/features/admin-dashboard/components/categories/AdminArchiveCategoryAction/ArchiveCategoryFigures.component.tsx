"use client";

import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useArchiveCategoryDescription } from "../../../hooks/categories/useArchiveCategoryDescription.hook";
import { archiveFigures } from "../../../utils/categories/archiveFigures";
import { archiveFiguresStyles as styles } from "../../../styles/categories/archiveFigures.styles";
import { ArchiveFigureList } from "./ArchiveFigureList.component";

/** What archiving the category reaches, counted over everything under it. */
export function ArchiveCategoryFigures({ categoryId }: { categoryId: string }) {
  const { impact, failed } = useArchiveCategoryDescription(categoryId);

  if (failed) {
    return (
      <p role="alert" className={styles.error}>
        {LABELS.categoryImpactFailed}
      </p>
    );
  }
  if (!impact) {
    return <p className={styles.note}>{LABELS.categoryImpactLoading}</p>;
  }

  const secondary = impact.secondaryCount ? (
    <p className={styles.note}>
      {formatLabel(LABELS.categoryImpactSecondaryArchive, {
        count: String(impact.secondaryCount),
      })}
    </p>
  ) : null;

  return (
    <div>
      <ArchiveFigureList figures={archiveFigures(impact)} />
      {secondary}
    </div>
  );
}
