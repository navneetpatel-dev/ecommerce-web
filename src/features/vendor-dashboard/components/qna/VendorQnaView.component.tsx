"use client";

import { useState, useMemo } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { VendorDataTable } from "../shared/VendorDataTable.component";
import { useClientPagination } from "@/shared/hooks/pagination/useClientPagination.hook";
import { VendorQuestionActions } from "./VendorQnaView/VendorQuestionActions.component";
import { vendorQuestionColumns } from "./VendorQnaView/vendorQuestionColumns";
import { LABELS } from "@/shared/constants/labels";
import type { ProductQuestion } from "@/shared/api/types";
import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { VendorQnaAnswerDialog } from "./VendorQnaAnswerDialog.component";
import { useVendorQnaViewState } from "../../hooks/qna/useVendorQnaViewState.hook";
import { vendorFeedbackViewsStyles as styles } from "../../styles/reviews/vendorFeedbackViews.styles";

interface VendorQnaViewProps {
  questions: ProductQuestion[];
  isLoading?: boolean;
  embedded?: boolean;
  loadError?: string | null;
  onRefresh?: () => void;
  submitting?: boolean;
  onAnswer: (questionId: string, answer: string) => void | Promise<void>;
  onUpdateAnswer?: (answerId: string, answer: string) => void | Promise<void>;
  onDeleteAnswer?: (answerId: string) => Promise<void>;
}

export function VendorQnaView({
  questions,
  isLoading = false,
  embedded = false,
  loadError = null,
  onRefresh,
  submitting = false,
  onAnswer,
  onUpdateAnswer,
  onDeleteAnswer,
}: VendorQnaViewProps) {
  const Heading = embedded ? "h2" : "h1";
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const {
    targetId,
    initialAnswer,
    handleOpenAnswer,
    handleAnswerOpenChange,
    handleAnswerSubmit,
  } = useVendorQnaViewState({ questions, onAnswer, onUpdateAnswer });

  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (debouncedSearch) {
        const query = debouncedSearch.toLowerCase();
        const text = String(q.question ?? "").toLowerCase();
        const answersText = (q.answers ?? [])
          .map((a) => a.answer)
          .join(" ")
          .toLowerCase();
        const myAns = String(q.myAnswer?.answer ?? "").toLowerCase();
        const prod = String(q.productName ?? "").toLowerCase();
        if (
          !text.includes(query) &&
          !answersText.includes(query) &&
          !myAns.includes(query) &&
          !prod.includes(query)
        ) {
          return false;
        }
      }
      const hasAnswer = Boolean(
        (q.answers && q.answers.length > 0) || q.myAnswer,
      );
      if (status === "UNANSWERED" && hasAnswer) return false;
      if (status === "ANSWERED" && !hasAnswer) return false;
      return true;
    });
  }, [questions, debouncedSearch, status]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };
  const handleClear = () => {
    setPage(1);
    setSearch("");
    setStatus("");
  };
  const responsive = useResponsiveTableFilters({
    onSearchChange: handleSearchChange,
    onClear: handleClear,
  });
  const handleStatusChange = (value: string) => {
    setStatus(value === "__ALL__" ? "" : value);
    setPage(1);
  };
  const activeFilterCount = status ? 1 : 0;

  const { pageRows, setPage, ...pagination } =
    useClientPagination(filteredQuestions);
  const renderActions = (question: ProductQuestion) => (
    <VendorQuestionActions
      question={question}
      onOpenAnswer={handleOpenAnswer}
      onDeleteAnswer={onDeleteAnswer}
    />
  );

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <Heading className={styles.title}>
            {LABELS.questionsAndAnswers}
          </Heading>
        </div>
      </div>

      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={handleClear}
        searchBar={
          <ResponsiveSearchBar
            id="vendor-qna-search"
            value={search}
            placeholder="Search questions, answers, or products..."
            onChange={responsive.handleSearchInputChange}
            onClear={responsive.handleSearchClear}
            onOpenMobileFilters={responsive.handleOpenMobileSheet}
            activeFilterCount={activeFilterCount}
            showShortcutHint
          />
        }
      >
        <div className={filterFieldGridStyles.two}>
          <FormFieldFrame label={LABELS.status} htmlFor="vendor-qna-status">
            <Select
              value={status || "__ALL__"}
              onValueChange={handleStatusChange}
            >
              <SelectTrigger id="vendor-qna-status">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__ALL__">All Questions</SelectItem>
                <SelectItem value="UNANSWERED">Unanswered</SelectItem>
                <SelectItem value="ANSWERED">Answered</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>
      </ResponsiveFiltersPanel>

      <VendorDataTable
        ariaLabel={LABELS.questionsAndAnswers}
        tableId="vendor-qna"
        exportFilename="vendor-questions"
        columns={vendorQuestionColumns}
        rows={pageRows}
        pagination={{ ...pagination, isFiltered: Boolean(search || status) }}
        actions={renderActions}
        loading={isLoading}
        error={loadError}
        onRefresh={onRefresh}
        emptyMessage={LABELS.noQuestionsFound}
      />

      <VendorQnaAnswerDialog
        open={Boolean(targetId)}
        initialAnswer={initialAnswer}
        submitting={submitting}
        onOpenChange={handleAnswerOpenChange}
        onSubmit={handleAnswerSubmit}
      />
    </section>
  );
}
