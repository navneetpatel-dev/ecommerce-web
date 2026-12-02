import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useImportDraft } from "../hooks/imports/useImportDraft.hook";
import type { ImportSession } from "../types/imports/import.types";
const session = {
  id: "import-1",
  data: {
    revision: 1,
    source: { headers: ["Supplier name", "SKU"] },
    mapping: { "Supplier name": "name", SKU: "sku" },
    assets: [],
    allowIncomplete: false,
    imageOverrides: {},
  },
} as unknown as ImportSession;
describe("saved import mappings and image assignments", () => {
  it("keeps edits while successful image uploads are persisted", () => {
    const view = renderHook(({ value }) => useImportDraft(value), {
      initialProps: { value: session },
    });
    act(() =>
      view.result.current.assign("tee", [
        { filename: "front.jpg", sku: "RED" },
      ]),
    );
    const assets = [
      { filename: "front.jpg", url: "https://example.invalid/front.jpg" },
    ];
    view.rerender({
      value: { ...session, data: { ...session.data, revision: 2, assets } },
    });
    expect(view.result.current.draft.imageOverrides.tee).toEqual([
      { filename: "front.jpg", sku: "RED" },
    ]);
    expect(view.result.current.draft.assets).toEqual(assets);
    expect(view.result.current.changed).toBe(true);
  });
  it("recognizes a validated revision and blocks stale previews after edits", () => {
    const view = renderHook(({ value }) => useImportDraft(value), {
      initialProps: { value: session },
    });
    act(() => view.result.current.assign("tee", [{ filename: "front.jpg" }]));
    const validated = {
      ...session,
      data: { ...session.data, ...view.result.current.draft, revision: 2 },
    };
    view.rerender({ value: validated });
    expect(view.result.current.changed).toBe(false);
    act(() => view.result.current.assign("tee", []));
    expect(view.result.current.changed).toBe(true);
  });
  it("uses the corrected source mapping when source headers change", () => {
    const view = renderHook(({ value }) => useImportDraft(value), {
      initialProps: { value: session },
    });
    const next = {
      ...session,
      data: {
        ...session.data,
        revision: 2,
        source: { ...session.data.source, headers: ["Title"] },
        mapping: { Title: "name" },
      },
    };
    view.rerender({ value: next });
    expect(view.result.current.draft.mapping).toEqual({ Title: "name" });
  });
});
