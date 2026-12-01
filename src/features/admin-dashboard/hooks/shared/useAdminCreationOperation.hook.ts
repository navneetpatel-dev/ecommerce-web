import { useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { ApiError } from "@/shared/types/apiError.types";
import {
  getCreationReceipt,
  type CreationKind,
  type CreationReceipt,
} from "../../api/creation/creationOperations.api";
type Result<T> = { value: T | null; receipt: CreationReceipt | null };
/** Only an opaque operation key is retained; passwords and bank details never enter browser storage. */
export function useAdminCreationOperation<P, T>(
  kind: CreationKind,
  send: (payload: P, key?: string) => Promise<T>,
) {
  const actor = useAuthStore((state) => state.currentUser?.id) ?? "current";
  const storageKey = `admin-creation:${actor}:${kind}`;
  const volatileKey = useRef<string | null>(null);
  const qc = useQueryClient();
  const queryKey = ["admin", "creation-recovery", actor, kind];
  const read = () => {
    try {
      return sessionStorage.getItem(storageKey) ?? volatileKey.current;
    } catch {
      return volatileKey.current;
    }
  };
  const save = (key: string | null) => {
    volatileKey.current = key;
    try {
      if (key) sessionStorage.setItem(storageKey, key);
      else sessionStorage.removeItem(storageKey);
    } catch {
      /* The in-memory key still prevents duplicate retries in this tab. */
    }
  };
  const recovery = useQuery({
    queryKey,
    queryFn: async () => {
      const key = read();
      return key
        ? { pending: true, key, ...(await getCreationReceipt(kind, key)) }
        : { pending: false, key: null, receipt: null };
    },
    retry: false,
    refetchOnWindowFocus: false,
  });
  const complete = () => {
    save(null);
    qc.setQueryData(queryKey, { pending: false, key: null, receipt: null });
  };
  const submit = async (payload: P): Promise<Result<T>> => {
    const previous = read();
    const key = previous ?? crypto.randomUUID();
    save(key);
    if (previous) {
      try {
        const existing = await getCreationReceipt(kind, key);
        if (existing.receipt) {
          complete();
          return { value: null, receipt: existing.receipt };
        }
      } catch {
        /* The same key is safe to retry even when status lookup is temporarily unavailable. */
      }
    }
    try {
      const value = await send(payload, key);
      complete();
      return { value, receipt: null };
    } catch (error) {
      if (
        error instanceof ApiError &&
        [
          "VALIDATION_ERROR",
          "DELETED_ACCOUNT_EXISTS",
          "ALREADY_EXISTS",
          "FORBIDDEN",
        ].includes(error.code)
      ) {
        complete();
        throw error;
      }
      try {
        const status = await getCreationReceipt(kind, key);
        if (status.receipt) {
          complete();
          return { value: null, receipt: status.receipt };
        }
      } catch {
        /* Preserve the operation identity until the outcome can be reconciled. */
      }
      void qc.invalidateQueries({ queryKey });
      throw error;
    }
  };
  const retryRecovery = () => {
    void recovery.refetch();
  };
  const takeReceipt = () => {
    const receipt = recovery.data?.receipt;
    if (receipt) complete();
    return receipt;
  };
  return {
    submit,
    recovery: recovery.data,
    recoveryError: recovery.error,
    recoveryLoading: recovery.isFetching,
    retryRecovery,
    takeReceipt,
  };
}
