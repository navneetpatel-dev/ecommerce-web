import { adminTagsStyles as styles } from "../../../styles/controls/adminTags.styles";

interface AdminTagSuggestionsProps {
  tags: string[];
  disabled: boolean;
  onPick: (tag: string) => void;
}

export function AdminTagSuggestions({
  tags,
  disabled,
  onPick,
}: AdminTagSuggestionsProps) {
  return (
    <div className={styles.suggestions}>
      {tags.slice(0, 6).map((tag) => (
        <SuggestionButton
          key={tag}
          tag={tag}
          disabled={disabled}
          onPick={onPick}
        />
      ))}
    </div>
  );
}

function SuggestionButton({
  tag,
  disabled,
  onPick,
}: {
  tag: string;
  disabled: boolean;
  onPick: (tag: string) => void;
}) {
  const pick = () => onPick(tag);
  return (
    <button
      type="button"
      className={styles.suggestion}
      disabled={disabled}
      onClick={pick}
    >
      {tag}
    </button>
  );
}
