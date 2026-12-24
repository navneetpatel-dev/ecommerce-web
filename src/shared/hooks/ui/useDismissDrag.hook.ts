"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import {
  useDragControls,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react";

/** Pixels dragged, or pixels per second flicked, that count as "close it". */
const DISMISS_DISTANCE = 96;
const DISMISS_VELOCITY = 500;
/** How far a full fade of the backdrop takes. */
const BACKDROP_FADE_DISTANCE = 480;
const INTERACTIVE = "a, button, input, select, textarea, label";

interface UseDismissDragParams {
  /** The edge the panel lives on; it leaves the way it came in. */
  edge: "bottom" | "left" | "right";
  onClose: () => void;
}

/**
 * Drag-to-dismiss for sheets and drawers. While the finger is down the panel follows it 1:1 and
 * the backdrop fades with it; on release it closes on distance or a flick, else springs back.
 *
 * A bottom sheet drags from its handle and header (`handleProps`), so its content still scrolls.
 * A side drawer drags from anywhere by touch: the axis lock leaves vertical scrolling and taps
 * alone, and a mouse never starts a drag.
 */
export function useDismissDrag({ edge, onClose }: UseDismissDragParams) {
  const controls = useDragControls();
  const offset = useMotionValue<number | string>(0);
  const backdropOpacity = useTransform(offset, (value) =>
    typeof value === "number"
      ? 1 - Math.min(Math.abs(value) / BACKDROP_FADE_DISTANCE, 1)
      : 1,
  );

  const vertical = edge === "bottom";
  const sign = edge === "left" ? -1 : 1;

  const handleDragEnd = (_event: unknown, info: PanInfo) => {
    const moved = sign * (vertical ? info.offset.y : info.offset.x);
    const speed = sign * (vertical ? info.velocity.y : info.velocity.x);
    if (moved > DISMISS_DISTANCE || (moved > 0 && speed > DISMISS_VELOCITY)) {
      onClose();
    }
  };

  const startFromHandle = (event: ReactPointerEvent) => {
    const target = event.target;
    if (target instanceof Element && target.closest(INTERACTIVE)) return;
    controls.start(event);
  };

  const startFromPanel = (event: ReactPointerEvent) => {
    if (event.pointerType === "touch") controls.start(event);
  };

  return {
    offset,
    backdropOpacity,
    handleProps: { onPointerDown: startFromHandle },
    panelProps: {
      onPointerDown: vertical ? undefined : startFromPanel,
      drag: vertical ? ("y" as const) : ("x" as const),
      dragControls: controls,
      dragListener: false,
      dragDirectionLock: true,
      dragMomentum: false,
      dragConstraints: { top: 0, right: 0, bottom: 0, left: 0 },
      // Follows the finger towards its own edge, resists being pulled off it.
      dragElastic: {
        top: 0.04,
        bottom: edge === "bottom" ? 1 : 0,
        left: edge === "left" ? 1 : 0.04,
        right: edge === "right" ? 1 : 0.04,
      },
      dragTransition: { bounceStiffness: 500, bounceDamping: 42 },
      onDragEnd: handleDragEnd,
    },
  };
}
