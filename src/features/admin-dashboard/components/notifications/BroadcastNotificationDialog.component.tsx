"use client";

import { useEffect } from "react";
import { Megaphone } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { notificationsAdminLabels as LABELS } from "@/shared/constants/labels/notificationsAdmin";
import { cn } from "@/shared/utils/dom/cn";
import type { AdminBroadcastRecord } from "../../api/notifications/notifications.api";
import { useBroadcastBuilder } from "../../hooks/notifications/useBroadcastBuilder.hook";
import { BroadcastAudienceStep } from "./BroadcastAudienceStep.component";
import { BroadcastComposerStep } from "./BroadcastComposerStep.component";

interface BroadcastNotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  duplicateRecord?: AdminBroadcastRecord | null;
  onSuccess?: () => void;
}

export function BroadcastNotificationDialog({
  open,
  onOpenChange,
  duplicateRecord,
  onSuccess,
}: BroadcastNotificationDialogProps) {
  const builder = useBroadcastBuilder(onSuccess);

  useEffect(() => {
    if (open && duplicateRecord) {
      builder.duplicateFrom(duplicateRecord);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, duplicateRecord]);

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Megaphone}
      title={LABELS.broadcastTitle}
      description={
        builder.state.step === 1
          ? "Configure audience rules, exclusions, and verify live recipient counts."
          : "Select channels, personalize your message, and preview across formats."
      }
      size="full"
      submitting={builder.pending}
      hideFooter
      bodyClassName="bg-surface p-0 overflow-y-auto lg:overflow-hidden"
      headerExtra={
        <div className="inline-flex items-center rounded-lg border border-line bg-paper p-0.5">
          {(
            [
              { step: 1, label: "1. Audience" },
              { step: 2, label: "2. Compose & Preview" },
            ] as const
          ).map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={() => builder.patch({ step: item.step })}
              className={cn(
                "rounded-md px-3 py-1.5 text-caption font-medium transition-all cursor-pointer tap-target",
                builder.state.step === item.step
                  ? "bg-surface font-semibold text-ink shadow-elevation-2"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      {builder.state.step === 1 ? (
        <BroadcastAudienceStep
          state={builder.state}
          patch={builder.patch}
          preview={builder.preview}
          previewLoading={builder.previewLoading}
          onLoadMoreSamples={builder.loadMoreSamples}
          sampleLoadingMore={builder.sampleLoadingMore}
          error={builder.error}
          onNext={() => builder.patch({ step: 2 })}
        />
      ) : (
        <BroadcastComposerStep
          state={builder.state}
          patch={builder.patch}
          totalRecipients={builder.preview?.total ?? 0}
          renderPreview={builder.renderPreview}
          previewTheme={builder.previewTheme}
          onThemeChange={builder.setPreviewTheme}
          onApplyPreset={builder.applyPreset}
          onBack={() => builder.patch({ step: 1 })}
          onSendTest={builder.sendTest}
          onSubmit={builder.submit}
          pending={builder.pending}
          error={builder.error}
          testNotice={builder.testNotice}
          resultMsg={builder.resultMsg}
        />
      )}
    </AppDialog>
  );
}
