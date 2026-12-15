import type { DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { customerNumberedExport } from "@/shared/hooks/exports/useCustomerListExport.hook";
import { productQnaApi } from "../../api/qna/productQna.api";
import type { MyAnswer, MyQuestion } from "../../types/productQna.types";

export const fetchCustomerQuestionExportPage = customerNumberedExport(
  productQnaApi.myQuestions,
);
export const fetchCustomerAnswerExportPage = customerNumberedExport(
  productQnaApi.myAnswers,
);

export const customerQuestionExportColumns: DataTableColumn<MyQuestion>[] = [
  {
    id: "product",
    header: LABELS.productName,
    exportValue: (row) =>
      row.product?.name || row.productName || LABELS.emptyCell,
  },
  { id: "question", header: "Question", accessor: "question" },
  {
    id: "status",
    header: LABELS.status,
    exportValue: (row) => formatStatusLabel(row.status),
  },
  {
    id: "answerCount",
    header: "Answers",
    exportValue: (row) => row.answerCount ?? row.answers.length,
  },
  {
    id: "createdAt",
    header: LABELS.createdAt,
    exportValue: (row) => formatDateTime(row.createdAt),
  },
];

export const customerAnswerExportColumns: DataTableColumn<MyAnswer>[] = [
  {
    id: "product",
    header: LABELS.productName,
    exportValue: (row) => row.question?.product?.name || LABELS.emptyCell,
  },
  {
    id: "question",
    header: "Question",
    exportValue: (row) => row.question?.question || LABELS.emptyCell,
  },
  { id: "answer", header: "Answer", accessor: "answer" },
  {
    id: "status",
    header: LABELS.status,
    exportValue: (row) =>
      row.status ? formatStatusLabel(row.status) : LABELS.emptyCell,
  },
  {
    id: "createdAt",
    header: LABELS.createdAt,
    exportValue: (row) => formatDateTime(row.createdAt),
  },
];
