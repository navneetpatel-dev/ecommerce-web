"use client";

import { MessageSquare } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { Textarea } from "@/shared/components/ui/textarea";
import { CharacterCount } from "@/shared/components/forms/CharacterCount.component";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import type { QnaEditDialogState } from "../../hooks/edit/useQnaEditing.hook";

/** Edit a question or an answer; same limits and counter as posting. */
export function EditPostDialog({ state }: { state: QnaEditDialogState }) {
  const countId = `${state.fieldId}-count`;

  return (
    <AppDialog
      open={state.open}
      onOpenChange={state.onOpenChange}
      icon={MessageSquare}
      eyebrow="Q&A"
      title={state.title}
      description={LABELS.editRemoderationHint}
      size="md"
      submitting={state.isPending}
      onSubmit={state.onSubmit}
      submitLabel={LABELS.saveChanges}
      submitDisabled={!state.canSave}
    >
      <AppDialogSection title={state.label} icon={MessageSquare}>
        <Textarea
          id={state.fieldId}
          aria-label={state.label}
          value={state.draft}
          onChange={state.onDraftChange}
          rows={4}
          maxLength={state.limits.max}
          aria-describedby={countId}
        />
        <CharacterCount
          id={countId}
          value={state.draft}
          limits={state.limits}
        />
        <FormError error={state.error} fallback={LABELS.couldNotSaveEdit} />
      </AppDialogSection>
    </AppDialog>
  );
}
