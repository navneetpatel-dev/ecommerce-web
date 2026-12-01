import { Button } from "@/shared/components/ui/button";
import { infiniteSingleSelectStyles as styles } from "../../styles/infinite-single-select/infiniteSingleSelect.styles";
export function SelectPageStatus({
  total,
  loaded,
  error,
  retry,
}: {
  total: number;
  loaded: number;
  error: boolean;
  retry: () => void;
}) {
  return (
    <div className={styles.listbox.hint}>
      {error ? (
        <Button type="button" variant="outline" onClick={retry}>
          Try again
        </Button>
      ) : (
        <span role="status">
          Showing {loaded} of {total}
        </span>
      )}
    </div>
  );
}
