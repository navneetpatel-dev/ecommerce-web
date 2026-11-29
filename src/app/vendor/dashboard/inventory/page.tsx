import { VendorInventoryPage } from "@/features/vendor-dashboard";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";

export const metadata = generateNoIndexMetadata("Inventory");

export default function VendorInventory() {
  return <VendorInventoryPage />;
}
