import { useLayoutEffect, useRef, useState } from "react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminBulkApi } from "../../api/controls/adminControls.api";
import type {
  AdminEntityKind,
  BulkChange,
  BulkResult,
} from "../../types/controls/adminControls.types";

const copy = adminCustomerControlsLabels.bulk;

type MessageDraft = Omit<
  Extract<BulkChange, { action: "MESSAGE" }>,
  "operationId"
>;
type BulkDraft = Exclude<BulkChange, { action: "MESSAGE" }> | MessageDraft;
type Outcome = {
  change: BulkChange;
  succeeded: number;
  failed: BulkResult[];
};

export function useBulkActionRun(
  kind: AdminEntityKind,
  ids: string[],
  deselectAll: () => void,
  onDone: () => void,
) {
  const messageAttempt = useRef<
    { draft: string; operationId: string } | undefined
  >(undefined);
  const inFlight = useRef(false);
  const mounted = useRef(false);
  const [result, setResult] = useState<Outcome>();
  const [retrying, setRetrying] = useState(false);
  const [retryError, setRetryError] = useState<string>();

  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const finish = () => {
    setResult(undefined);
    setRetryError(undefined);
    messageAttempt.current = undefined;
    deselectAll();
    onDone();
  };

  const submit = async (
    targets: string[],
    change: BulkChange,
    previous = 0,
  ) => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      const results = await adminBulkApi.run(kind, targets, change);
      if (!mounted.current) return;
      const byId = new Map(results.map((row) => [row.id, row]));
      const failed = targets.flatMap((id) => {
        const row = byId.get(id);
        return row?.ok ? [] : [row ?? { id, ok: false }];
      });
      const succeeded = previous + targets.length - failed.length;
      if (failed.length) {
        setResult({ change, succeeded, failed });
        return;
      }
      notifySuccess(formatLabel(copy.allDone, { count: succeeded }));
      finish();
    } finally {
      inFlight.current = false;
    }
  };

  const run = (change: BulkDraft) => {
    if (change.action !== "MESSAGE") return submit(ids, change);
    const draft = JSON.stringify([ids, change]);
    if (messageAttempt.current?.draft !== draft) {
      messageAttempt.current = { draft, operationId: crypto.randomUUID() };
    }
    return submit(ids, {
      ...change,
      operationId: messageAttempt.current.operationId,
    });
  };

  const retry = async () => {
    if (!result || inFlight.current) return;
    setRetrying(true);
    setRetryError(undefined);
    try {
      await submit(
        result.failed.map(({ id }) => id),
        result.change,
        result.succeeded,
      );
    } catch (error) {
      if (mounted.current)
        setRetryError(getApiErrorMessage(error, copy.retryError));
    } finally {
      if (mounted.current) setRetrying(false);
    }
  };

  const dismissResult = () => {
    if (!inFlight.current) finish();
  };
  const onResultOpenChange = (open: boolean) => {
    if (!open) dismissResult();
  };

  return {
    run,
    result,
    retry,
    retrying,
    retryError,
    dismissResult,
    onResultOpenChange,
  };
}
