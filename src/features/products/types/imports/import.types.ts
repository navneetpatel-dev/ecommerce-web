export type ImportAsset = { filename: string; url: string };
export type ImportImage = ImportAsset & { sku?: string };
export type ImportGroup = {
  category: string;
  key: string;
  name: string;
  lines: number[];
  status: "READY" | "BLOCKED" | "PENDING" | "CREATED" | "FAILED";
  product?: {
    categoryId: string;
    name: string;
    description: string;
    compareAtPrice?: number | null;
  };
  variants: {
    sku: string;
    price: number;
    stock: number;
    weightGrams?: number;
    attributes: Record<string, string>;
  }[];
  images: ImportImage[];
  displayPrices: number[];
  issues: {
    line: number;
    sku?: string;
    field: string;
    value: string;
    message: string;
  }[];
  warnings: string[];
  productId?: string;
  error?: string;
};
export type ImportDraft = {
  mapping: Record<string, string>;
  assets: ImportAsset[];
  allowIncomplete: boolean;
  imageOverrides: Record<string, { filename: string; sku?: string }[]>;
};
export type ImportSession = {
  id: string;
  vendorId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  data: ImportDraft & {
    revision: number;
    source: {
      filename: string;
      sheet: string;
      headers: string[];
      rows: { line: number; cells: string[] }[];
    };
    groups: ImportGroup[];
    unusedAssets: string[];
  };
};
export type ImportHistory = Pick<
  ImportSession,
  "id" | "status" | "vendorId" | "createdAt"
> & { filename: string };
export type ImportFields = {
  fields: string[];
  required: string[];
  instructions: string[];
};
