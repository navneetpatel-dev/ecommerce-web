import { VendorNewBugReportPage } from "@/features/bugReports";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";

export const metadata = generateNoIndexMetadata("New seller bug report");

export default async function AdminNewVendorBugReportRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VendorNewBugReportPage targetVendorId={id} />;
}
