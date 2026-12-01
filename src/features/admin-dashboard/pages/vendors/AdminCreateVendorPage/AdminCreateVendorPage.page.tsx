"use client";
import { AdminVendorsPage } from "../AdminVendorsPage.page";
/** Preserve existing creation links while presenting the form over the vendor list. */
export function AdminCreateVendorPage() {
  return <AdminVendorsPage initialCreateOpen />;
}
