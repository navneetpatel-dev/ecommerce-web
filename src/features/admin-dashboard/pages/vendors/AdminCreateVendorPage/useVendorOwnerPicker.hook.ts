import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import type { UseFormReturn } from "react-hook-form";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import type {
  InfiniteSingleSelectPageQuery,
  InfiniteSingleSelectOption,
} from "@/shared/components/InfiniteSingleSelect";
import { adminUsersApi } from "../../../api/users/users.api.hook";
import { useVendorCreationSelect } from "./useVendorCreationSelect.hook";
import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";
export function useVendorOwnerPicker(
  form: UseFormReturn<AdminCreateVendorFormValues>,
) {
  const { value, onChange, disabled } = useVendorCreationSelect(
    form,
    "existingUserId",
  );
  const actorId = useAuthStore((state) => state.currentUser?.id);
  const selected = useQuery({
    queryKey: ["admin", "owner-candidate", actorId, value],
    enabled: Boolean(value),
    queryFn: () =>
      adminUsersApi.ownerCandidates({ page: 1, limit: 1, id: value }),
    staleTime: 30_000,
    retry: false,
  });
  const item = selected.data?.items[0];
  const pinnedOption: InfiniteSingleSelectOption | null = item
    ? { id: item.id, label: `${item.name} (${item.email})` }
    : null;
  const fetchPage = useCallback(
    async (query: InfiniteSingleSelectPageQuery) => {
      const result = await adminUsersApi.ownerCandidates(query);
      return {
        ...result,
        items: result.items.map((item) => ({
          id: item.id,
          label: `${item.name} (${item.email})`,
        })),
      };
    },
    [],
  );
  return { value: value ?? "", onChange, disabled, pinnedOption, fetchPage };
}
