"use client";

import { useBodyScrollLock } from "@/shared/hooks/scroll/useBodyScrollLock.hook";
import { BottomSheetView } from "@/shared/components/dialogs/BottomSheetView.component";

interface BottomSheetContainerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  hideFrom?: "md" | "lg" | "xl";
}

export function BottomSheetContainer({
  open,
  onClose,
  title,
  children,
  footer,
  hideFrom,
}: BottomSheetContainerProps) {
  useBodyScrollLock(open);

  return (
    <BottomSheetView
      open={open}
      onClose={onClose}
      title={title}
      footer={footer}
      hideFrom={hideFrom}
    >
      {children}
    </BottomSheetView>
  );
}
