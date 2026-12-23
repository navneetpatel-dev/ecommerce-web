"use client";

import { broadcastModalStyles } from "../../styles/notifications/broadcastModal.styles";
import { ROLE_LABELS, ROLE_VALUES } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import type { BroadcastBuilderState } from "../../types/notifications/broadcastBuilder.types";
import { BroadcastUserPicker } from "./BroadcastUserPicker.component";

interface BroadcastExclusionsProps {
  state: BroadcastBuilderState;
  patch: (partial: Partial<BroadcastBuilderState>) => void;
}

/** People and roles left out of a broadcast. */
export function BroadcastExclusions({
  state,
  patch,
}: BroadcastExclusionsProps) {
  const toggleExcludeRole = (role: string) => {
    patch({
      excludeRoles: state.excludeRoles.includes(role)
        ? state.excludeRoles.filter((r) => r !== role)
        : [...state.excludeRoles, role],
    });
  };

  return (
    <section
      data-dialog-section="surface"
      className={broadcastModalStyles.section}
    >
      <div className="flex items-center justify-between">
        <span className="text-caption font-semibold text-ink-muted">
          Exclusions
        </span>
        <span className="text-caption font-mono text-ink-muted">
          {state.excludeUsers.length + state.excludeRoles.length} active
        </span>
      </div>
      <BroadcastUserPicker
        aria-label="Exclude specific users by name or email"
        placeholder="Exclude specific users by name or email..."
        selected={state.excludeUsers}
        onChange={(excludeUsers) => patch({ excludeUsers })}
      />
      <div className="flex flex-wrap gap-1.5 pt-1">
        {ROLE_VALUES.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => toggleExcludeRole(role)}
            className={cn(
              "h-7 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2 rounded-lg border px-2.5 text-caption font-medium cursor-pointer transition-colors",
              state.excludeRoles.includes(role)
                ? "border-danger/50 bg-danger/10 text-danger"
                : "border-line bg-surface text-ink-muted hover:text-ink",
            )}
          >
            Exclude {ROLE_LABELS[role]}
          </button>
        ))}
      </div>
    </section>
  );
}
