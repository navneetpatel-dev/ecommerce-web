import { errorIllustrationStyles as s } from "../../styles/system/errorIllustration.styles";

type FigureMark = "heart" | "off" | "done";

/** The corner badge: what just happened, or is about to. */
function FigureBadge({ mark }: { mark: FigureMark }) {
  if (mark === "done") {
    return (
      <>
        <circle cx="166" cy="72" r="16" strokeWidth="4" className={s.badgeOk} />
        <path
          d="M159 72.5l5 5 9.5-10"
          strokeWidth="3"
          className={s.badgeMark}
        />
      </>
    );
  }
  if (mark === "off") {
    return (
      <>
        <circle cx="166" cy="72" r="16" strokeWidth="4" className={s.badge} />
        <path d="M159 72h14" strokeWidth="3" className={s.badgeMark} />
      </>
    );
  }
  return (
    <>
      <circle
        cx="166"
        cy="72"
        r="16"
        strokeWidth="4"
        className={s.badgeBrand}
      />
      <path
        d="M166 80s-7.5-4.6-7.5-9.6a4.1 4.1 0 0 1 7.5-2.3 4.1 4.1 0 0 1 7.5 2.3c0 5-7.5 9.6-7.5 9.6Z"
        className={s.badgeDot}
      />
    </>
  );
}

/** Maintenance: the shop taking a nap behind its awning while a gear turns. */
export function MaintenanceFigure() {
  return (
    <>
      <path
        d="M82 98H158V154Q158 160 152 160H88Q82 160 82 154Z"
        strokeWidth="2.5"
        className={s.surface}
      />
      <path d="M78 74H162L172 98H68Z" strokeWidth="2.5" className={s.awning} />
      <path
        d="M94.8 74L89 98M111.6 74L110 98M128.4 74L130 98M145.2 74L151 98"
        strokeWidth="2.5"
        className={s.line}
      />
      <path
        d="M68 98q5 10 10.4 10T89 98q5 10 10.4 10T110 98q5 10 10 10t10-10q5 10 10.4 10T151 98q5 10 10.4 10T172 98"
        strokeWidth="2.5"
        className={s.surface}
      />
      <path
        d="M101 126q4 4.5 8 0M131 126q4 4.5 8 0"
        strokeWidth="2.5"
        className={s.line}
      />
      <path d="M115 139q5 4 10 0" strokeWidth="2.5" className={s.line} />
      <g className={s.gear}>
        <circle
          cx="184"
          cy="66"
          r="17"
          strokeWidth="7"
          strokeDasharray="6.6 6.75"
          strokeLinecap="butt"
          className={s.gearTeeth}
        />
        <circle
          cx="184"
          cy="66"
          r="13"
          strokeWidth="2.5"
          className={s.gearBody}
        />
        <circle
          cx="184"
          cy="66"
          r="5"
          strokeWidth="2.5"
          className={s.surface}
        />
      </g>
      <path d="M60 160L70 130h4l10 30Z" strokeWidth="2.5" className={s.cone} />
      <path
        d="M66.6 141h10.9M63.4 150.500h17.500"
        strokeWidth="3"
        className={s.coneStripe}
      />
      <path d="M54 160h36" strokeWidth="2.5" className={s.line} />
      <path
        d="M58 74q0-6 5-6h-5l5-6h-5"
        strokeWidth="2"
        className={s.brandLine}
      />
    </>
  );
}

/** Offline: a cloud that has lost its signal. */
export function OfflineFigure() {
  return (
    <>
      <path
        d="M90 140a24 24 0 0 1-3-47.800A35 35 0 0 1 154 84a28 28 0 0 1 3 56Z"
        strokeWidth="2.5"
        className={s.surface}
      />
      <circle cx="108" cy="112" r="3.2" className={s.inkFill} />
      <circle cx="136" cy="112" r="3.2" className={s.inkFill} />
      <path d="M116 126q6-4.500 12 0" strokeWidth="2.5" className={s.line} />
      <path d="M120 140v8q0 8-8 8H98" strokeWidth="2.5" className={s.line} />
      <rect
        x="85"
        y="150"
        width="13"
        height="12"
        rx="2.5"
        className={s.inkFill}
      />
      <path d="M85 153h-5M85 159h-5" strokeWidth="2" className={s.line} />
      <circle cx="172" cy="66" r="17" strokeWidth="4" className={s.badge} />
      <path
        d="M163.500 63.500q8.500-7 17 0M167 68.500q5-4 10 0"
        strokeWidth="2.5"
        className={s.badgeMark}
      />
      <circle cx="172" cy="73.500" r="1.900" className={s.badgeDot} />
      <path d="M163 75.500l18-19" strokeWidth="2.5" className={s.badgeMark} />
    </>
  );
}

/** Email links: a sealed envelope with a letter peeking out. */
export function EnvelopeFigure({ mark }: { mark: FigureMark }) {
  return (
    <>
      <rect
        x="86"
        y="62"
        width="68"
        height="60"
        rx="6"
        strokeWidth="2.5"
        className={s.surface}
      />
      <path d="M98 78h30M98 88h44" strokeWidth="3" className={s.brandLine} />
      <path
        d="M72 98L120 130L168 98V148Q168 156 160 156H80Q72 156 72 148Z"
        strokeWidth="2.5"
        className={s.envelope}
      />
      <path
        d="M74.500 153.500L104 120M165.500 153.500L136 120"
        strokeWidth="2.5"
        className={s.line}
      />
      <FigureBadge mark={mark} />
    </>
  );
}

/** Stock alerts: the bell, going quiet. */
export function BellFigure({ mark }: { mark: FigureMark }) {
  return (
    <>
      <path d="M120 62v-7" strokeWidth="5" className={s.line} />
      <path
        d="M82 140q9-9 9-28v-8a29 29 0 0 1 58 0v8q0 19 9 28Z"
        strokeWidth="2.5"
        className={s.envelope}
      />
      <path
        d="M109 146a11.500 11.500 0 0 0 22 0Z"
        strokeWidth="2.5"
        className={s.surface}
      />
      <circle cx="109" cy="110" r="3.2" className={s.inkFill} />
      <circle cx="131" cy="110" r="3.2" className={s.inkFill} />
      <path d="M115 122q5 4 10 0" strokeWidth="2.5" className={s.line} />
      <path
        d="M70 96q-6 12 0 24M170 100q5 10 0 20"
        strokeWidth="2.5"
        className={s.brandLine}
      />
      <FigureBadge mark={mark} />
    </>
  );
}
