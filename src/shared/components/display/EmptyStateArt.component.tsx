import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { IllustrationBackdrop } from "@/shared/components/system/IllustrationBackdrop.component";
import { errorIllustrationStyles as s } from "../../styles/system/errorIllustration.styles";

interface EmptyStateArtProps {
  icon: LucideIcon;
  iconClassName?: string;
}

/** The screen's own icon on a floating card, in the same scene as the error artwork. */
export function EmptyStateArt({
  icon: Icon,
  iconClassName,
}: EmptyStateArtProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={cn(s.root, s.empty)}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <IllustrationBackdrop />
      <g className={s.figure}>
        <rect
          x="82"
          y="54"
          width="78"
          height="78"
          rx="18"
          strokeWidth="2"
          transform="rotate(9 121 93)"
          className={s.tileBack}
        />
        <rect
          x="80"
          y="54"
          width="80"
          height="80"
          rx="18"
          strokeWidth="2.5"
          className={s.tile}
        />
        <Icon
          x="98"
          y="72"
          width="44"
          height="44"
          strokeWidth={1.5}
          className={cn(s.tileIcon, iconClassName)}
          aria-hidden
        />
      </g>
    </svg>
  );
}
