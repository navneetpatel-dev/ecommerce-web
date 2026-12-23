import { errorIllustrationStyles as s } from "../../styles/system/errorIllustration.styles";

/** Shared halo: brand disc, dotted orbit, sparkles and a floor shadow that breathes with the float. */
export function IllustrationBackdrop() {
  return (
    <>
      <circle cx="120" cy="94" r="80" className={s.disc} />
      <circle
        cx="120"
        cy="94"
        r="92"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        className={s.orbit}
      />
      <ellipse cx="120" cy="180" rx="56" ry="6" className={s.floorShadow} />
      <path
        d="M38 105Q38 112 45 112Q38 112 38 119Q38 112 31 112Q38 112 38 105Z"
        className={s.sparkle}
      />
      <path
        d="M206 34Q206 40 212 40Q206 40 206 46Q206 40 200 40Q206 40 206 34Z"
        className={s.sparkle}
      />
      <circle cx="210" cy="122" r="3" className={s.dot} />
      <circle cx="54" cy="152" r="2.5" className={s.dotMuted} />
    </>
  );
}
