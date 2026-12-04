import { generateNoIndexMetadata } from "@/shared/seo/metadata";
import { VendorAnalyticsPage } from "@/features/vendor-dashboard";

export const metadata = generateNoIndexMetadata("Analytics");

export default function VendorAnalyticsRoute() {
  return <VendorAnalyticsPage />;
}
