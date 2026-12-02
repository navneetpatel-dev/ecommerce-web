import { fieldLabel } from "./recordDetails";
import { UUID_REGEX } from "./recordDetailConstants";
import { extractImageUrls } from "../media/imageField";
export { relationHref } from "./relationHref";

export type RelatedItem = {
  id: string;
  name: string;
  imageUrl: string | null;
  path?: string;
  href?: string;
  unavailable?: boolean;
};
export type RecordRelation = {
  key: string;
  label: string;
  kind: string;
  ids: string[];
  embedded: Record<string, unknown>[];
};

export function isRecordRelationKey(key: string, value: unknown): boolean {
  if (key === "id") return false;
  return (
    /(?:Id|Ids)$/.test(key) &&
    (typeof value === "string" ||
      (Array.isArray(value) && value.every((v) => typeof v === "string")))
  );
}

export function relationKind(
  key: string,
  record: Record<string, unknown>,
): string {
  if (key === "entityId" || key === "referenceId" || key === "targetId")
    return String(
      record.entityType ??
        record.referenceType ??
        record.targetType ??
        "record",
    ).toLowerCase();
  if (key === "linkTargetId")
    return String(record.linkType ?? "record").toLowerCase();
  if (key === "ids") return String(record.type ?? "record");
  if (key === "value") return "user";
  const base = key.replace(/Ids?$/, "");
  if (
    /category/i.test(base) ||
    (base === "parent" && ("slug" in record || "categoryName" in record))
  )
    return "category";
  if (/product/i.test(base)) return "product";
  if (/vendor/i.test(base)) return "vendor";
  if (
    /user|customer|actor|createdBy|resolvedBy|assignedTo|approvedBy|updatedBy/i.test(
      base,
    )
  )
    return "user";
  if (base === "order") return "order";
  if (/coupon/i.test(base)) return "coupon";
  if (base === "return") return "return";
  return base;
}

export function getRecordRelations(
  record: Record<string, unknown>,
): RecordRelation[] {
  const result: RecordRelation[] = [];
  for (const [key, value] of Object.entries(record)) {
    const scoped =
      key === "ids" &&
      ["category", "product", "vendor"].includes(String(record.type));
    const customers = key === "value" && record.type === "specific";
    if (!isRecordRelationKey(key, value) && !scoped && !customers) continue;
    const ids = (Array.isArray(value) ? value : [value]).filter(
      (v): v is string => typeof v === "string" && Boolean(v.trim()),
    );
    if (!ids.length) continue;
    const base = key.replace(/Ids?$/, "");
    const kind = relationKind(key, record);
    const candidate =
      record[base] ??
      record[`${base}s`] ??
      (base === "category" ? record.categories : undefined);
    const embedded = (
      Array.isArray(candidate) ? candidate : [candidate]
    ).filter(
      (v): v is Record<string, unknown> => Boolean(v) && typeof v === "object",
    );
    const name =
      record[`${base}Name`] ??
      record[`${kind}Name`] ??
      (typeof candidate === "string" ? candidate : null);
    if (typeof name === "string" && ids.length === 1) {
      const linkHref =
        key === "linkTargetId"
          ? kind === "product" && typeof record.linkSlug === "string"
            ? `/products/${record.linkSlug}`
            : kind === "vendor" && typeof record.linkSlug === "string"
              ? `/vendors/${record.linkSlug}`
              : kind === "category" && typeof record.linkPath === "string"
                ? `/category/${record.linkPath}`
                : undefined
          : undefined;
      embedded.push({
        id: ids[0],
        name,
        imageUrl: record[`${base}ImageUrl`],
        path:
          key === "linkTargetId" && typeof record.linkPath === "string"
            ? record.linkPath
            : undefined,
        href: linkHref,
      });
    }
    result.push({
      key,
      kind,
      ids,
      embedded,
      label:
        scoped || customers
          ? fieldLabel(kind === "category" ? "categories" : `${kind}s`)
          : fieldLabel(
              base === "category" && Array.isArray(value) ? "categories" : base,
            ),
    });
  }
  return result;
}

export function relatedItem(
  record: Record<string, unknown>,
  id: string,
  fallback: string,
): RelatedItem {
  const name = [
    record.businessName,
    record.name,
    record.title,
    record.productName,
    record.orderReference,
    record.returnReference,
    record.reference,
    record.code,
    record.email,
  ].find((v) => typeof v === "string" && v.trim() && !UUID_REGEX.test(v));
  const images = [
    record.imageUrl,
    record.logoUrl,
    record.thumbnail,
    record.image,
    record.avatarUrl,
    record.photoUrl,
    record.images,
  ].flatMap(extractImageUrls);
  return {
    id,
    name: typeof name === "string" ? name : fallback,
    imageUrl: images[0] ?? null,
    path: typeof record.path === "string" ? record.path : undefined,
    href: typeof record.href === "string" ? record.href : undefined,
  };
}

export function indexCategoryRelations(
  nodes: Record<string, unknown>[],
  ancestors: string[] = [],
  index = new Map<string, RelatedItem>(),
): Map<string, RelatedItem> {
  for (const node of nodes) {
    if (typeof node.id !== "string" || index.has(node.id)) continue;
    const item = relatedItem(node, node.id, "Category");
    item.path = ancestors.join(" › ");
    index.set(node.id, item);
    if (Array.isArray(node.children))
      indexCategoryRelations(node.children, [...ancestors, item.name], index);
  }
  return index;
}
