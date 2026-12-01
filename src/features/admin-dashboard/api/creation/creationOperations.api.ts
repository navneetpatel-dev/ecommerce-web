import { apiClient } from "@/shared/api/client/client";
export type CreationKind = "USER" | "VENDOR";
export type CreationReceipt = {
  operationId: string;
  resourceId: string;
  outcome: "CREATED" | "RESTORED";
  kind: CreationKind;
};
export function getCreationReceipt(kind: CreationKind, key: string) {
  return apiClient.get<{ receipt: CreationReceipt | null }>(
    `/api/${kind === "USER" ? "users" : "vendors"}/creation-operations/${encodeURIComponent(key)}`,
  );
}
