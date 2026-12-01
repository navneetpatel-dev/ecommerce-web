import { Button } from "@/shared/components/ui/button";
import { adminCreationDialogStyles as styles } from "../../styles/shared/adminCreationDialog.styles";
export function AdminCreationRecoveryNotice({
  pending,
  completed,
  loading,
  onCheck,
  onRecover,
}: {
  pending: boolean;
  completed: boolean;
  loading: boolean;
  onCheck: () => void;
  onRecover: () => void;
}) {
  if (!pending) return null;
  return (
    <div role="status" className={styles.section}>
      <p>
        {completed
          ? "Your earlier creation request completed successfully. Continue to its result."
          : "An earlier creation request has an unconfirmed outcome. Check its status or retry with the same details."}
      </p>
      <Button
        type="button"
        variant="outline"
        disabled={loading}
        onClick={completed ? onRecover : onCheck}
      >
        {completed ? "Continue to created record" : "Check creation status"}
      </Button>
    </div>
  );
}
