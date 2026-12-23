"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { useTabListScroll } from "@/shared/hooks/ui/useTabListScroll.hook";

const Tabs = TabsPrimitive.Root;

const SCROLL_BTN_CLASS =
  "inline-flex size-7 max-sm:hidden shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-raised text-ink shadow-elevation-1 transition-colors hover:border-brand/50 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function assignRef<T>(ref: React.ForwardedRef<T>, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, forwardedRef) => {
  const { listRef, canScrollLeft, canScrollRight, scrollLeft, scrollRight } =
    useTabListScroll<React.ComponentRef<typeof TabsPrimitive.List>>();

  const setRefs = React.useCallback(
    (node: React.ComponentRef<typeof TabsPrimitive.List> | null) => {
      listRef.current = node;
      assignRef(forwardedRef, node);
    },
    [forwardedRef, listRef],
  );

  return (
    <div className="flex min-w-0 max-w-full items-center gap-1.5">
      {canScrollLeft ? (
        <button
          type="button"
          onClick={scrollLeft}
          aria-label="Scroll tabs left"
          className={SCROLL_BTN_CLASS}
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
      ) : null}
      <TabsPrimitive.List
        ref={setRefs}
        data-scroll-start={canScrollLeft || undefined}
        data-scroll-end={canScrollRight || undefined}
        className={cn(
          "scrollbar-none inline-flex min-h-10 min-w-0 max-w-full items-center justify-start overflow-x-auto overflow-y-hidden overscroll-x-contain text-body-sm text-ink-muted border-b border-line",
          className,
        )}
        {...props}
      />
      {canScrollRight ? (
        <button
          type="button"
          onClick={scrollRight}
          aria-label="Scroll tabs right"
          className={SCROLL_BTN_CLASS}
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );
});
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex shrink-0 cursor-pointer max-sm:min-h-11 items-center justify-center whitespace-nowrap px-4 py-2 font-medium transition-all outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 border-b-2 border-transparent data-[state=active]:border-brand data-[state=active]:text-ink",
      className,
    )}
    style={{ transitionDuration: "var(--motion-base)" }}
    {...props}
  />
));
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand data-[state=inactive]:hidden",
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
