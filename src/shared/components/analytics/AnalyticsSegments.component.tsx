import { cn } from "@/shared/utils/dom/cn";
import { analyticsControlsStyles as styles } from "@/shared/styles/analytics/analyticsControls.styles";

interface AnalyticsSegmentsProps<T extends string> {
  label: string;
  value: string;
  options: ReadonlyArray<{ value: T; label: string; disabled?: boolean }>;
  onChange: (value: T) => void;
  className?: string;
}

export function AnalyticsSegments<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: AnalyticsSegmentsProps<T>) {
  const buttons = options.map((option) => {
    const select = () => onChange(option.value);
    return (
      <button
        key={option.value}
        type="button"
        aria-pressed={value === option.value}
        disabled={option.disabled}
        onClick={select}
        className={styles.segment}
      >
        {option.label}
      </button>
    );
  });

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(styles.segments, className)}
    >
      {buttons}
    </div>
  );
}
