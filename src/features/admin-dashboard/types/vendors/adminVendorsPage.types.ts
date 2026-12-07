import type { PermissionKey } from "@/shared/constants/permissions/permissions";
import type { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import type { AdminListPageModel } from "../shared/adminListPage.types";
import type { useAdminListControls } from "../../hooks/controls/useAdminListControls.hook";
import type { useVendorApprovalQueue } from "../../hooks/vendors/useVendorApprovalQueue.hook";

export interface AdminVendorsAllFiltersModel {
  search: string;
  status: string;
  entityType: string;
  kycVerified: string;
  codEnabled: string;
  payoutFrequency: string;
  state: string;
  createdFrom: string;
  createdTo: string;
  activeFilterCount: number;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onEntityTypeChange: (value: string) => void;
  onKycVerifiedChange: (value: string) => void;
  onCodEnabledChange: (value: string) => void;
  onPayoutFrequencyChange: (value: string) => void;
  onStateChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  onClearFilters: () => void;
  desktopOpen: boolean;
  mobileSheetOpen: boolean;
  handleSearchInputChange: ReturnType<
    typeof useResponsiveTableFilters
  >["handleSearchInputChange"];
  handleSearchClear: () => void;
  handleToggleDesktop: () => void;
  handleOpenMobileSheet: () => void;
  handleCloseMobileSheet: () => void;
}

export type AdminVendorsPageModel = AdminListPageModel & {
  gatePermission: PermissionKey[];
  controlFilters: ReturnType<typeof useAdminListControls>;
  /** Changes when a bulk action finishes, so the list loads again. */
  refreshNonce: number;
  showApprovalQueue: boolean;
  pendingCount: number;
  allCount?: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  defaultTab: string;
  filters: AdminVendorsAllFiltersModel;
  approvalQueue: ReturnType<typeof useVendorApprovalQueue>;
  pendingFilters: ReturnType<typeof useResponsiveTableFilters>;
  createDialogOpen: boolean;
  openCreateDialog: () => void;
  closeCreateDialog: () => void;
};
