import type { DataTableColumn } from "@/shared/components/DataTable";
import type { ProductQuestion } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { vendorAnswerFor } from "../../../utils/qna/vendorAnswerFor";

export const vendorQuestionColumns: DataTableColumn<ProductQuestion>[] = [
  { id: "question", header: "Question", accessor: "question", truncate: false },
  { id: "productName", header: LABELS.productName, accessor: "productName" },
  { id: "customerName", header: LABELS.customerName, accessor: "customerName" },
  { id: "status", header: LABELS.status, accessor: "status" },
  {
    id: "answerCount",
    header: "Answers",
    cell: (question) => question.answerCount ?? question.answers?.length ?? 0,
  },
  {
    id: "sellerAnswer",
    header: "Your Answer:",
    cell: (question) => vendorAnswerFor(question)?.answer ?? LABELS.emptyCell,
    mobileLayout: "wide",
  },
  {
    id: "createdAt",
    header: "Created",
    cell: (question) => formatDate(question.createdAt),
  },
];
