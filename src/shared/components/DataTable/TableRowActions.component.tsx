"use client";

import {
  Children,
  useId,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { useRowActionsMenu } from "../../hooks/data-table/useRowActionsMenu.hook";
import { tableRowActionsStyles } from "../../styles/data-table/dataTableComponents.styles";
import { rowActionsStyles } from "../../styles/data-table/rowActions.styles";
import { RowActionsHost } from "./RowActions/RowActionsHost.component";
import { RowActionsPanel } from "./RowActions/RowActionsPanel.component";
import { RowActionsTrigger } from "./RowActions/RowActionsTrigger.component";

interface TableRowActionsProps {
  /** `RowActionButton`s, or components that render them. */
  children: ReactNode;
  className?: string;
  /** Expand inside a card header so the fields below stay clear. */
  inline?: boolean;
}

const stopRowEvent = (event: SyntheticEvent) => event.stopPropagation();

function InlineRowActions({
  menu,
  triggerRef,
}: {
  menu: Omit<ReturnType<typeof useRowActionsMenu>, "triggerRef">;
  triggerRef: ReturnType<typeof useRowActionsMenu>["triggerRef"];
}) {
  const panelId = useId();

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    stopRowEvent(event);
    menu.handleOpenChange(!menu.open);
  };

  const handleEscape = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!menu.open || event.key !== "Escape") return;
    event.preventDefault();
    stopRowEvent(event);
    menu.handleOpenChange(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      role="presentation"
      className={rowActionsStyles.inlineLayout}
      onKeyDown={handleEscape}
      onClick={stopRowEvent}
    >
      <RowActionsTrigger
        ref={triggerRef}
        busy={menu.busy}
        aria-controls={panelId}
        aria-expanded={menu.open}
        onClick={handleToggle}
      />
      <div
        id={panelId}
        role="group"
        aria-label={LABELS.moreActions}
        className={rowActionsStyles.inlinePanel}
        hidden={!menu.open}
      >
        {menu.open && (
          <RowActionsPanel
            entries={menu.entries}
            onSelect={menu.handleSelect}
          />
        )}
      </div>
    </div>
  );
}

/**
 * Row actions always render as a ⋮ menu, never as inline buttons in table cells.
 */
export function TableRowActions({
  children,
  className,
  inline = false,
}: TableRowActionsProps) {
  const { triggerRef, ...menu } = useRowActionsMenu();

  if (Children.toArray(children).length === 0) return null;

  return (
    <div
      className={cn(
        inline
          ? rowActionsStyles.inlineLayout
          : tableRowActionsStyles.container,
        className,
      )}
    >
      {inline ? (
        <InlineRowActions menu={menu} triggerRef={triggerRef} />
      ) : (
        <Popover open={menu.open} onOpenChange={menu.handleOpenChange}>
          <PopoverTrigger asChild>
            <RowActionsTrigger
              ref={triggerRef}
              busy={menu.busy}
              onClick={stopRowEvent}
            />
          </PopoverTrigger>
          <PopoverContent
            align="end"
            collisionPadding={12}
            sideOffset={4}
            aria-label={LABELS.moreActions}
            className={rowActionsStyles.panel}
            onClick={stopRowEvent}
            onCloseAutoFocus={menu.handleCloseAutoFocus}
          >
            <RowActionsPanel
              entries={menu.entries}
              onSelect={menu.handleSelect}
            />
          </PopoverContent>
        </Popover>
      )}
      {menu.hostMounted ? (
        <RowActionsHost key={menu.session} registry={menu.registry}>
          {children}
        </RowActionsHost>
      ) : null}
      <span role="status" className={rowActionsStyles.status}>
        {menu.busy ? LABELS.rowActionRunning : null}
      </span>
    </div>
  );
}
