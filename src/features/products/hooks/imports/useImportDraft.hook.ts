"use client";
import { useState, type ChangeEvent } from "react";
import type {
  ImportDraft,
  ImportSession,
} from "../../types/imports/import.types";
export const importDraftOf = (session: ImportSession): ImportDraft => ({
  mapping: session.data.mapping,
  assets: session.data.assets,
  allowIncomplete: session.data.allowIncomplete,
  imageOverrides: session.data.imageOverrides,
});
export function useImportDraft(session: ImportSession) {
  const [draft, setDraft] = useState(() => importDraftOf(session));
  const [version, setVersion] = useState(
    `${session.id}:${session.data.revision}`,
  );
  const [headers, setHeaders] = useState(
    JSON.stringify(session.data.source.headers),
  );
  const nextHeaders = JSON.stringify(session.data.source.headers);
  const nextVersion = `${session.id}:${session.data.revision}`;
  if (version !== nextVersion) {
    setVersion(nextVersion);
    setDraft((current) => ({
      ...current,
      ...(headers !== nextHeaders ? { mapping: session.data.mapping } : {}),
      assets: session.data.assets,
    }));
    setHeaders(nextHeaders);
  }
  const mappingChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;
    setDraft((current) => ({
      ...current,
      mapping: { ...current.mapping, [name]: value },
    }));
  };
  const incompleteChange = (event: ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    setDraft((current) => ({ ...current, allowIncomplete: checked }));
  };
  const assign = (key: string, images: ImportDraft["imageOverrides"][string]) =>
    setDraft((current) => ({
      ...current,
      imageOverrides: { ...current.imageOverrides, [key]: images },
    }));
  const changed =
    JSON.stringify(draft) !== JSON.stringify(importDraftOf(session));
  return { draft, changed, mappingChange, incompleteChange, assign };
}
