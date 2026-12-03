import { useQueries, useQuery } from "@tanstack/react-query";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { fieldLabel } from "@/shared/utils/formatting/recordDetails";
import {
  canResolveRecordRelation,
  recordRelationsApi,
} from "@/shared/api/recordRelations.api";
import {
  relatedItem,
  relationHref,
  type RecordRelation,
} from "@/shared/utils/formatting/recordRelations";

export function useRecordRelation(relation: RecordRelation) {
  const isAdmin = useAuthStore((s) => s.currentUser?.role === "SUPER_ADMIN");
  const userId = useAuthStore((s) => s.currentUser?.id);
  const { hasPermission } = usePermissions();
  const adminCategories = hasPermission("category.manage");
  const vendorCoupon = !hasPermission("coupon.manage");
  const categories = useQuery({
    queryKey: ["record-relations", userId, "categories"],
    queryFn: recordRelationsApi.categories,
    enabled: relation.kind === "category",
    retry: false,
    throwOnError: false,
    staleTime: 60_000,
  });
  const queries = useQueries({
    queries: relation.ids.map((id) => ({
      queryKey: ["record-relations", userId, relation.kind, id],
      queryFn: () =>
        recordRelationsApi.resolve(
          relation.kind,
          id,
          adminCategories,
          vendorCoupon,
        ),
      enabled:
        canResolveRecordRelation(relation.kind) &&
        (relation.kind !== "category" ||
          (!categories.isPending && !categories.data?.has(id))),
      retry: false,
      throwOnError: false,
      staleTime: 60_000,
    })),
  });
  const items = relation.ids.map((id, index) => {
    const embedded = relation.embedded.find((item) => item.id === id);
    const resolved =
      (relation.kind === "category" ? categories.data?.get(id) : null) ??
      queries[index].data;
    const preview = embedded ? relatedItem(embedded, id, relation.label) : null;
    const loading =
      (relation.kind === "category" && categories.isPending) ||
      queries[index].isFetching;
    const displayName = resolved
      ? resolved.name || preview?.name || relation.label
      : preview?.name;
    const fallbackHref = isAdmin
      ? relationHref(relation.kind, id, embedded, displayName)
      : undefined;
    const href = resolved?.href ?? preview?.href ?? fallbackHref;
    const visibleHref =
      href?.startsWith("/admin/") && !isAdmin ? undefined : href;
    return resolved
      ? {
          ...resolved,
          name: displayName ?? relation.label,
          imageUrl: resolved.imageUrl ?? preview?.imageUrl ?? null,
          href: visibleHref,
        }
      : preview
        ? { ...preview, href: visibleHref }
        : {
            id,
            name: loading
              ? `Loading ${relation.kind}…`
              : canResolveRecordRelation(relation.kind)
                ? `Unavailable ${relation.kind}`
                : `${fieldLabel(relation.kind)} reference`,
            imageUrl: null,
            href: !loading ? fallbackHref : undefined,
            unavailable: !loading && canResolveRecordRelation(relation.kind),
          };
  });
  return { items, copyAll: relation.ids.join(", ") };
}
