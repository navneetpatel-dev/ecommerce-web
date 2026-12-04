"use client";

import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { useBodyScrollLock } from "@/shared/hooks/scroll/useBodyScrollLock.hook";
import { BottomSheetView } from "@/shared/components/dialogs/BottomSheetView.component";

interface BottomSheetContainerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  toolbar?: React.ReactNode;
  hideFrom?: "md" | "lg" | "xl";
}

const hideFromQueries = {
  md: "(min-width: 48rem)",
  lg: "(min-width: 64rem)",
  xl: "(min-width: 80rem)",
} as const;

export function BottomSheetContainer({
  open,
  onClose,
  title,
  children,
  footer,
  toolbar,
  hideFrom = "md",
}: BottomSheetContainerProps) {
  const hidden = useMediaQuery(hideFromQueries[hideFrom]);
  const visible = open && !hidden;
  useBodyScrollLock(visible);

  return (
    <BottomSheetView
      open={visible}
      onClose={onClose}
      title={title}
      footer={footer}
      toolbar={toolbar}
      hideFrom={hideFrom}
    >
      {children}
    </BottomSheetView>
  );
}
