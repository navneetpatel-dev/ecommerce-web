import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useEffect, useState } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { VariantFields } from "../components/product-editor/variants/VariantFields.component";
import { VariantCategoryContext } from "../components/product-editor/variants/variantCategory.context";
import {
  emptyVariantDraft,
  toVariantBody,
  validateVariantDraft,
  variantMessages,
  type VariantDraft,
} from "../utils/product-editor/variantDrafts";
import {
  draftOf,
  variantUpdateBody,
} from "../utils/product-editor/variantEdits";
import {
  fromOptionPairs,
  toOptionPairs,
} from "../utils/product-editor/optionPairs";

const latest = {} as { draft: VariantDraft };

function Row({ start }: { start: Partial<VariantDraft> }) {
  const [draft, setDraft] = useState({ ...emptyVariantDraft(), ...start });
  useEffect(() => {
    latest.draft = draft;
  }, [draft]);
  const change = (patch: Partial<VariantDraft>) =>
    setDraft((current) => ({ ...current, ...patch }));
  return <VariantFields draft={draft} onChange={change} />;
}

function renderRow(start: Partial<VariantDraft> = {}) {
  const get = vi.spyOn(apiClient, "get").mockResolvedValue([
    { name: "Colour", choices: ["Red", "Blue"] },
    { name: "Length", choices: [] },
  ] as never);
  render(
    <QueryClientProvider client={new QueryClient()}>
      <VariantCategoryContext.Provider value="c1">
        <Row start={start} />
      </VariantCategoryContext.Provider>
    </QueryClientProvider>,
  );
  return get;
}

/** Opens a dropdown and picks one entry (jsdom lacks the pointer APIs it uses). */
async function pick(
  user: ReturnType<typeof userEvent.setup>,
  name: string,
  option: string,
) {
  await user.click(await screen.findByRole("combobox", { name }));
  await user.click(screen.getByRole("option", { name: option }));
}

describe("a variant's options", () => {
  beforeAll(() => {
    Element.prototype.hasPointerCapture = () => false;
    Element.prototype.releasePointerCapture = () => undefined;
    Element.prototype.scrollIntoView = () => undefined;
  });
  afterEach(() => vi.restoreAllMocks());

  it("are picked from the category's filters", async () => {
    const get = renderRow();
    const user = userEvent.setup();
    await pick(user, "Colour", "Blue");
    await user.type(screen.getByRole("textbox", { name: "Length" }), "90 cm");
    expect(get).toHaveBeenCalledWith(API.categories.variantOptions("c1"));
    expect(latest.draft.options).toBe("Colour: Blue; Length: 90 cm");

    await pick(user, "Colour", LABELS.variantOptionNotSet);
    expect(latest.draft.options).toBe("Length: 90 cm");
  });

  it("can have others the category does not list", async () => {
    renderRow({ options: "Colour: Red" });
    const user = userEvent.setup();
    await screen.findByRole("combobox", { name: "Colour" });
    await user.click(
      screen.getByRole("button", { name: LABELS.variantAddOption }),
    );
    await user.type(
      screen.getByRole("textbox", { name: LABELS.variantOptionName }),
      "Pack size",
    );
    await user.type(
      screen.getByRole("textbox", { name: LABELS.variantOptionValue }),
      "Set of 2",
    );
    expect(latest.draft.options).toBe("Colour: Red; Pack size: Set of 2");
    await user.click(
      screen.getByRole("button", { name: LABELS.variantRemoveOption }),
    );
    expect(latest.draft.options).toBe("Colour: Red");
  });

  it("keeps a saved value the filter no longer lists", async () => {
    renderRow({ options: "colour: Teal" });
    const colour = await screen.findByRole("combobox", { name: "Colour" });
    expect(colour).toHaveTextContent("Teal");
  });

  it("round-trips half-typed pairs, so typing is never undone", () => {
    for (const text of ["", "Pack : ", ": Set ", "A: 1; : ", "Link: a:b"]) {
      expect(fromOptionPairs(toOptionPairs(text))).toBe(text);
    }
  });
});

describe("a variant's weight and low-stock level", () => {
  const filled = { ...emptyVariantDraft(), sku: "S1", price: "10" };

  it("are sent when filled in, and left to the API when blank", () => {
    expect(
      toVariantBody({ ...filled, weightGrams: "220", lowStockAt: "0" }),
    ).toMatchObject({ weightGrams: 220, lowStockAt: 0 });
    const blank = toVariantBody(filled);
    expect(blank).not.toHaveProperty("weightGrams");
    expect(blank).not.toHaveProperty("lowStockAt");
  });

  it("are saved on a saved variant only when changed", () => {
    const saved = {
      id: "v1",
      sku: "S1",
      price: 10,
      stock: 1,
      lowStockAt: 5,
      weightGrams: 500,
      attributes: {},
    };
    expect(variantUpdateBody(draftOf(saved), saved, undefined)).toEqual({
      attributes: {},
    });
    expect(
      variantUpdateBody(
        { ...draftOf(saved), weightGrams: "750", lowStockAt: "2" },
        saved,
        undefined,
      ),
    ).toEqual({ attributes: {}, weightGrams: 750, lowStockAt: 2 });
  });

  it("must be whole numbers the API accepts", () => {
    const messages = variantMessages(LABELS);
    for (const [weightGrams, lowStockAt, bad] of [
      ["", "", false],
      ["1", "0", false],
      ["0", "", true],
      ["1000001", "", true],
      ["", "100001", true],
    ] as const) {
      const errors = validateVariantDraft(
        { ...filled, weightGrams, lowStockAt },
        messages,
      );
      expect([weightGrams, lowStockAt, Object.keys(errors).length > 0]).toEqual(
        [weightGrams, lowStockAt, bad],
      );
    }
  });
});
