"use client";

import type { ChangeEvent } from "react";
import { MessageSquarePlus, StickyNote } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FormFieldFrame } from "@/shared/components/forms";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Textarea } from "@/shared/components/ui/textarea";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { adminNotesStyles as styles } from "../../../styles/controls/adminNotes.styles";
import {
  NOTE_MAX_LENGTH,
  useAdminNotesPanel,
} from "../../../hooks/controls/useAdminNotesPanel.hook";
import type { AdminEntityKind } from "../../../types/controls/adminControls.types";
import { AdminPager } from "../AdminPager.component";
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
      <div className={panel.titleRow}>
        <StickyNote className={panel.titleIcon} aria-hidden />
        <h2 id={`notes-${entityId}`} className={panel.title}>
          {copy.title}
        </h2>
      </div>
      <p className={panel.hint}>{copy.hint}</p>

      <div className={styles.composer}>
        <FormFieldFrame
          label={copy.title}
          htmlFor={`note-draft-${entityId}`}
          counter={{ value: state.draft, max: NOTE_MAX_LENGTH }}
        >
          <Textarea
            id={`note-draft-${entityId}`}
            value={state.draft}
            onChange={changeDraft}
            rows={3}
            maxLength={NOTE_MAX_LENGTH}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
          />
        </FormFieldFrame>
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
            className={styles.addButton}
            disabled={!state.draftReady || state.submitting}
            onClick={state.submitDraft}
          >
            {copy.add}
          </Button>
        </div>
      </div>

      <div className={styles.listSection}>
        {notes.isPending ? (
          <Skeleton className={panel.skeletonLg} />
        ) : notes.isError ? (
          <QueryErrorAlert
            error={notes.error}
            fallback={copy.couldNotLoad}
            onRetry={notes.refetch}
          />
        ) : items.length === 0 ? (
          <div className={panel.emptyBox}>
            <div className={panel.emptyIconWrap}>
              <MessageSquarePlus className={panel.emptyIcon} aria-hidden />
            </div>
            <p className={panel.empty}>{copy.empty}</p>
          </div>
        ) : (
          <AdminNotesList
            notes={items}
            onSave={state.saveEdit}
            onTogglePin={state.togglePin}
            onDelete={state.removeNote}
          />
        )}
      </div>

      <AdminPager
        page={state.page}
        totalPages={totalPages}
        onPrevious={previousPage}
        onNext={nextPage}
        disabled={notes.isFetching}
      />
    </section>
  );
}
