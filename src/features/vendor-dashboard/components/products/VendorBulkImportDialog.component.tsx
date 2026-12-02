"use client";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
/** Entry point to the durable, shared import workspace. */
export function VendorBulkImportDialog(_props: { onImported?: () => void }) {
  return (
    <Button variant="outline" size="sm" asChild>
      <Link href="/vendor/dashboard/products/import">Import products</Link>
    </Button>
  );
}
