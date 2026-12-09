"use client";

import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { notificationsAdminLabels as LABELS } from "@/shared/constants/labels/notificationsAdmin";
import type { BroadcastBuilderState } from "../../types/notifications/broadcastBuilder.types";
import { BroadcastComposerControls } from "./BroadcastComposerControls.component";
import { BroadcastPreviewPane } from "./BroadcastPreviewPane.component";
import { BroadcastSendConfirmModal } from "./BroadcastSendConfirmModal.component";

interface BroadcastComposerStepProps {
  state: BroadcastBuilderState;
  patch: (partial: Partial<BroadcastBuilderState>) => void;
  totalRecipients: number;
  renderPreview: { subject: string; html: string } | null;
  previewTheme: "light" | "dark";
  onThemeChange: (t: "light" | "dark") => void;
  onApplyPreset: (id: string) => void;
  onBack: () => void;
  onSendTest: () => Promise<void> | void;
  onSubmit: () => Promise<void> | void;
  pending: boolean;
  error: string | null;
  testNotice: string | null;
  resultMsg: string | null;
}

export function BroadcastComposerStep({
  state,
  patch,
  totalRecipients,
  renderPreview,
  previewTheme,
  onThemeChange,
  onApplyPreset,
  onBack,
  onSendTest,
  onSubmit,
  pending,
  error,
  testNotice,
  resultMsg,
}: BroadcastComposerStepProps) {
  const [confirmMode, setConfirmMode] = useState<"test" | "broadcast" | null>(
    null,
  );
  const [localError, setLocalError] = useState<string | null>(null);

  const openConfirm = (mode: "test" | "broadcast") => {
    setLocalError(null);
    if (!state.subject.trim() || !state.message.trim()) {
      setLocalError("Enter a subject and message before sending.");
      return;
    }
    if (mode === "broadcast" && state.scheduleEnabled && !state.scheduledAt) {
      setLocalError("Select a schedule date and time before scheduling.");
      return;
    }
    setConfirmMode(mode);
  };

  const handleConfirm = async () => {
    const mode = confirmMode;
    if (!mode) return;
    if (mode === "test") await onSendTest();
    else await onSubmit();
    setConfirmMode(null);
  };

  const activeError = localError || error;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] divide-y lg:divide-y-0 lg:divide-x divide-line/80">
        <div className="lg:overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
          <BroadcastComposerControls
            state={state}
            patch={patch}
            onApplyPreset={onApplyPreset}
          />

          {activeError && (
            <p role="alert" className="text-xs font-medium text-danger">
              {activeError}
            </p>
          )}
          {testNotice && (
            <p
              role="status"
              className="text-xs font-medium text-emerald-600 dark:text-emerald-400"
            >
              {testNotice}
            </p>
          )}
          {resultMsg && (
            <p
              role="status"
              className="text-xs font-medium text-emerald-600 dark:text-emerald-400"
            >
              {resultMsg}
            </p>
          )}
        </div>

        <div className="lg:overflow-hidden p-4 sm:p-5 bg-paper/20 flex flex-col">
          <BroadcastPreviewPane
            subject={state.subject}
            message={state.message}
            ctaLabel={state.ctaEnabled ? state.ctaLabel : undefined}
            channels={state.channels}
            renderPreview={renderPreview}
            previewTheme={previewTheme}
            onThemeChange={onThemeChange}
          />
        </div>
      </div>

      <div className="border-t border-line/80 bg-surface px-4 sm:px-6 py-3.5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 shrink-0">
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={onBack}
          className="w-full sm:w-auto h-9 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2"
        >
          <ArrowLeft className="size-4 mr-1.5" aria-hidden />
          Back to targeting
        </Button>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            loading={pending && confirmMode === "test"}
            onClick={() => openConfirm("test")}
            className="h-9 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2"
          >
            Send test to me
          </Button>
          <DisabledActionHint
            disabled={totalRecipients === 0}
            message={LABELS.broadcastNoRecipients}
          >
            <Button
              type="button"
              disabled={pending || totalRecipients === 0}
              loading={pending && confirmMode === "broadcast"}
              onClick={() => openConfirm("broadcast")}
              className="h-9 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2 px-5"
            >
              <Send className="size-4 mr-1.5" aria-hidden />
              {state.scheduleEnabled
                ? `Schedule for ${totalRecipients} users`
                : `Send to ${totalRecipients} users`}
            </Button>
          </DisabledActionHint>
        </div>
      </div>

      <BroadcastSendConfirmModal
        mode={confirmMode}
        onClose={() => setConfirmMode(null)}
        state={state}
        totalRecipients={totalRecipients}
        pending={pending}
        onConfirm={() => void handleConfirm()}
      />
    </div>
  );
}
