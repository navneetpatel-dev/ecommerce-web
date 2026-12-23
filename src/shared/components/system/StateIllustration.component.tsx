import { cn } from "@/shared/utils/dom/cn";
import { errorIllustrationStyles as s } from "../../styles/system/errorIllustration.styles";
import { IllustrationBackdrop } from "./IllustrationBackdrop.component";
import {
  BellFigure,
  EnvelopeFigure,
  MaintenanceFigure,
  OfflineFigure,
} from "./StateIllustrationFigures.component";

export type StateIllustrationVariant =
  | "maintenance"
  | "offline"
  | "mail"
  | "mailOff"
  | "mailDone"
  | "bellOff"
  | "bellDone";

const FIGURES: Record<StateIllustrationVariant, React.ReactNode> = {
  maintenance: <MaintenanceFigure />,
  offline: <OfflineFigure />,
  mail: <EnvelopeFigure mark="heart" />,
  mailOff: <EnvelopeFigure mark="off" />,
  mailDone: <EnvelopeFigure mark="done" />,
  bellOff: <BellFigure mark="off" />,
  bellDone: <BellFigure mark="done" />,
};

interface StateIllustrationProps {
  variant: StateIllustrationVariant;
  className?: string;
}

/**
 * Artwork for quiet full-page messages (maintenance, offline, email links). Same halo and
 * float as `ErrorIllustration`; drawn from palette tokens, so it follows every theme.
 * Decorative only: the heading and message carry the meaning.
 */
export function StateIllustration({
  variant,
  className,
}: StateIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={cn(s.root, s.page, className)}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <IllustrationBackdrop />
      <g className={s.figure}>{FIGURES[variant]}</g>
    </svg>
  );
}
