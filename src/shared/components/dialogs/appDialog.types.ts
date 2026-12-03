import type { FormEvent, KeyboardEventHandler, ReactNode, Ref } from "react";
import type { LucideIcon } from "lucide-react";
import type {
  AppDialogSize,
  AppDialogTone,
} from "@/shared/styles/dialogs/appDialog.styles";

export interface AppDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactNode;
  icon: LucideIcon;
  title: string;
  description?: string;
  headerExtra?: ReactNode;
  size?: AppDialogSize;
  tone?: AppDialogTone;
  submitting?: boolean;
  dirty?: boolean;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
  formId?: string;
  submitLabel?: string;
  cancelLabel?: string;
  submitDisabled?: boolean;
  disabledReason?: string | null;
  submitVariant?: "default" | "destructive";
  showSubmitArrow?: boolean;
  footerNote?: string;
  footer?: ReactNode;
  hideFooter?: boolean;
  hideCloseButton?: boolean;
  titleRef?: Ref<HTMLHeadingElement>;
  onOpenAutoFocus?: (event: Event) => void;
  onCloseAutoFocus?: (event: Event) => void;
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
  contentClassName?: string;
  bodyClassName?: string;
  children: ReactNode;
}
