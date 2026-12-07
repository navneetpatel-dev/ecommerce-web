"use client";

import type { ChangeEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { adminNotesStyles as styles } from "../../../styles/controls/adminNotes.styles";
import {
  NOTE_MAX_LENGTH,
  useAdminNotesPanel,
} from "../../../hooks/controls/useAdminNotesPanel.hook";
import type { AdminEntityKind } from "../../../types/controls/adminControls.types";
import { AdminNotesList } from "./AdminNotesList.component";

const copy = adminControlsLabels.notes;

interface AdminNotesPanelProps {
  kind: AdminEntityKind;
  entityId: string;
}

/** Private notes on a user or vendor: write one, pin it, edit it, delete it. */
export function AdminNotesPanel({ kind, entityId }: AdminNotesPanelProps) {
  const state = useAdminNotesPanel(kind, entityId);
  const { notes } = state;
  const items = notes.data?.items ?? [];
  const totalPages = notes.data?.totalPages ?? 1;

  const changeDraft = (event: ChangeEvent<HTMLTextAreaElement>) =>
    state.setDraft(event.target.value);
  const previousPage = () => state.setPage(state.page - 1);
  const nextPage = () => state.setPage(state.page + 1);

  return (
    <section className={panel.section} aria-labelledby={`notes-${entityId}`}>
      <h2 id={`notes-${entityId}`} className={panel.title}>
        {copy.title}
      </h2>
      <p className={panel.hint}>{copy.hint}</p>

      <div className={styles.composer}>
        <Textarea
          value={state.draft}
          onChange={changeDraft}
          rows={3}
          maxLength={NOTE_MAX_LENGTH}
          placeholder={copy.placeholder}
          aria-label={copy.placeholder}
        />
        <div className={styles.composerRow}>
          <CheckboxField
            id={`note-pin-${entityId}`}
            checked={state.pinDraft}
            onCheckedChange={state.setPinDraft}
            label={copy.pin}
          />
          <Button
            type="button"
            size="sm"
            disabled={!state.draftReady || state.submitting}
            onClick={state.submitDraft}
          >
            {copy.add}
          </Button>
        </div>
      </div>

      {notes.isError ? (
        <QueryErrorAlert
          error={notes.error}
          fallback={copy.couldNotLoad}
          onRetry={notes.refetch}
        />
      ) : items.length === 0 && !notes.isPending ? (
        <p className={panel.empty}>{copy.empty}</p>
      ) : (
        <AdminNotesList
          notes={items}
          onSave={state.saveEdit}
          onTogglePin={state.togglePin}
          onDelete={state.removeNote}
        />
      )}

      {totalPages > 1 ? (
        <div className={styles.pager}>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={state.page <= 1}
            onClick={previousPage}
          >
            {adminControlsLabels.activity.previous}
          </Button>
          <span>
            {formatLabel(adminControlsLabels.activity.page, {
              page: state.page,
              total: totalPages,
            })}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={state.page >= totalPages}
            onClick={nextPage}
          >
            {adminControlsLabels.activity.next}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
