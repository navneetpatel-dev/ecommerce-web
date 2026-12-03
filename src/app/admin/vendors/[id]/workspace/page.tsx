import { AdminVendorWorkspace } from "@/features/admin-dashboard";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";

export const metadata = generateNoIndexMetadata("Seller workspace");

export default async function AdminVendorWorkspaceRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AdminVendorWorkspace vendorId={id} />;
}
