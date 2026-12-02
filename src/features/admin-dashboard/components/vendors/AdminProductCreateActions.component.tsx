"use client";
import Link from "next/link";
import { PackagePlus, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";
export function AdminProductCreateActions({
  onCreate,
}: {
  onCreate: () => void;
}) {
  return (
    <>
      <Button variant="outline" asChild>
        <Link href="/admin/products/import">Import products</Link>
      </Button>
      <Button type="button" onClick={onCreate} className={styles.createButton}>
        <Plus className={styles.createIconMobile} aria-hidden />
        <PackagePlus className={styles.createIconDesktop} aria-hidden />
        <span className={styles.createLabelMobile}>Create</span>
        <span className={styles.createLabelDesktop}>
          {LABELS.addProductForVendor}
        </span>
      </Button>
    </>
  );
}
