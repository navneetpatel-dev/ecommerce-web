/** Edge-attached panels: the iOS sheet curve, steep at first and settling softly. */
export const DRAWER_TRANSITION = {
  duration: 0.36,
  ease: [0.32, 0.72, 0, 1],
} as const;

/** The dimmed page behind a panel. */
export const BACKDROP_TRANSITION = { duration: 0.2, ease: "easeOut" } as const;
