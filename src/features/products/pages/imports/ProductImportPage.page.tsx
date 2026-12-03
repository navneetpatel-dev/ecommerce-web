"use client";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { useImportWorkspace } from "../../hooks/imports/useImportWorkspace.hook";
import { ImportSource } from "../../components/imports/ImportSource.component";
import { ImportSessionEditor } from "../../components/imports/ImportSessionEditor.component";
import { ImportHistory } from "../../components/imports/ImportHistory.component";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
export function ProductImportPage({
  platform = false,
}: {
  platform?: boolean;
}) {
  const w = useImportWorkspace(platform);
  const path = platform ? "/admin/products" : "/vendor/dashboard/products";
  const locked = ["QUEUED", "RUNNING"].includes(w.job.data?.status || "");
  return (
    <RequirePermission permission={PERMISSIONS.PRODUCT_CREATE}>
      <div className={s.page}>
        <header className={s.header}>
          <div>
            <h1 className={s.title}>Import products</h1>
            <p className={s.subtitle}>
              Prepare your catalog in a spreadsheet, upload image files, review
              every product and variant, then create drafts. Saved sessions keep
              progress and results when you leave.
            </p>
          </div>
          <div className={s.row}>
            <Link href={path} className={s.link}>
              Back to products
            </Link>
            {w.id ? (
              <Button variant="outline" onClick={w.newImport} disabled={w.busy}>
                New import
              </Button>
            ) : null}
          </div>
        </header>
        {w.error ? (
          <p className={s.error} role="alert">
            {w.error}
          </p>
        ) : null}
        {w.job.error || w.fields.error ? (
          <p className={s.error} role="alert">
            {getApiErrorMessage(
              w.job.error || w.fields.error,
              "Could not load this import. Reload the page to retry.",
            )}
          </p>
        ) : null}
        <ImportSource workspace={w} platform={platform} locked={locked} />
        {w.job.isLoading ? <p role="status">Loading import…</p> : null}
        {w.job.data && w.fields.data ? (
          <ImportSessionEditor
            key={w.job.data.id}
            session={w.job.data}
            fields={w.fields.data}
            workspace={w}
            productPath={path}
          />
        ) : null}
        {w.history.data ? (
          <ImportHistory items={w.history.data} onResume={w.resume} />
        ) : null}
      </div>
    </RequirePermission>
  );
}
