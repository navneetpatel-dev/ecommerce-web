"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useScrollAlertsIntoView } from "@/shared/hooks/ui/useScrollAlertsIntoView.hook";
import {
  DialogCloseButton,
  type DialogCloseButtonPlacement,
} from "./dialog-close-button";
import { cn } from "@/shared/utils/dom/cn";
import { withoutOwnScroll } from "@/shared/utils/dom/withoutOwnScroll";
import { RowActionsBoundary } from "../DataTable/RowActions/rowActionsContext";
import { DialogReturnFocusContent } from "./dialog-return-focus-content";
import { dialogStyles } from "../../styles/ui/dialog.styles";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(dialogStyles.overlay, className)}
    style={{ animationDuration: "var(--motion-moderate)" }}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    presentation?: "default" | "fullscreen";
    mobileLayout?: "full" | "compact";
    hideCloseButton?: boolean;
    closeButtonClassName?: string;
    closeButtonPlacement?: Exclude<DialogCloseButtonPlacement, "fullscreen">;
    bodyClassName?: string;
  }
>(
  (
    {
      className,
      children,
      presentation = "default",
      mobileLayout = "full",
      hideCloseButton = false,
      closeButtonClassName,
      closeButtonPlacement = "row",
      bodyClassName,
      onCloseAutoFocus,
      onPointerDownOutside,
      onEscapeKeyDown,
      ...props
    },
    ref,
  ) => {
    const pointerDismissal = React.useRef<"outside" | "close-button" | null>(
      null,
    );
    // An error appearing below the fold (after Save) scrolls into view.
    const bodyRef = useScrollAlertsIntoView<HTMLDivElement>();
    const isFullscreen = presentation === "fullscreen";

    const handleCloseAutoFocus = (event: Event) => {
      onCloseAutoFocus?.(event);
      if (pointerDismissal.current === "outside") event.preventDefault();
    };

    const handleAfterCloseAutoFocus = (event: Event) => {
      // A row action gets first chance to restore focus after the close button.
      if (pointerDismissal.current === "close-button") event.preventDefault();
      pointerDismissal.current = null;
    };

    const closeButtonElement = !hideCloseButton && (
      <DialogCloseButton
        placement={isFullscreen ? "fullscreen" : closeButtonPlacement}
        className={closeButtonClassName}
        onPointerClose={() => {
          pointerDismissal.current = "close-button";
        }}
      />
    );

    return (
      <DialogPortal>
        <DialogOverlay />
        {/* Flex centering avoids transform-based fixed positioning, which can
            enlarge document overflow and leave a page scrollbar beside the modal. */}
        <div
          data-dialog-layout={isFullscreen ? undefined : mobileLayout}
          className={cn(
            dialogStyles.portalWrap,
            isFullscreen
              ? dialogStyles.portalWrapFullscreen
              : dialogStyles.portalWrapDefault,
          )}
        >
          <DialogReturnFocusContent
            ref={ref}
            data-dialog-surface
            className={cn(
              dialogStyles.contentBase,
              isFullscreen
                ? dialogStyles.contentFullscreen
                : dialogStyles.contentDefault,
              withoutOwnScroll(className),
            )}
            style={{ animationDuration: "var(--motion-moderate)" }}
            onPointerDownOutside={(event) => {
              pointerDismissal.current = "outside";
              onPointerDownOutside?.(event);
            }}
            onEscapeKeyDown={(event) => {
              pointerDismissal.current = null;
              onEscapeKeyDown?.(event);
            }}
            onCloseAutoFocus={handleCloseAutoFocus}
            onAfterCloseAutoFocus={handleAfterCloseAutoFocus}
            {...props}
          >
            {closeButtonElement}
            <div
              ref={bodyRef}
              className={cn(
                dialogStyles.bodyBase,
                !className?.includes("p-0") && dialogStyles.bodyPadding,
                bodyClassName,
              )}
            >
              <RowActionsBoundary>{children}</RowActionsBoundary>
            </div>
          </DialogReturnFocusContent>
        </div>
      </DialogPortal>
    );
  },
);
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(dialogStyles.header, className)} {...props} />
);

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    data-slot="dialog-footer"
    className={cn(dialogStyles.footer, className)}
    {...props}
  />
);

const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(dialogStyles.title, className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn(dialogStyles.description, className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  withoutOwnScroll,
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
