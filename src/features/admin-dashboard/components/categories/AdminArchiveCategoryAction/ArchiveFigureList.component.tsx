import { Fragment } from "react";
import { archiveFiguresStyles as styles } from "../../../styles/categories/archiveFigures.styles";

export function ArchiveFigureList({
  figures,
}: {
  figures: { label: string; count: number }[];
}) {
  const rows = figures.map((figure) => (
    <Fragment key={figure.label}>
      <dt className={styles.term}>{figure.label}</dt>
      <dd className={styles.count}>{figure.count}</dd>
    </Fragment>
  ));
  return <dl className={styles.list}>{rows}</dl>;
}
