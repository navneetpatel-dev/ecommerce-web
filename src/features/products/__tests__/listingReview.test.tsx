import { renderCatalogHook } from "./renderCatalogHook";
import { act, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { productsApi } from "../api/listing/products.api";
import { useProductEditorState } from "../hooks/product-editor/useProductEditorState.hook";
import { useProductVariantsDialog } from "../hooks/product-editor/useProductVariantsDialog.hook";

const saved = {
  id: "p1",
  name: "Steel Kettle",
  description: "Boils water",
  status: "LIVE",
  vendorId: "v1",
  basePrice: 1299,
  compareAtPrice: 1999,
  categoryId: "c1",
  category: { id: "c1", name: "Cookware" },
  hsnCode: null,
  codEnabled: null,
  images: [],
  variants: [
    { id: "var1", sku: "KTL-1", price: 1299, stock: 5, attributes: {} },
  ],
};
const unchanged = {
  basePrice: 1299,
  compareAtPrice: 1999,
  categoryId: "c1",
  hsnCode: null,
  codEnabled: null,
} as never;
const dearer = { ...(unchanged as object), compareAtPrice: 2499 } as never;

const signIn = (vendorId: string | null) =>
  useAuthStore.setState({
    currentUser: { role: "X", permissions: [], vendorId } as never,
  });
const load = (status = "LIVE") =>
  vi
    .spyOn(productsApi, "detail")
    .mockResolvedValue({ ...saved, status } as never);

async function editor(status?: string) {
  load(status);
  const close = vi.fn();
  const view = renderCatalogHook(() =>
    useProductEditorState({
      mode: "edit",
      editId: "p1",
      close,
      onSaved: vi.fn(),
    }),
  );
  await act(() => view.result.current.loadEditProduct("p1"));
  return { ...view, close };
}

describe("a vendor changing the pricing of a listing on sale", () => {
  let update: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    signIn("v1");
    update = vi.spyOn(productsApi, "update").mockResolvedValue({} as never);
  });
  afterEach(() => vi.restoreAllMocks());

  it("is asked first, and nothing is sent until they agree", async () => {
    const { result, close } = await editor();
    await act(() => result.current.handleValidSubmit(dearer));
    expect(result.current.review.confirm.open).toBe(true);
    expect(update).not.toHaveBeenCalled();

    act(() => result.current.review.confirm.cancel());
    expect(result.current.review.confirm.open).toBe(false);
    expect(update).not.toHaveBeenCalled();

    await act(() => result.current.handleValidSubmit(dearer));
    await act(() => result.current.review.confirm.proceed());
    expect(update).toHaveBeenCalledTimes(1);
    expect(close).toHaveBeenCalled();
  });

  it("asks for a paused listing too", async () => {
    const { result } = await editor("PAUSED");
    await act(() => result.current.handleValidSubmit(dearer));
    expect(result.current.review.confirm.open).toBe(true);
  });

  it("saves at once when no pricing figure changed", async () => {
    const { result } = await editor();
    await act(() => result.current.handleValidSubmit(unchanged));
    expect(update).toHaveBeenCalled();
  });

  it("saves at once for a draft, and for the platform's own edits", async () => {
    const draft = await editor("DRAFT");
    await act(() => draft.result.current.handleValidSubmit(dearer));
    expect(update).toHaveBeenCalledTimes(1);
    expect(draft.result.current.review.notice).toBeNull();

    signIn(null);
    const admin = await editor();
    expect(admin.result.current.review.notice).toBeNull();
  });

  it("says so on the form and marks each changed figure with what was approved", async () => {
    const { result } = await editor();
    expect(result.current.review.notice).toBe(LABELS.listingReviewNoticeLive);
    expect(result.current.review.fieldNotes).toEqual({});
    act(() =>
      result.current.setValues({
        ...result.current.values,
        compareAtPrice: "2499",
      }),
    );
    expect(Object.keys(result.current.review.fieldNotes)).toEqual([
      "compareAtPrice",
    ]);
    expect(result.current.review.fieldNotes.compareAtPrice).toContain("1,999");
  });

  it("takes the price of a product with variants from the variants", async () => {
    const { result } = await editor();
    expect(result.current.priceFromVariants).toBe(true);
  });

  it("is asked before a variant's price changes or one is added, not for stock", async () => {
    load();
    const save = vi
      .spyOn(productsApi, "updateVariant")
      .mockResolvedValue({} as never);
    const { result } = renderCatalogHook(() =>
      useProductVariantsDialog({ productId: "p1", open: true }),
    );
    await waitFor(() => expect(result.current.rows).toHaveLength(1));

    act(() => result.current.patchExisting("var1", { stock: "9" }));
    await act(async () => result.current.saveExisting("var1"));
    expect(result.current.review.confirm.open).toBe(false);
    expect(save).toHaveBeenCalledTimes(1);

    await waitFor(() => expect(result.current.busyKey).toBeNull());
    act(() => result.current.patchExisting("var1", { price: "1400" }));
    await act(async () => result.current.saveExisting("var1"));
    expect(result.current.review.confirm.open).toBe(true);
    expect(save).toHaveBeenCalledTimes(1);
    await act(async () => result.current.review.confirm.proceed());
    expect(save).toHaveBeenCalledTimes(2);
  });
});
