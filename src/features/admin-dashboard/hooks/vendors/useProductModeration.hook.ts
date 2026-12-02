import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "../../api/analytics/admin.api";
import { adminKeys } from "../../api/analytics/admin.queries";

export function useProductModeration() {
  const queryClient = useQueryClient();

  const approve = useMutation({
    mutationFn: ({
      id,
      ownWorkReason,
      reviewRevision,
    }: {
      id: string;
      ownWorkReason?: string;
      reviewRevision?: string;
    }) => adminApi.approveProduct(id, ownWorkReason, reviewRevision),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.products.all }),
  });

  const reject = useMutation({
    mutationFn: ({
      id,
      note,
      reviewRevision,
    }: {
      id: string;
      note: string;
      reviewRevision?: string;
    }) => adminApi.rejectProduct(id, note, reviewRevision),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.products.all }),
  });

  return { approve, reject };
}
