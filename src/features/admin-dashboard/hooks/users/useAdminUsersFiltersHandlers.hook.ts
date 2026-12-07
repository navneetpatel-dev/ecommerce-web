import { useCallback, type ChangeEvent } from "react";
import { ALL_STATUSES_VALUE } from "../../components/users/AdminUsersFilters/UserStatusOptionsList.component";

export const ALL_FILTER_VALUE = "__ALL__";

interface UseAdminUsersFiltersHandlersProps {
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onEmailVerifiedChange: (value: string) => void;
  onMarketingConsentChange: (value: string) => void;
}

export function useAdminUsersFiltersHandlers({
  onSearchChange,
  onStatusChange,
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
    handleEmailVerifiedChange,
    handleMarketingConsentChange,
  };
}
