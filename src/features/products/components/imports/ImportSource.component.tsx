"use client";
import { InfiniteSingleSelect } from "@/shared/components/InfiniteSingleSelect";
import { FilePicker } from "@/shared/components/FileUpload/FilePicker.component";
import { Button } from "@/shared/components/ui/button";
import { useImportVendor } from "../../hooks/imports/useImportVendor.hook";
import type { useImportWorkspace } from "../../hooks/imports/useImportWorkspace.hook";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
type Workspace = ReturnType<typeof useImportWorkspace>;
export function ImportSource({
  workspace: w,
  platform,
  locked,
}: {
  workspace: Workspace;
  platform: boolean;
  locked: boolean;
}) {
  const picker = useImportVendor(w.vendorId);
  return (
    <section className={s.card} aria-labelledby="import-source-title">
      <h2 id="import-source-title" className={s.heading}>
        1. Choose your product file
      </h2>
      <p className={s.hint}>
        One row per variant. Use the same productKey to group options. Upload
        images as files in the next step. CSV or Excel, up to 500 variant rows
        and 2MB.
      </p>
      <div className={s.row}>
        <Button variant="outline" onClick={w.downloadCsv} disabled={w.busy}>
          CSV template
        </Button>
        <Button variant="outline" onClick={w.downloadExcel} disabled={w.busy}>
          Excel template with instructions
        </Button>
      </div>
      {platform && !w.id ? (
        <label className={s.label}>
          Target vendor{" "}
          <InfiniteSingleSelect
            value={w.vendorId}
            onChange={w.setVendorId}
            fetchPage={picker.fetchPage}
            pinnedOption={picker.pinnedOption}
            allowNone={false}
            placeholder="Choose an approved vendor"
            disabled={w.busy}
          />
        </label>
      ) : null}
      {w.job.data ? (
        <p className={s.status}>
          Current source: {w.job.data.data.source.filename} ·{" "}
          {w.job.data.data.source.sheet} · {w.job.data.data.source.rows.length}{" "}
          variant rows. Replacing it preserves completed products by productKey.
        </p>
      ) : null}
      <FilePicker
        accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        maxBytes={2 * 1024 * 1024}
        maxRows={500}
        value={w.file}
        onChange={w.setFile}
        disabled={locked || w.busy}
        label={w.id ? "Corrected source file" : "Product source file"}
        hint="Choose or drop a CSV or Excel file"
      />
      <Button
        onClick={w.uploadSource}
        disabled={
          locked || w.busy || !w.file || (platform && !w.id && !w.vendorId)
        }
      >
        {w.id ? "Replace source file" : "Continue with this file"}
      </Button>
    </section>
  );
}
