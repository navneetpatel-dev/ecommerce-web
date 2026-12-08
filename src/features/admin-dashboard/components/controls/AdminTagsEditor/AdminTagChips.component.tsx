import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminTagsStyles as styles } from "../../../styles/controls/adminTags.styles";

interface AdminTagChipsProps {
  tags: string[];
  disabled: boolean;
  onRemove: (tag: string) => void;
}

export function AdminTagChips({
  tags,
  disabled,
  onRemove,
}: AdminTagChipsProps) {
  return (
    <ul className={styles.chips}>
      {tags.map((tag) => (
        <AdminTagChip
          key={tag}
          tag={tag}
          disabled={disabled}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}

function AdminTagChip({
  tag,
  disabled,
  onRemove,
}: {
  tag: string;
  disabled: boolean;
  onRemove: (tag: string) => void;
}) {
  const remove = () => onRemove(tag);
  return (
    <li className={styles.chip}>
      <span>{tag}</span>
      <IconCloseButton
        variant="inline"
        disabled={disabled}
        onClick={remove}
        className={styles.chipClose}
        label={formatLabel(adminControlsLabels.tags.remove, { tag })}
      />
    </li>
  );
}
