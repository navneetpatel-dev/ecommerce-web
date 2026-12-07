"use client";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { adminTagsStyles as styles } from "../../../styles/controls/adminTags.styles";
import { useAdminTagsEditor } from "../../../hooks/controls/useAdminTagsEditor.hook";
import type { AdminEntityKind } from "../../../types/controls/adminControls.types";
import { AdminTagChips } from "./AdminTagChips.component";
import { AdminTagSuggestions } from "./AdminTagSuggestions.component";

const copy = adminControlsLabels.tags;

interface AdminTagsEditorProps {
  kind: AdminEntityKind;
  entityId: string;
}

/** Short labels on a user or vendor, to find them again from the list. */
export function AdminTagsEditor({ kind, entityId }: AdminTagsEditorProps) {
  const state = useAdminTagsEditor(kind, entityId);
  const hint = state.invalid
    ? copy.invalid
    : state.atLimit
      ? copy.limit
      : copy.hint;

  return (
    <section className={panel.section} aria-labelledby={`tags-${entityId}`}>
      <h2 id={`tags-${entityId}`} className={panel.title}>
        {copy.title}
      </h2>
      <p className={state.invalid ? panel.errorText : panel.hint}>{hint}</p>

      {state.tags.isError ? (
        <QueryErrorAlert
          error={state.tags.error}
          fallback={copy.couldNotLoad}
          onRetry={state.tags.refetch}
        />
      ) : state.current.length === 0 ? (
        <p className={panel.empty}>{copy.empty}</p>
      ) : (
        <AdminTagChips
          tags={state.current}
          disabled={state.saving}
          onRemove={state.remove}
        />
      )}

      <div className={styles.inputRow}>
        <Input
          className={styles.input}
          value={state.input}
          onChange={state.changeInput}
          onKeyDown={state.pressKey}
          placeholder={copy.addPlaceholder}
          aria-label={copy.add}
          aria-invalid={state.invalid}
          maxLength={40}
          disabled={state.atLimit}
        />
        <Button
          type="button"
          size="sm"
          disabled={!state.canAdd || state.saving}
          onClick={state.add}
        >
          {copy.add}
        </Button>
      </div>
      <AdminTagSuggestions
        tags={state.suggestions}
        disabled={state.saving || state.atLimit}
        onPick={state.pickSuggestion}
      />
    </section>
  );
}
