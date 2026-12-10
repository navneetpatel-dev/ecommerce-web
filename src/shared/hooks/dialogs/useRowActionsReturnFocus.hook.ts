"use client";

import { useState } from "react";

const triggerSelector = "[data-row-actions-trigger]";
const rowSelector = "[data-row-focus-key]";
const scopeSelector = "[data-row-focus-scope]";
const restoredFocusAttribute = "data-row-focus-restored";

function focusedRowActionsTrigger() {
  if (typeof document === "undefined") return null;
  const trigger = document.activeElement;
  if (!(trigger instanceof HTMLElement) || !trigger.matches(triggerSelector)) {
    return null;
  }

  return {
    trigger,
    rowKey: trigger.closest<HTMLElement>(rowSelector)?.dataset.rowFocusKey,
    scope: trigger.closest(scopeSelector),
  };
}

function focusTrigger(trigger: HTMLElement) {
  if (!trigger.isConnected) return false;
  trigger.focus({ preventScroll: true });
  if (document.activeElement !== trigger) return false;

  // Pointer dismissal can restore focus without matching :focus-visible.
  if (!trigger.hasAttribute(restoredFocusAttribute)) {
    trigger.setAttribute(restoredFocusAttribute, "");
    trigger.addEventListener(
      "blur",
      () => trigger.removeAttribute(restoredFocusAttribute),
      { once: true },
    );
  }
  return true;
}

/** Sends focus back to the row ⋮ button when a dialog opened from its menu closes. */
export function useRowActionsReturnFocus(
  onCloseAutoFocus?: (event: Event) => void,
) {
  // Read during the first render, before an `autoFocus` field inside the dialog takes over.
  const [opener] = useState(focusedRowActionsTrigger);

  return (event: Event) => {
    onCloseAutoFocus?.(event);
    if (event.defaultPrevented || !opener) return;
    if (focusTrigger(opener.trigger)) {
      event.preventDefault();
      return;
    }
    if (opener.rowKey === undefined || !opener.scope?.isConnected) return;

    // A viewport change can hide the table row while showing the same record as a card.
    for (const row of opener.scope.querySelectorAll<HTMLElement>(rowSelector)) {
      if (
        row.dataset.rowFocusKey !== opener.rowKey ||
        row.closest(scopeSelector) !== opener.scope
      ) {
        continue;
      }

      const trigger = row.querySelector<HTMLElement>(triggerSelector);
      if (trigger && trigger !== opener.trigger && focusTrigger(trigger)) {
        event.preventDefault();
        return;
      }
    }
  };
}
