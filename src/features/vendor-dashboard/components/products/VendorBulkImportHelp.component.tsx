"use client";

import { Download } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { useBulkImportSample } from "../../hooks/products/useBulkImportSample.hook";
import { vendorBulkImportDialogStyles as styles } from "../../styles/products/vendorDialogs.styles";

/** What the file may hold, and a sample to start from. */
export function VendorBulkImportHelp() {
  const sample = useBulkImportSample();

  return (
    <div className={styles.help}>
      <p className={styles.helpRule}>{LABELS.bulkImportRuleCategory}</p>
      <p className={styles.helpRule}>{LABELS.bulkImportRuleLists}</p>
      <p className={styles.helpRule}>{LABELS.bulkImportRuleOption}</p>
      <p className={styles.helpColumns}>{sample.columns}</p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={sample.download}
      >
        <Download aria-hidden />
        <span>{LABELS.bulkImportDownloadSample}</span>
      </Button>
    </div>
  );
}
