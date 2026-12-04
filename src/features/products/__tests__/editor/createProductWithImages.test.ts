import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { productsApi } from "../../api/listing/products.api";
import {
  createProductWithImages,
  IncompleteProductCreation,
  newProductCreationProgress,
} from "../../utils/product-editor/createProductWithImages";

const notifyError = vi.fn();
vi.mock("@/shared/stores/notifications/errorToast.store", () => ({
  notifyError: (message: string) => notifyError(message),
}));

const body = { name: "Lamp" } as never;
const variant = { sku: "S1", attributes: {}, price: 10, stock: 1 };

beforeEach(() => {
  notifyError.mockReset();
  vi.spyOn(productsApi, "create").mockResolvedValue({ id: "p1" } as never);
  vi.spyOn(productsApi, "createOnBehalf").mockResolvedValue({
    id: "p2",
  } as never);
  vi.spyOn(productsApi, "addVariant").mockResolvedValue({} as never);
  vi.spyOn(productsApi, "addImage").mockResolvedValue({} as never);
});
afterEach(() => vi.restoreAllMocks());

describe("createProductWithImages", () => {
  it("a vendor creates their own product (no vendor id), then its variants and images, first image primary", async () => {
    await createProductWithImages(body, ["a.jpg", "b.jpg"], {
      variants: [variant],
    });
    expect(productsApi.create).toHaveBeenCalledWith(body, expect.any(String));
    expect(productsApi.createOnBehalf).not.toHaveBeenCalled();
    expect(productsApi.addVariant).toHaveBeenCalledWith(
      "p1",
      variant,
      expect.any(String),
    );
    expect(productsApi.addImage).toHaveBeenNthCalledWith(
      1,
      "p1",
      {
        url: "a.jpg",
        isPrimary: true,
      },
      expect.any(String),
    );
    expect(productsApi.addImage).toHaveBeenNthCalledWith(
      2,
      "p1",
      {
        url: "b.jpg",
        isPrimary: false,
      },
      expect.any(String),
    );
  });

  it("an admin lists the product for the chosen vendor", async () => {
    await createProductWithImages(body, [], {
      onBehalf: true,
      vendorId: "v9",
      variants: [variant],
    });
    expect(productsApi.createOnBehalf).toHaveBeenCalledWith(
      "v9",
      body,
      expect.any(String),
    );
    expect(productsApi.create).not.toHaveBeenCalled();
    expect(productsApi.addVariant).toHaveBeenCalledWith(
      "p2",
      variant,
      expect.any(String),
    );
  });

  it("a failing variant or image is counted, never stops the others, and never recreates the product", async () => {
    vi.spyOn(productsApi, "addVariant")
      .mockRejectedValueOnce(new Error("dup sku"))
      .mockResolvedValue({} as never);
    vi.spyOn(productsApi, "addImage").mockRejectedValue(new Error("bad"));
    await expect(
      createProductWithImages(body, ["a.jpg", "b.jpg"], {
        variants: [variant, { ...variant, sku: "S2" }],
      }),
    ).rejects.toBeInstanceOf(IncompleteProductCreation);
    expect(productsApi.addVariant).toHaveBeenCalledTimes(2);
    expect(productsApi.create).toHaveBeenCalledTimes(1);
    expect(notifyError).toHaveBeenCalledTimes(2);
    expect(notifyError.mock.calls[0]![0]).toContain("1 variant");
  });
});

it("retries only failed attachments without creating a second product or variant", async () => {
  const progress = newProductCreationProgress();
  vi.spyOn(productsApi, "addVariant").mockResolvedValue({ id: "v1" } as never);
  vi.spyOn(productsApi, "addImage")
    .mockRejectedValueOnce(new Error("Temporary failure"))
    .mockResolvedValue({ id: "i1" } as never);
  await expect(
    createProductWithImages(body, ["a.jpg"], { variants: [variant], progress }),
  ).rejects.toBeInstanceOf(IncompleteProductCreation);
  await createProductWithImages(body, ["a.jpg"], {
    variants: [variant],
    progress,
  });
  expect(productsApi.create).toHaveBeenCalledTimes(1);
  expect(productsApi.addVariant).toHaveBeenCalledTimes(1);
  expect(productsApi.addImage).toHaveBeenCalledTimes(2);
  expect(vi.mocked(productsApi.addImage).mock.calls[0]).toEqual(
    vi.mocked(productsApi.addImage).mock.calls[1],
  );
});

it("removes an already saved image when it is removed before retry", async () => {
  const progress = newProductCreationProgress();
  vi.spyOn(productsApi, "addVariant")
    .mockRejectedValueOnce(new Error("Temporary failure"))
    .mockResolvedValue({ id: "v1" } as never);
  vi.spyOn(productsApi, "addImage").mockResolvedValue({ id: "i1" } as never);
  const remove = vi
    .spyOn(productsApi, "deleteImage")
    .mockResolvedValue(undefined);
  await expect(
    createProductWithImages(body, ["a.jpg"], { variants: [variant], progress }),
  ).rejects.toBeInstanceOf(IncompleteProductCreation);
  await createProductWithImages(body, [], { variants: [variant], progress });
  expect(remove).toHaveBeenCalledWith("i1");
  expect(productsApi.create).toHaveBeenCalledTimes(1);
});

it("replays an unconfirmed draft before applying edits made while its response was lost", async () => {
  const progress = newProductCreationProgress();
  const create = vi.mocked(productsApi.create);
  create.mockRejectedValueOnce(new TypeError("Connection lost"));
  const update = vi
    .spyOn(productsApi, "update")
    .mockResolvedValue({ id: "p1" } as never);
  await expect(createProductWithImages(body, [], { progress })).rejects.toThrow(
    "Connection lost",
  );
  const edited = { name: "Blue lamp" } as never;
  await createProductWithImages(edited, [], { progress });
  expect(create.mock.calls[0]).toEqual(create.mock.calls[1]);
  expect(update).toHaveBeenCalledWith("p1", edited);
});

it("removes an attachment whose first response was lost when it is omitted on retry", async () => {
  const progress = newProductCreationProgress();
  const add = vi
    .mocked(productsApi.addImage)
    .mockRejectedValueOnce(new TypeError("Connection lost"))
    .mockResolvedValueOnce({ id: "saved-before-disconnect" } as never);
  const remove = vi
    .spyOn(productsApi, "deleteImage")
    .mockResolvedValue(undefined);
  await expect(
    createProductWithImages(body, ["old.jpg"], { progress }),
  ).rejects.toBeInstanceOf(IncompleteProductCreation);
  await createProductWithImages(body, [], { progress });
  expect(add.mock.calls[0]).toEqual(add.mock.calls[1]);
  expect(remove).toHaveBeenCalledWith("saved-before-disconnect");
});

it("does not replace the primary if the first image was saved before its response was lost", async () => {
  const progress = newProductCreationProgress();
  const add = vi
    .mocked(productsApi.addImage)
    .mockRejectedValueOnce(new TypeError("Connection lost"))
    .mockResolvedValueOnce({ id: "second" } as never)
    .mockResolvedValueOnce({ id: "first" } as never);
  await expect(
    createProductWithImages(body, ["first.jpg", "second.jpg"], { progress }),
  ).rejects.toBeInstanceOf(IncompleteProductCreation);
  expect(add.mock.calls[1]?.[1]).toMatchObject({ isPrimary: false });
  await createProductWithImages(body, ["first.jpg", "second.jpg"], {
    progress,
  });
  expect(add.mock.calls[0]).toEqual(add.mock.calls[2]);
});
