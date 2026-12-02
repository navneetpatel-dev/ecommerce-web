"use client";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { useImportEditor } from "../../hooks/imports/useImportEditor.hook";
import type { useImportWorkspace } from "../../hooks/imports/useImportWorkspace.hook";
import type {
  ImportSession,
  ImportFields,
} from "../../types/imports/import.types";
import { ImportAssets } from "./ImportAssets.component";
import { ImportMapping } from "./ImportMapping.component";
import { ImportPreview } from "./ImportPreview.component";
import { importStyles as s } from "../../styles/imports/importWorkspace.styles";
export function ImportSessionEditor({
  session,
  fields,
  workspace,
  productPath,
}: {
  session: ImportSession;
  fields: ImportFields;
  workspace: ReturnType<typeof useImportWorkspace>;
  productPath: string;
}) {
  const e = useImportEditor(session, workspace);
  return (
    <>
      <p className={s.status} role="status">
        Import {session.status.toLowerCase()} · {e.ready} ready · {e.blocked}{" "}
        need correction · {e.created} drafts created. Target vendor:{" "}
        {e.vendorName}. {session.data.groups.length} products ·{" "}
        {e.totalVariants} variants · {session.data.assets.length} images ·{" "}
        {e.incomplete} incomplete drafts. You can leave this page and reopen the
        session from history.
      </p>
      <ImportMapping
        session={session}
        fields={fields}
        draft={e.draft}
        onChange={e.mappingChange}
        disabled={e.disabled}
      />
      <ImportAssets
        assets={session.data.assets}
        unused={session.data.unusedAssets}
        onChange={e.images.chooseImages}
        disabled={e.disabled}
        progress={e.images.progress}
        errors={e.images.errors}
      />
      <section className={s.card} aria-labelledby="import-validation-title">
        <h2 id="import-validation-title" className={s.heading}>
          Validate before creating drafts
        </h2>
        <label className={s.checkbox}>
          <input
            className={s.checkboxInput}
            type="checkbox"
            checked={e.draft.allowIncomplete}
            onChange={e.incompleteChange}
            disabled={e.disabled}
          />
          Allow incomplete drafts without images. They must be completed before
          submission.
        </label>
        <Button onClick={e.validate} disabled={e.disabled}>
          Validate / retry failed products
        </Button>
        <p className={s.hint}>
          Validation creates no products. Correct blocked groups in your source
          file or image assignments, then validate again. Products already
          created are preserved.
        </p>
        {e.changed ? (
          <p className={s.warning} role="status">
            Changes need validation. The preview below shows the last server
            validation.
          </p>
        ) : null}
      </section>
      {session.data.groups.length ? (
        <ImportPreview
          groups={session.data.groups}
          draft={e.draft}
          assign={e.assign}
          disabled={e.disabled}
          productPath={productPath}
        />
      ) : null}
      <section className={s.card} aria-labelledby="import-commit-title">
        <h2 id="import-commit-title" className={s.heading}>
          5. Create draft products
        </h2>
        <p className={s.hint}>
          Only validated, ready products will be created. Drafts follow the
          normal vendor submission, consent, KYC and approval rules.
        </p>
        <label className={s.checkbox}>
          <input
            className={s.checkboxInput}
            type="checkbox"
            checked={e.allowPartial}
            onChange={e.partialChange}
            disabled={e.disabled}
          />
          Import only ready products and leave blocked products for correction.
        </label>
        <div className={s.row}>
          <Button onClick={e.commit} disabled={!e.canCommit}>
            Create {e.ready} draft products
          </Button>
          <Button
            variant="outline"
            onClick={workspace.downloadErrors}
            disabled={workspace.busy}
          >
            Download error report
          </Button>
          {e.active ? (
            <Button
              variant="outline"
              onClick={e.cancel}
              disabled={workspace.busy}
            >
              Cancel pending products
            </Button>
          ) : null}
          <Link className={s.link} href={`${productPath}?status=DRAFT`}>
            View draft products
          </Link>
        </div>
        {e.active ? (
          <div role="status" className={s.stack}>
            <progress
              className={s.progress}
              max={session.data.groups.length || 1}
              value={e.finished}
              aria-label="Products processed"
            />
            <p className={s.hint}>
              {e.finished} of {session.data.groups.length} processed.
              Cancellation preserves completed drafts.
            </p>
          </div>
        ) : null}
      </section>
    </>
  );
}
