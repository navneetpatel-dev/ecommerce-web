"use client";
import type { MouseEventHandler } from "react";
import { Button } from "@/shared/components/ui/button";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import type { ImportHistory as History } from "../../types/imports/import.types";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
function HistoryRows({
  items,
  onResume,
}: {
  items: History[];
  onResume: MouseEventHandler<HTMLButtonElement>;
}) {
  return items.map((item) => (
    <div className={s.header} key={item.id}>
      <div>
        <p className={s.groupTitle}>{item.filename}</p>
        <p className={s.hint}>
          {item.status} · {formatDateTime(item.createdAt)}
        </p>
      </div>
      <Button size="sm" variant="outline" value={item.id} onClick={onResume}>
        Open import
      </Button>
    </div>
  ));
}
export function ImportHistory({
  items,
  onResume,
}: {
  items: History[];
  onResume: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <section className={s.card}>
      <h2 className={s.heading}>Recent imports</h2>
      <p className={s.hint}>
        Your latest 50 sessions. Uncommitted image uploads are retained for 30
        days. Reopen a session to see progress, download errors, or correct
        failed products.
      </p>
      <div className={s.scroll}>
        <HistoryRows items={items} onResume={onResume} />
      </div>
    </section>
  );
}
