"use client";
import { useUnsavedChanges } from "@/shared/hooks/forms/useUnsavedChanges.hook";
import { useState, type ChangeEvent } from "react";
import { useImportVendor } from "./useImportVendor.hook";
import { useImportDraft } from "./useImportDraft.hook";
import { useImportImages } from "./useImportImages.hook";
import { importApi } from "../../api/imports/import.api";
import type { useImportWorkspace } from "./useImportWorkspace.hook";
import type { ImportSession } from "../../types/imports/import.types";

function countLabel(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

export function useImportEditor(
  session: ImportSession,
  workspace: ReturnType<typeof useImportWorkspace>,
) {
  const vendor = useImportVendor(session.vendorId);
  const draft = useImportDraft(session);
  const images = useImportImages(
    session,
    workspace.accept,
    workspace.setImageUploading,
  );
  useUnsavedChanges(draft.changed);
  const [allowPartial, setAllowPartial] = useState(false);
  const active = ["QUEUED", "RUNNING"].includes(session.status);
  const disabled = active || workspace.busy || images.uploading;
  const ready = session.data.groups.filter(
    (group) => group.status === "READY",
  ).length;
  const created = session.data.groups.filter(
    (group) => group.status === "CREATED",
  ).length;
  const blocked = session.data.groups.filter(
    (group) => group.status === "BLOCKED" || group.status === "FAILED",
  ).length;
  const finished = session.data.groups.filter(
    (group) => group.status === "CREATED" || group.status === "FAILED",
  ).length;
  const canCommit =
    !disabled &&
    !draft.changed &&
    session.status === "VALIDATED" &&
    ready > 0 &&
    (allowPartial || blocked === 0);
  const partialChange = (event: ChangeEvent<HTMLInputElement>) =>
    setAllowPartial(event.target.checked);
  const validate = () => {
    void workspace.run(async () =>
      workspace.accept(await importApi.validate(session, draft.draft)),
    );
  };
  const commit = () => {
    if (canCommit)
      void workspace.run(async () =>
        workspace.accept(await importApi.commit(session, allowPartial)),
      );
  };
  const cancel = () => {
    void workspace.run(async () =>
      workspace.accept(await importApi.cancel(session.id)),
    );
  };
  return {
    ...draft,
    vendorName: vendor.pinnedOption?.label || "Selected store",
    productCount: countLabel(session.data.groups.length, "product"),
    variantCount: countLabel(
      session.data.groups.reduce(
        (sum, group) => sum + group.variants.length,
        0,
      ),
      "variant",
    ),
    imageCount: countLabel(session.data.assets.length, "image"),
    incompleteCount: countLabel(
      session.data.groups.filter((group) =>
        group.warnings.some((warning) =>
          warning.startsWith("Incomplete draft"),
        ),
      ).length,
      "incomplete draft",
    ),
    images,
    disabled,
    active,
    ready,
    createLabel: `Create ${countLabel(ready, "draft product")}`,
    createdCount: countLabel(created, "draft"),
    correctionLabel: `${blocked} ${blocked === 1 ? "needs" : "need"} correction`,
    finished,
    allowPartial,
    partialChange,
    canCommit,
    validate,
    commit,
    cancel,
  };
}
