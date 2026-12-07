"use client";

import { useFieldControl } from "@/shared/components/forms/fieldControl.context";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { infiniteSingleSelectStyles } from "../../styles/infinite-single-select/infiniteSingleSelect.styles";
import type { InfiniteSingleSelectOption } from "../../types/infinite-single-select/types";
import { OptionRow } from "./OptionRow.component";

interface SingleSelectListboxProps {
  listboxId: string;
  options: InfiniteSingleSelectOption[];
  value: string | null;
  disabled: boolean;
  allowNone: boolean;
  noneValue: string;
  noneLabel: string;
  emptyMessage: string;
  initialLoading: boolean;
  loadingMore: boolean;
  loadError: boolean;
  listRef: React.RefObject<HTMLDivElement | null>;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
  onSelect: (next: string) => void;
  renderOption?: (option: InfiniteSingleSelectOption) => ReactNode;
  /** Extra classes merged onto the scrollable list container. */
  listClassName?: string;
}

/** Scrollable option list for InfiniteSingleSelect (loading/empty/rows). */
export function SingleSelectListbox(props: SingleSelectListboxProps) {
  const {
    listboxId,
    options,
    value,
    disabled,
    allowNone,
    noneValue,
    noneLabel,
    emptyMessage,
    initialLoading,
    loadingMore,
    loadError,
    listRef,
    sentinelRef,
    onSelect,
    renderOption: renderContent,
    listClassName,
  } = props;

  const emptyCopy = loadError ? LABELS.couldNotLoadOptions : emptyMessage;

  const renderRow = (option: InfiniteSingleSelectOption) => (
    <OptionRow
      key={option.id}
      optionId={option.id}
      selected={value === option.id}
      label={option.label}
      sublabel={option.sublabel}
      content={renderContent?.(option)}
      disabled={disabled}
      onSelect={onSelect}
    />
  );

  return (
    <div
      ref={listRef}
      id={listboxId}
      role="listbox"
      className={cn(
        infiniteSingleSelectStyles.listbox.container,
        disabled && infiniteSingleSelectStyles.listbox.disabled,
        listClassName,
      )}
      aria-busy={initialLoading || loadingMore}
    >
      {initialLoading ? (
        <ListHint>{LABELS.loading}</ListHint>
      ) : options.length === 0 && !allowNone ? (
        <ListHint>{emptyCopy}</ListHint>
      ) : (
        <>
          {allowNone ? (
            <OptionRow
              optionId={noneValue}
              selected={!value}
              label={noneLabel}
              disabled={disabled}
              onSelect={onSelect}
            />
          ) : null}
          {options.map(renderRow)}
          {options.length === 0 ? <ListHint>{emptyCopy}</ListHint> : null}
          <div
            ref={sentinelRef}
            className={infiniteSingleSelectStyles.listbox.sentinel}
            aria-hidden
          />
          {loadingMore ? (
            <p className={infiniteSingleSelectStyles.listbox.loadingMore}>
              {LABELS.loadingMore}
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

function ListHint({ children }: { children: React.ReactNode }) {
  return <p className={infiniteSingleSelectStyles.listbox.hint}>{children}</p>;
}

export function SearchField(props: {
  id?: string;
  query: string;
  placeholder: string;
  disabled: boolean;
  onQueryChange: (query: string) => void;
}) {
  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    props.onQueryChange(event.target.value);
  };

  return (
    <div className={infiniteSingleSelectStyles.listbox.searchFieldContainer}>
      <Input
        id={props.id}
        maxLength={100}
        value={props.query}
        onChange={handleQueryChange}
        placeholder={props.placeholder}
        aria-label={props.placeholder}
        disabled={props.disabled}
        // eslint-disable-next-line jsx-a11y/no-autofocus -- intentional: this control lives in a dialog/popover that opened from a user action, where moving focus into the panel is the expected behaviour
        autoFocus
      />
    </div>
  );
}

interface TriggerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  open: boolean;
  listboxId: string;
  label: string | null;
  error: boolean;
  muted: boolean;
  disabled: boolean;
}

export const TriggerButton = forwardRef<HTMLButtonElement, TriggerButtonProps>(
  function TriggerButton(
    { open, listboxId, label, error, muted, disabled, className, ...rest },
    ref,
  ) {
    const field = useFieldControl();
    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        id={rest.id ?? field?.controlId}
        aria-describedby={field?.describedById}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        {...rest}
        className={cn(
          infiniteSingleSelectStyles.listbox.triggerButton,
          error && infiniteSingleSelectStyles.listbox.triggerButtonError,
          muted && infiniteSingleSelectStyles.listbox.triggerButtonMuted,
          className,
        )}
      >
        <span className={infiniteSingleSelectStyles.listbox.triggerButtonLabel}>
          {label}
        </span>
        <ChevronDown
          size={16}
          className={infiniteSingleSelectStyles.listbox.triggerButtonIcon}
        />
      </button>
    );
  },
);
