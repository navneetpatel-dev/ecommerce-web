"use client";

import type { ComponentProps, ReactNode } from "react";
import { DateRangeFields } from "@/shared/components/forms";
import {
  WorkspaceFilterPanel,
  WorkspaceFilterToolbar,
  type WorkspaceFilterDrawerState,
} from "@/shared/components/filters/WorkspaceFilterControls.component";
import { LABELS } from "@/shared/constants/labels";
import { useWorkspaceFilterDrawer } from "@/shared/hooks/filters/useWorkspaceFilterDrawer.hook";
import { analyticsControlsStyles as styles } from "@/shared/styles/analytics/analyticsControls.styles";
import type { AnalyticsQuickRange } from "@/shared/utils/analytics/analyticsDateRange";
import { cn } from "@/shared/utils/dom/cn";
import { AnalyticsSegments } from "./AnalyticsSegments.component";

const presets = [
  { value: "7d", label: LABELS.analyticsFiltersPreset7d },
  { value: "30d", label: LABELS.analyticsFiltersPreset30d },
  { value: "90d", label: LABELS.analyticsFiltersPreset90d },
  { value: "month", label: LABELS.analyticsFiltersPresetMonth },
] as const;

export interface AnalyticsFiltersProps {
  preset: AnalyticsQuickRange | "custom";
  from: string;
  to: string;
  isInvalidDateRange: boolean;
  onPresetChange: (preset: AnalyticsQuickRange) => void;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

type PanelProps = AnalyticsFiltersProps & {
  fields: ReactNode;
  variant: keyof typeof styles.fieldsByVariant;
  id: string;
};

function FilterFields({
  preset,
  from,
  to,
  isInvalidDateRange,
  onPresetChange,
  onFromChange,
  onToChange,
  fields,
  variant,
  id,
}: PanelProps) {
  return (
    <div className={styles.panelContent}>
      <div className={styles.dateSection}>
        <div className={styles.presetField}>
          <span className={styles.presetLabel}>
            {LABELS.analyticsFiltersDateRange}
          </span>
          <AnalyticsSegments
            label={LABELS.analyticsFiltersDateRange}
            value={preset}
            options={presets}
            className={styles.quickRanges}
            onChange={onPresetChange}
          />
        </div>
        <div>
          <DateRangeFields
            layout="inline"
            className={styles.dateFields}
            fromId={`${id}-from`}
            toId={`${id}-to`}
            fromLabel={LABELS.analyticsFiltersFrom}
            toLabel={LABELS.analyticsFiltersTo}
            from={from}
            to={to}
            onFromChange={onFromChange}
            onToChange={onToChange}
          />
          {isInvalidDateRange && (
            <p className={styles.dateError} role="alert">
              {LABELS.analyticsFiltersInvalidRange}
            </p>
          )}
        </div>
      </div>
      <div className={cn(styles.fields, styles.fieldsByVariant[variant])}>
        {fields}
      </div>
    </div>
  );
}

export function AnalyticsFilters({
  id,
  toolbar,
  drawer: externalDrawer,
  ...panel
}: AnalyticsFiltersProps &
  Pick<PanelProps, "fields" | "variant" | "id"> & {
    drawer?: WorkspaceFilterDrawerState;
    toolbar?: Pick<
      ComponentProps<typeof WorkspaceFilterToolbar>,
      "activeFilterCount" | "onClear"
    >;
  }) {
  const localDrawer = useWorkspaceFilterDrawer();
  const drawer = externalDrawer ?? localDrawer;

  return (
    <>
      {toolbar && (
        <WorkspaceFilterToolbar
          {...toolbar}
          id={id}
          drawer={drawer}
          className={styles.isolatedTrigger}
        />
      )}
      <WorkspaceFilterPanel
        id={id}
        drawer={drawer}
        mobileChildren={<FilterFields id={`${id}-mobile`} {...panel} />}
      >
        <FilterFields id={id} {...panel} />
      </WorkspaceFilterPanel>
    </>
  );
}
