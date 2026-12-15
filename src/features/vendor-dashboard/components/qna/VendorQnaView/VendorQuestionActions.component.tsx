import { MessageSquare, Pencil, Trash2 } from "lucide-react";
import { AdminConfirmAction } from "@/features/admin-dashboard";
import type { ProductQuestion } from "@/shared/api/types";
import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";
import { vendorAnswerFor } from "../../../utils/qna/vendorAnswerFor";

interface VendorQuestionActionsProps {
  question: ProductQuestion;
  onOpenAnswer: (id: string) => void;
  onDeleteAnswer?: (id: string) => Promise<void>;
}

export function VendorQuestionActions({
  question,
  onOpenAnswer,
  onDeleteAnswer,
}: VendorQuestionActionsProps) {
  const answer = vendorAnswerFor(question);
  const handleAnswer = () => onOpenAnswer(question.id);
  const deleteAnswer =
    answer && onDeleteAnswer ? () => onDeleteAnswer(answer.id) : undefined;

  return (
    <>
      <RecordDetailRowAction detailPresentation="question" record={question} />
      <RowActionButton
        kind={answer ? "edit" : undefined}
        icon={answer ? Pencil : MessageSquare}
        label={answer ? "Edit Answer" : LABELS.answerQuestion}
        onClick={handleAnswer}
      />
      {deleteAnswer ? (
        <AdminConfirmAction
          icon={Trash2}
          label={LABELS.delete}
          title="Delete this seller answer?"
          description={LABELS.deleteAnswerBody}
          dialogVariant="danger"
          tone="danger"
          onConfirm={deleteAnswer}
        />
      ) : null}
    </>
  );
}
