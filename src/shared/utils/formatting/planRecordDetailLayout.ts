import {
  detailLayouts,
  type DetailLayout,
  type RecordDetailPresentation,
} from "./recordDetailLayouts";
import { humanizeKey, type RecordDetailField } from "./recordDetails";

export function resolveDetailLayout(presentation?: RecordDetailPresentation) {
  return typeof presentation === "string"
    ? (detailLayouts[presentation] as DetailLayout)
    : presentation;
}

export function detailLayoutTitle(
  layout: DetailLayout,
  record: Record<string, unknown>,
) {
  for (const key of layout.titleFields ?? []) {
    const value = record[key];
    if (typeof value !== "string" || !value.trim()) continue;
    const text = value.trim();
    if (key === "method" || key === "kind")
      return humanizeKey(text.toLowerCase());
    return layout.titlePrefix
      ? layout.titlePrefix + text.replace(/^#/, "")
      : text;
  }
  return layout.title;
}

export function planRecordDetailLayout(
  layout: DetailLayout,
  fields: readonly RecordDetailField[],
) {
  const available = new Map(fields.map((field) => [field.key, field]));
  const takeFields = (keys: readonly string[]) =>
    keys.flatMap((key) => {
      const field = available.get(key);
      if (!field) return [];
      available.delete(key);
      if (field.value == null || field.value === "") return [];
      if (Array.isArray(field.value) && !field.value.length) return [];
      if (typeof field.value === "object" && !Object.keys(field.value).length)
        return [];
      return [layout.formatField?.(field) ?? field];
    });

  const summary = takeFields(layout.summary ?? []);
  const sections = layout.sections
    .map((section) => ({
      title: section.title,
      fields: takeFields(section.fields),
    }))
    .filter((section) => section.fields.length);
  return {
    summary,
    sections,
    remaining: layout.restrictToLayout ? [] : [...available.values()],
  };
}
