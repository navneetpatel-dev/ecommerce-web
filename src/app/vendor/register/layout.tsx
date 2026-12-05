import { StorefrontLayout } from "@/features/storefront";

export default function VendorRegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StorefrontLayout>{children}</StorefrontLayout>;
}
