import { ProductImportPage } from "@/features/products";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";
export const metadata = generateNoIndexMetadata("Import products");
export default function ImportProducts() {
  return <ProductImportPage platform />;
}
