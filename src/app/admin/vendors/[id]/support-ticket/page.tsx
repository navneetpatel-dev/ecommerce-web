import { VendorNewTicketPage } from "@/features/supportTickets";
import { generateNoIndexMetadata } from "@/shared/seo/metadata";

export const metadata = generateNoIndexMetadata("New seller support ticket");

export default async function AdminNewVendorTicketRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VendorNewTicketPage targetVendorId={id} />;
}
