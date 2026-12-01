import { useCallback, type ChangeEvent } from "react";
import { ALL_STATUSES_VALUE } from "../../components/users/AdminUsersFilters/UserStatusOptionsList.component";
import { ALL_ROLES_VALUE } from "../../components/users/AdminUsersFilters/UserRoleOptionsList.component";

export const ALL_FILTER_VALUE = "__ALL__";

interface UseAdminUsersFiltersHandlersProps {
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onRoleIdChange: (value: string) => void;
  onAccountTypeChange: (value: string) => void;
  onEmailVerifiedChange: (value: string) => void;
  onMarketingConsentChange: (value: string) => void;
}

export function useAdminUsersFiltersHandlers({
  onSearchChange,
  onStatusChange,
  onRoleIdChange,
  onAccountTypeChange,
  onEmailVerifiedChange,
  onMarketingConsentChange,
}: UseAdminUsersFiltersHandlersProps) {
  const handleSearchChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      onSearchChange(e.target.value);
    },
    [onSearchChange],
  );

  const handleStatusChange = useCallback(
    (value: string) => {
      onStatusChange(value === ALL_STATUSES_VALUE ? "" : value);
    },
    [onStatusChange],
  );

  const handleRoleIdChange = useCallback(
    (value: string) => {
      onRoleIdChange(value === ALL_ROLES_VALUE ? "" : value);
    },
    [onRoleIdChange],
  );

  const handleAccountTypeChange = useCallback(
    (value: string) => {
      onAccountTypeChange(value === ALL_FILTER_VALUE ? "" : value);
    },
    [onAccountTypeChange],
  );

  const handleEmailVerifiedChange = useCallback(
    (value: string) => {
      onEmailVerifiedChange(value === ALL_FILTER_VALUE ? "" : value);
    },
    [onEmailVerifiedChange],
  );

  const handleMarketingConsentChange = useCallback(
    (value: string) => {
      onMarketingConsentChange(value === ALL_FILTER_VALUE ? "" : value);
    },
    [onMarketingConsentChange],
  );

  return {
    handleSearchChange,
    handleStatusChange,
    handleRoleIdChange,
    handleAccountTypeChange,
    handleEmailVerifiedChange,
    handleMarketingConsentChange,
  };
}
