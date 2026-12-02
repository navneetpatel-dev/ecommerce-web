"use client";
import { useRef, useState, type ChangeEvent } from "react";
import { uploadSingleWithFallback } from "@/shared/hooks/uploads/useUploads.hook";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { importApi } from "../../api/imports/import.api";
import type { ImportSession } from "../../types/imports/import.types";
export function useImportImages(
  session: ImportSession,
  accept: (session: ImportSession) => void,
  onBusyChange: (busy: boolean) => void,
) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const guard = useRef(false);
  const chooseImages = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (guard.current || !files.length) return;
    guard.current = true;
    setUploading(true);
    onBusyChange(true);
    setErrors([]);
    let current = session;
    const failures: string[] = [];
    try {
      if (files.length + current.data.assets.length > 1000)
        throw new Error("Upload up to 1,000 image files per import.");
      for (const [index, file] of files.entries()) {
        setProgress(`Uploading ${index + 1} of ${files.length}: ${file.name}`);
        try {
          if (
            !/^image\/(jpeg|png|webp)$/.test(file.type) ||
            file.size > 5 * 1024 * 1024
          ) {
            failures.push(`${file.name}: use JPG, PNG or WebP up to 5MB.`);
            continue;
          }
          if (
            files.filter(
              (candidate) =>
                candidate.name.toLowerCase() === file.name.toLowerCase(),
            ).length > 1
          ) {
            failures.push(
              `${file.name}: duplicate filenames in this selection; rename them before uploading.`,
            );
            continue;
          }
          const uploaded = await uploadSingleWithFallback({
            entityType: "products",
            entityId: session.id,
            purpose: "images",
            filename: file.name,
            contentType: file.type,
            contentLength: file.size,
            file,
          });
          current = await importApi.assets(session.id, current.data.revision, [
            ...current.data.assets.filter(
              (asset) =>
                asset.filename.toLowerCase() !== file.name.toLowerCase(),
            ),
            { filename: file.name, url: uploaded.url },
          ]);
          accept(current);
        } catch (error) {
          failures.push(
            `${file.name}: ${getApiErrorMessage(error, "Upload failed; select the file again to retry.")}`,
          );
        }
      }
    } catch {
      failures.push("Upload up to 1,000 image files per import.");
    } finally {
      setErrors(failures);
      setProgress("");
      setUploading(false);
      onBusyChange(false);
      guard.current = false;
    }
  };
  return { uploading, progress, errors, chooseImages };
}
