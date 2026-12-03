"use client";

import { useCallback, useMemo } from "react";
import { Plus } from "lucide-react";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { DataTable } from "@/shared/components/DataTable";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import type { PromoBanner } from "@/shared/api/types";
import { resolvePromoBannerHref } from "@/features/home";
import { PromoBannerCreateDialog } from "./PromoBannerCreateSection.component";
import { PromoBannerDialogs } from "./PromoBannerDialogs.component";
import { PromoBannerRowActions } from "./PromoBannerRowActions.component";
import { usePromoBannerList } from "./usePromoBannerList.hook";
import { PromoBannersFilterBar } from "./PromoBannersFilterBar.component";
import { adminHeaderLayoutStyles as layoutStyles } from "../../../styles/shared/adminHeaderLayout.styles";

const getRowId = (row: PromoBanner) => row.id;

export function AdminPromoBannersPage() {
  const {
    promo,
    columns,
    pagination,
    searchQuery,
    statusFilter,
    linkTypeFilter,
    hasImageFilter,
    startFrom,
    endTo,
    handleResetFilters,
    openCreate,
    onSearchQueryChange,
    onStatusFilterChange,
    onLinkTypeFilterChange,
    onHasImageFilterChange,
    onStartFromChange,
    onEndToChange,
  } = usePromoBannerList();

  const detailFieldLinks = useMemo(
    () => ({
      linkUrl: (_val: unknown, rec: Record<string, unknown>) =>
        resolvePromoBannerHref(rec as unknown as PromoBanner),
      linkTargetId: (_val: unknown, rec: Record<string, unknown>) =>
        resolvePromoBannerHref(rec as unknown as PromoBanner),
      linkSlug: (_val: unknown, rec: Record<string, unknown>) =>
        resolvePromoBannerHref(rec as unknown as PromoBanner),
    }),
    [],
  );

  const renderActions = useCallback(
    (banner: PromoBanner) => (
      <PromoBannerRowActions
        banner={banner}
        activating={promo.activatingId === banner.id}
        onStartEdit={promo.startEdit}
        onActivate={promo.requestActivation}
        onStatusChange={promo.requestStatusChange}
        onDelete={promo.requestDelete}
      />
    ),
    [
      promo.activatingId,
      promo.startEdit,
      promo.requestActivation,
      promo.requestStatusChange,
      promo.requestDelete,
    ],
  );

  return (
    <RequirePermission permission={PERMISSIONS.BANNER_MANAGE}>
      <div className={layoutStyles.pageStack}>
        <header className={layoutStyles.headerRow}>
          <h1 className={layoutStyles.title}>{LABELS.promoBanners}</h1>
          <Button
            type="button"
            onClick={openCreate}
            className={layoutStyles.createButton}
          >
            <Plus className="size-4" aria-hidden />
            <span className={layoutStyles.createLabelMobile}>Create</span>
            <span className={layoutStyles.createLabelDesktop}>
              {LABELS.createPromoBanner}
            </span>
          </Button>
        </header>

        <PromoBannerCreateDialog
          open={promo.isCreateOpen}
          onOpenChange={promo.setIsCreateOpen}
          draftId={promo.draftId}
          title={promo.title}
          onTitleChange={promo.setTitle}
          imageUrl={promo.imageUrl}
          onImageUploaded={promo.setImageUrl}
          linkType={promo.linkType}
          onLinkTypeChange={promo.setLinkType}
          status={promo.status}
          onStatusChange={promo.setStatus}
          linkUrl={promo.linkUrl}
          onLinkUrlChange={promo.setLinkUrl}
          linkTargetId={promo.linkTargetId}
          onLinkTargetIdChange={promo.setLinkTargetId}
          priority={promo.priority}
          onPriorityChange={promo.setPriority}
          saving={promo.saving}
          message={promo.message}
          canSubmit={promo.canSubmit}
          disableHint={promo.disableHint}
          onCreate={promo.onCreate}
        />

        <PromoBannerDialogs promo={promo} />

        <PromoBannersFilterBar
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
          statusFilter={statusFilter}
          onStatusFilterChange={onStatusFilterChange}
          linkTypeFilter={linkTypeFilter}
          onLinkTypeFilterChange={onLinkTypeFilterChange}
          hasImageFilter={hasImageFilter}
          onHasImageFilterChange={onHasImageFilterChange}
          startFrom={startFrom}
          onStartFromChange={onStartFromChange}
          endTo={endTo}
          onEndToChange={onEndToChange}
          onResetFilters={handleResetFilters}
        />

        <DataTable
          detailPresentation="banner"
          ariaLabel={LABELS.promoBanners}
          columns={columns}
          rows={promo.banners}
          getRowId={getRowId}
          loading={promo.loading}
          error={promo.error}
          emptyMessage={LABELS.noRecordsFound}
          onRefresh={promo.reload}
          pagination={pagination}
          actions={renderActions}
          showViewButton
          enableColumnVisibility
          enableDensityToggle
          enableExport
          enableSorting
          enableFullscreen
          detailFieldLinks={detailFieldLinks}
          fetchRowDetail={async (row) =>
            row as unknown as Record<string, unknown>
          }
        />
      </div>
    </RequirePermission>
  );
}
