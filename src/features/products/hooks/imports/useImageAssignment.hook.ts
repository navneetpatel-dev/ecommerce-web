"use client";
import type { ChangeEvent, MouseEvent } from "react";
import type {
  ImportDraft,
  ImportGroup,
} from "../../types/imports/import.types";
export function useImageAssignment(
  group: ImportGroup,
  overrides: ImportDraft["imageOverrides"],
  assign: (key: string, images: ImportDraft["imageOverrides"][string]) => void,
) {
  const images =
    (Object.hasOwn(overrides, group.key) ? overrides[group.key] : undefined) ??
    group.images.map(({ filename, sku }) => ({
      filename,
      ...(sku ? { sku } : {}),
    }));
  const patch = (index: number, update: Partial<(typeof images)[number]>) =>
    assign(
      group.key,
      images.map((image, i) => (i === index ? { ...image, ...update } : image)),
    );
  const chooseFile = (e: ChangeEvent<HTMLSelectElement>) =>
    patch(Number(e.target.dataset.index), { filename: e.target.value });
  const chooseVariant = (e: ChangeEvent<HTMLSelectElement>) =>
    patch(Number(e.target.dataset.index), { sku: e.target.value || undefined });
  const remove = (e: MouseEvent<HTMLButtonElement>) =>
    assign(
      group.key,
      images.filter((_, i) => i !== Number(e.currentTarget.value)),
    );
  const moveUp = (e: MouseEvent<HTMLButtonElement>) => {
    const index = Number(e.currentTarget.value);
    if (index < 1) return;
    const next = [...images];
    [next[index - 1], next[index]] = [next[index]!, next[index - 1]!];
    assign(group.key, next);
  };
  const add = () => {
    if (images.length < 10) assign(group.key, [...images, { filename: "" }]);
  };
  return { images, chooseFile, chooseVariant, remove, moveUp, add };
}
