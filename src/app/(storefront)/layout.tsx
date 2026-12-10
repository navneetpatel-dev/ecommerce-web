import { InlineTableCardActions } from "@/shared/components/DataTable/InlineTableCardActions.component";
import { StorefrontLayout } from "@/features/storefront";

export default function StorefrontRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StorefrontLayout>
      <InlineTableCardActions>{children}</InlineTableCardActions>
    </StorefrontLayout>
  );
}
