"use client";

import { useEffect, useState } from "react";
import { productQnaApi } from "@/features/productQna";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ProductQuestion } from "@/shared/api/types";

export function useVendorQnaPage(targetVendorId?: string) {
  const ownVendorId = useAuthStore((state) => state.currentUser?.vendorId);
  const vendorId = targetVendorId ?? ownVendorId;
  const [questions, setQuestions] = useState<ProductQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [refreshVersion, setRefreshVersion] = useState(0);

  const refresh = () => {
    setIsLoading(true);
    setRefreshVersion((version) => version + 1);
  };

  useEffect(() => {
    if (!vendorId) return;

    let cancelled = false;

    void (
      targetVendorId
        ? productQnaApi.forAdminVendor(targetVendorId)
        : productQnaApi.forVendorMe()
    )
      .then((items) => {
        if (!cancelled) {
          setQuestions(items);
          setLoadError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setQuestions([]);
          setLoadError(getApiErrorMessage(err, LABELS.couldNotLoadQuestions));
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [targetVendorId, vendorId, refreshVersion]);

  const handleAnswer = async (questionId: string, answer: string) => {
    setSubmitting(true);
    try {
      const created = await (targetVendorId
        ? productQnaApi.answerForVendor(targetVendorId, questionId, answer)
        : productQnaApi.answer(questionId, { answer }));
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id !== questionId) return q;
          const answers = q.answers ? [...q.answers] : [];
          const answerObj: ProductQuestion["answers"][number] = created || {
            id: `${questionId}-answer`,
            answer,
            authorType: "VENDOR",
            authorName: null,
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
          };
          return {
            ...q,
            answers: [...answers, answerObj],
            myAnswer: answerObj,
          };
        }),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateAnswer = async (answerId: string, answer: string) => {
    setSubmitting(true);
    try {
      const updated = await (targetVendorId
        ? productQnaApi.editAnswerForVendor(targetVendorId, answerId, answer)
        : productQnaApi.updateAnswer(answerId, { answer }));
      setQuestions((prev) =>
        prev.map((q) => {
          const hasAnswer =
            q.myAnswer?.id === answerId ||
            q.answers?.some((a) => a.id === answerId);
          if (!hasAnswer) return q;
          return {
            ...q,
            myAnswer:
              q.myAnswer?.id === answerId
                ? { ...q.myAnswer, ...updated, answer }
                : q.myAnswer,
            answers: (q.answers ?? []).map((a) =>
              a.id === answerId ? { ...a, ...updated, answer } : a,
            ),
          };
        }),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAnswer = async (answerId: string) => {
    await productQnaApi.deleteAnswer(answerId);
    setQuestions((prev) =>
      prev.map((question) => ({
        ...question,
        myAnswer: question.myAnswer?.id === answerId ? null : question.myAnswer,
        answers: (question.answers ?? []).filter(
          (answer) => answer.id !== answerId,
        ),
      })),
    );
  };

  return {
    refresh,
    questions,
    handleDeleteAnswer,
    isLoading: vendorId ? isLoading : false,
    loadError,
    submitting,
    handleAnswer,
    handleUpdateAnswer,
  };
}
