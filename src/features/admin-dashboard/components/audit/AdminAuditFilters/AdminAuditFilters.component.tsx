"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { ResponsiveFiltersPanel } from "@/shared/components/filters/ResponsiveFiltersPanel.component";
import { ResponsiveSearchBar } from "@/shared/components/filters/ResponsiveSearchBar.component";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { auditFiltersLabels } from "@/shared/constants/labels/auditFilters";
import {
  EntityTypeOptionsList,
  ALL_ENTITY_TYPES_VALUE,
} from "./EntityTypeOptionsList.component";
import { useAdminAuditFiltersHandlers } from "../../../hooks/audit/useAdminAuditFiltersHandlers.hook";

export interface AdminAuditFiltersProps {
  entityType: string;
  actor: string;
  from: string;
  to: string;
  entityTypes: readonly string[];
  onEntityTypeChange: (value: string) => void;
  onActorChange: (value: string) => void;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onClear: () => void;
}

export function AdminAuditFilters({
  entityType,
  actor,
  from,
  to,
  entityTypes,
  onEntityTypeChange,
  onActorChange,
  onFromChange,
  onToChange,
  onClear,
}: AdminAuditFiltersProps) {
  const entitySelectValue = entityType || ALL_ENTITY_TYPES_VALUE;
  const { handleEntityTypeChange } = useAdminAuditFiltersHandlers({
    onEntityTypeChange,
    onActorChange,
  });

  const responsive = useResponsiveTableFilters({
    onSearchChange: onActorChange,
    onClear,
  });

  const activeFilterCount =
    (entityType && entityType !== ALL_ENTITY_TYPES_VALUE ? 1 : 0) +
    (from ? 1 : 0) +
    (to ? 1 : 0);

  return (
    <ResponsiveFiltersPanel
      title={auditFiltersLabels.auditFilters}
      activeFilterCount={activeFilterCount}
      desktopOpen={responsive.desktopOpen}
      mobileSheetOpen={responsive.mobileSheetOpen}
      onToggleDesktop={responsive.handleToggleDesktop}
      onCloseMobileSheet={responsive.handleCloseMobileSheet}
      onClear={onClear}
      searchBar={
        <ResponsiveSearchBar
          id="audit-filter-actor"
          value={actor}
          onChange={responsive.handleSearchInputChange}
          onClear={responsive.handleSearchClear}
          placeholder={auditFiltersLabels.auditActorPlaceholder}
          activeFilterCount={activeFilterCount}
          onOpenMobileFilters={responsive.handleOpenMobileSheet}
          showShortcutHint
        />
      }
    >
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-full sm:flex-1 sm:min-w-[12rem]">
          <FormFieldFrame
            label={auditFiltersLabels.auditEntityType}
            htmlFor="audit-filter-entity-type"
          >
            <Select
              value={entitySelectValue}
              onValueChange={handleEntityTypeChange}
            >
              <SelectTrigger id="audit-filter-entity-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <EntityTypeOptionsList entityTypes={entityTypes} />
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>

        <DateRangeFields
          from={from}
          to={to}
          onFromChange={onFromChange}
          onToChange={onToChange}
          fromId="audit-filter-from"
          toId="audit-filter-to"
          className="grid w-full grid-cols-2 gap-3 sm:flex sm:flex-[1.6] sm:min-w-[20rem] sm:flex-nowrap sm:items-end"
          fromClassName="sm:flex-1"
          toClassName="sm:flex-1"
        />
      </div>
    </ResponsiveFiltersPanel>
  );
}
