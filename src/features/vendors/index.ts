// Vendors feature — public API
export { vendorsApi } from "./api/directory/vendors.api";
export type {
  KycChecklistItem,
  VendorDirectoryItem,
} from "./api/directory/vendors.api";
export {
  vendorKeys,
  useVendorById,
  useUpdateVendor,
} from "./api/directory/vendors.queries";
export {
  resolveVendorBySlugServer,
  resolveVendorSeoEntry,
} from "./api/seo/vendorSeo.server";
export { VendorRegisterPage } from "./pages/register/VendorRegisterPage.page";
export { VendorsIndexPage } from "./pages/index/VendorsIndexPage.page";
export { VendorStorefrontPage } from "./pages/storefront/VendorStorefrontPage.page";

export { VendorCategoryPicker } from "./components/category-picker/VendorCategoryPicker.component";
export type { CategoryFetcher } from "./components/category-picker/vendorCategoryPicker.types";
export { useVendorDocumentPreview } from "./hooks/register/useVendorDocumentPreview.hook";

export { SignedDocumentImageViewer } from "./components/documents/SignedDocumentImageViewer.component";
export { useSignedDocumentPreview } from "./hooks/useSignedDocumentPreview.hook";
