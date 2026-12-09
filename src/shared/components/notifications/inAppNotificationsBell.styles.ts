import { HOVER_ON_SURFACE } from "@/shared/styles/interaction.styles";

export const inAppNotificationsBellStyles = {
  trigger: `relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink transition-colors ${HOVER_ON_SURFACE}`,
} as const;
