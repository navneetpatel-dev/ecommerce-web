"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const variants = {
  outside: { opacity: 0, y: 12 },
  inside: { opacity: 1, y: 0 },
};
const viewport = { once: false, amount: 0.15 };

export function AnalyticsChartEntrance({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const canObserve =
    typeof window === "undefined" || "IntersectionObserver" in window;

  return (
    <motion.div
      data-analytics-chart-entrance
      className={className}
      variants={variants}
      initial={canObserve ? "outside" : false}
      animate={canObserve ? undefined : "inside"}
      whileInView={canObserve ? "inside" : undefined}
      viewport={viewport}
      transition={{ duration: 0.32, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
