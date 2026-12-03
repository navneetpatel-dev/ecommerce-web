"use client";
import { useEffect, useState, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { invalidateCatalog } from "../../utils/product-editor/invalidateCatalog";
import { importApi } from "../../api/imports/import.api";
import { useRefreshCatalog } from "../product-editor/useRefreshCatalog.hook";
import type { ImportSession } from "../../types/imports/import.types";
export function useImportWorkspace(platform = false) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const id = params.get("session") || "";
  const client = useQueryClient();
  const refresh = useRefreshCatalog();
  const [vendorId, setVendorId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const running = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const fields = useQuery({
    queryKey: ["product-import-fields"],
    queryFn: importApi.fields,
  });
  const history = useQuery({
    queryKey: ["product-import-history", platform, vendorId],
    queryFn: () => importApi.history(platform ? vendorId : undefined),
  });
  const job = useQuery({
    queryKey: ["product-import-session", id],
    queryFn: () => importApi.get(id),
    enabled: !!id,
    refetchInterval: (query) =>
      ["QUEUED", "RUNNING"].includes(query.state.data?.status || "")
        ? 1500
        : false,
    refetchOnWindowFocus: true,
  });
  const createdCount =
    job.data?.data.groups.filter((group) => group.status === "CREATED")
      .length ?? 0;
  useEffect(() => {
    if (createdCount) void invalidateCatalog(client);
  }, [client, createdCount]);
  const status = job.data?.status;
  useEffect(() => {
    if (status === "COMPLETED" || status === "CANCELLED")
      void client.invalidateQueries({ queryKey: ["product-import-history"] });
  }, [client, status]);
  const accept = (session: ImportSession) => {
    client.setQueryData(["product-import-session", session.id], session);
    void client.invalidateQueries({ queryKey: ["product-import-history"] });
    if (session.id !== id) router.replace(`${pathname}?session=${session.id}`);
    if (session.data.groups.some((group) => group.status === "CREATED"))
      refresh();
  };
  const run = async <T>(action: () => Promise<T>): Promise<T | undefined> => {
    if (running.current || imageUploading) return;
    running.current = true;
    setBusy(true);
    setError(null);
    try {
      return await action();
    } catch (error) {
      setError(
        getApiErrorMessage(error, "The import request failed. Please retry."),
      );
    } finally {
      running.current = false;
      setBusy(false);
    }
  };
  const uploadSource = () => {
    if (file)
      void run(async () => {
        accept(
          id
            ? await importApi.replace(id, file)
            : await importApi.create(file, vendorId || undefined),
        );
        setFile(null);
      });
  };
  const newImport = () => {
    setFile(null);
    setError(null);
    router.replace(pathname);
  };
  const downloadCsv = () => {
    void run(() => importApi.template("csv"));
  };
  const downloadExcel = () => {
    void run(() => importApi.template("xlsx"));
  };
  const downloadErrors = () => {
    if (id) void run(() => importApi.errors(id));
  };
  const resume = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!busy && !imageUploading)
      router.replace(`${pathname}?session=${event.currentTarget.value}`);
  };
  return {
    id,
    vendorId,
    setVendorId,
    file,
    setFile,
    busy: busy || imageUploading,
    setImageUploading,
    error,
    fields,
    history,
    job,
    accept,
    run,
    uploadSource,
    newImport,
    downloadCsv,
    downloadExcel,
    downloadErrors,
    resume,
  };
}
