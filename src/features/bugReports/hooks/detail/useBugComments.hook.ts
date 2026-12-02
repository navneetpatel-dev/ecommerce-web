"use client";

import { useMemo, useState } from "react";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { LABELS } from "@/shared/constants/labels";
import {
  useAddBugComment,
  useBugCommentsInfinite,
} from "../../api/list/bugReports.queries";
import type { BugReport } from "../../api/list/bugReports.api";

export function useBugComments(report: BugReport, mode: "reporter" | "admin") {
  const commentsQuery = useBugCommentsInfinite(report.id, mode);
  const addComment = useAddBugComment(report.id);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reporterVisible, setReporterVisible] = useState(false);

  const comments = useMemo(
    () =>
      commentsQuery.data?.pages.flatMap((p) => p.items) ??
      report.comments ??
      [],
    [commentsQuery.data, report.comments],
  );

  const submit = async (stillHappening: boolean) => {
    setError(null);
    try {
      await addComment.mutateAsync({
        body: comment.trim(),
        reporterVisible,
        stillHappening,
      });
      setComment("");
      setReporterVisible(false);
    } catch (err) {
      setError(getApiErrorMessage(err, LABELS.bugCouldNotComment));
    }
  };
  const onAddComment = () => submit(false);
  const onStillHappening = () => submit(true);

  return {
    comment,
    setComment,
    error,
    comments,
    commentsQuery,
    addComment,
    onAddComment,
    onStillHappening,
    reporterVisible,
    setReporterVisible,
  };
}
