import { apiClient } from "@/shared/api/client/client";
import { postFile } from "@/shared/api/client/postFile";
import { downloadFile } from "@/shared/api/client/downloadFile";
import type {
  ImportDraft,
  ImportSession,
  ImportHistory,
  ImportFields,
  ImportAsset,
} from "../../types/imports/import.types";
const root = "/api/products/imports";
export const importApi = {
  fields: () => apiClient.get<ImportFields>(`${root}/fields`),
  history: (vendorId?: string) =>
    apiClient.get<ImportHistory[]>(
      vendorId ? `${root}?vendorId=${encodeURIComponent(vendorId)}` : root,
    ),
  get: (id: string) => apiClient.get<ImportSession>(`${root}/${id}`),
  create: (file: File, vendorId?: string) =>
    postFile<ImportSession>(root, file, vendorId ? { vendorId } : {}),
  replace: (id: string, file: File) =>
    postFile<ImportSession>(`${root}/${id}/file`, file),
  assets: (id: string, revision: number, assets: ImportAsset[]) =>
    apiClient.patch<ImportSession>(`${root}/${id}/assets`, {
      revision,
      assets,
    }),
  validate: (session: ImportSession, draft: ImportDraft) =>
    apiClient.post<ImportSession>(`${root}/${session.id}/validate`, {
      ...draft,
      revision: session.data.revision,
    }),
  commit: (session: ImportSession, allowPartial: boolean) =>
    apiClient.post<ImportSession>(`${root}/${session.id}/commit`, {
      revision: session.data.revision,
      allowPartial,
    }),
  cancel: (id: string) =>
    apiClient.post<ImportSession>(`${root}/${id}/cancel`, {}),
  template: (format: "csv" | "xlsx") =>
    downloadFile(
      `${root}/template?format=${format}`,
      `products-template.${format}`,
    ),
  errors: (id: string) =>
    downloadFile(`${root}/${id}/errors`, "product-import-errors.csv"),
};
