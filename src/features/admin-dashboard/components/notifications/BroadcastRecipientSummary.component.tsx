"use client";

import { broadcastModalStyles } from "../../styles/notifications/broadcastModal.styles";
import { Loader2, Users } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import type { BroadcastTargetsPreview } from "../../api/notifications/notifications.api";

interface BroadcastRecipientSummaryProps {
  preview: BroadcastTargetsPreview | null;
  previewLoading: boolean;
  onLoadMore: () => void;
  loadingMore: boolean;
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const SKELETON_ROWS = [0, 1, 2, 3, 4, 5];

export function BroadcastRecipientSummary({
  preview,
  previewLoading,
  onLoadMore,
  loadingMore,
}: BroadcastRecipientSummaryProps) {
  return (
    <div
      data-dialog-section="surface"
      className={broadcastModalStyles.audiencePane}
    >
      <div className={broadcastModalStyles.audienceToolbar}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Users className="size-4 text-brand shrink-0" />
            <span>Audience Breakdown</span>
          </div>
          {previewLoading ? (
            <Skeleton className="h-5 w-16 rounded-full" />
          ) : (
            <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-caption font-mono font-semibold text-brand">
              {preview?.total ?? 0} total
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { label: "Email", value: preview?.emailEligible ?? 0 },
              { label: "Web Push", value: preview?.pushEligible ?? 0 },
              { label: "In-App", value: preview?.inAppEligible ?? 0 },
            ] as const
          ).map((stat) => (
            <div key={stat.label} className={broadcastModalStyles.audienceStat}>
              <p className="text-caption text-ink-muted">{stat.label}</p>
              {previewLoading ? (
                <Skeleton className="mt-1 h-5 w-12" />
              ) : (
                <p className="text-sm font-mono font-semibold text-ink">
                  {stat.value}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-line/40 px-4">
        {previewLoading ? (
          SKELETON_ROWS.map((idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <Skeleton className="size-7 rounded-full shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-2.5 w-44" />
                </div>
              </div>
              <Skeleton className="h-5 w-16 rounded-md shrink-0" />
            </div>
          ))
        ) : !preview || preview.sampleRecipients.length === 0 ? (
          <p className="py-12 text-center text-caption text-ink-muted">
            No matching recipients for the selected filters.
          </p>
        ) : (
          preview.sampleRecipients.map((u) => (
            <div
              key={u.id}
              className="flex items-center justify-between gap-3 py-2.5 text-caption"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-caption font-semibold text-brand">
                  {initials(u.name || u.email)}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-ink max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate">
                    {u.name}
                  </p>
                  <p className="text-caption text-ink-muted max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate">
                    {u.email}
                  </p>
                </div>
              </div>
              <span className="font-mono text-caption text-ink-muted shrink-0 rounded-md bg-paper px-2 py-0.5 border border-line/60">
                {u.businessName || u.role}
              </span>
            </div>
          ))
        )}
      </div>

      {!previewLoading && preview?.sampleHasMore && (
        <div className="border-t border-line/80 bg-paper/50 px-4 py-2 text-center shrink-0">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={loadingMore}
            onClick={onLoadMore}
            className="h-8 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2 text-caption"
          >
            {loadingMore && (
              <Loader2 className="size-3.5 animate-spin mr-1.5" />
            )}
            Load more recipients
          </Button>
        </div>
      )}
    </div>
  );
}
