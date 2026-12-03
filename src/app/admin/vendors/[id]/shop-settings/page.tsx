import { VendorShopSettingsPage } from "@/features/vendor-dashboard";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";

export const metadata = generateNoIndexMetadata("Shop settings");

export default async function AdminVendorShopSettingsRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VendorShopSettingsPage targetVendorId={id} />;
}
