import { VendorOrdersPage } from "@/features/vendor-dashboard";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";

export const metadata = generateNoIndexMetadata("Seller orders");

export default async function AdminVendorOrdersRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VendorOrdersPage key={id} targetVendorId={id} />;
}
