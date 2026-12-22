"use client";

import { useId, useMemo } from "react";
import { FormSection, FormStack } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import {
  BUG_DESCRIPTION_MAX,
  BUG_STEPS_MAX,
  BUG_TITLE_MAX,
} from "../../constants/form/fieldLimits";
import { useBugReportForm } from "../../hooks/form/useBugReportForm.hook";
import { BugFormHeader } from "./BugFormHeader.component";
import { CharCountedField } from "./BugFormFields.component";
import { BugFormFooter } from "./BugFormFooter.component";
import { bugReportFormStyles } from "../../styles/form/bugReportForm.styles";

type Props = {
  successHref: (id: string) => string;
  targetVendorId?: string;
  /** When true, omit the page H1 (parent already renders one). */
  hideTitle?: boolean;
};

export function BugReportForm(props: Props) {
  const { successHref, targetVendorId, hideTitle = false } = props;
  const draftId = useMemo(() => crypto.randomUUID(), []);

  const titleId = useId();
  const descId = useId();
  const stepsId = useId();

  const form = useBugReportForm({ successHref, targetVendorId });
  const values = form.form.watch();
  const attachments = form.attachments;

  const renderCharCounter = (count: number, max: number) => (
    <p className={bugReportFormStyles.counterText}>
      {formatLabel(LABELS.ticketCharCounter, { count, max })}
    </p>
  );

  const handleAttachmentsChange = (next: typeof attachments) => {
    form.clearAttachmentErrors();
    form.setAttachments(next);
  };

  return (
    <form onSubmit={form.onSubmit} className={bugReportFormStyles.form}>
      <FormStack className={bugReportFormStyles.stack}>
        {hideTitle ? null : (
          <BugFormHeader
            canSubmit={form.canSubmit}
            disableHint={form.disableHint}
            isPending={form.create.isPending}
          />
        )}

        <FormSection
          title={LABELS.bugBasicsSection}
          hint={LABELS.bugBasicsSectionHint}
          columns={1}
        >
          <CharCountedField
            id={titleId}
            label={LABELS.bugTitle}
            required
            value={values.title}
            onChange={form.updateTitle}
            placeholder={LABELS.bugTitlePlaceholder}
            maxLength={BUG_TITLE_MAX}
            error={form.errorFor("title")}
            hasError={Boolean(form.errorFor("title"))}
            counter={renderCharCounter(values.title.length, BUG_TITLE_MAX)}
          />
        </FormSection>

        <FormSection
          title={LABELS.bugDescriptionSection}
          hint={LABELS.bugDescriptionSectionHint}
          columns={2}
        >
          <CharCountedField
            id={descId}
            label={LABELS.bugDescription}
            required
            value={values.description}
            onChange={form.updateDescription}
            placeholder={LABELS.bugDescriptionPlaceholder}
            multilineRows={6}
            maxLength={BUG_DESCRIPTION_MAX}
            error={form.errorFor("description")}
            hasError={Boolean(form.errorFor("description"))}
            counter={renderCharCounter(
              values.description.length,
              BUG_DESCRIPTION_MAX,
            )}
          />
          <CharCountedField
            id={stepsId}
            label={LABELS.bugStepsToReproduce}
            value={values.steps}
            onChange={form.updateSteps}
            placeholder={LABELS.bugStepsPlaceholder}
            multilineRows={5}
            maxLength={BUG_STEPS_MAX}
            error={form.errorFor("steps")}
            hasError={Boolean(form.errorFor("steps"))}
            counter={renderCharCounter(values.steps.length, BUG_STEPS_MAX)}
          />
        </FormSection>

        <BugFormFooter
          draftId={draftId}
          attachments={attachments}
          onUploadingChange={form.setUploading}
          onAttachmentsChange={handleAttachmentsChange}
          attachmentError={form.errorFor("attachments")}
          isPending={form.create.isPending}
          canSubmit={form.canSubmit}
          disableHint={form.disableHint}
          apiError={form.apiError}
        />
      </FormStack>
    </form>
  );
}
