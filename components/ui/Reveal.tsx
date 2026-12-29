"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before animating in. */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  /** Horizontal travel distance in px. */
  x?: number;
  /** Scale to animate from. */
  scale?: number;
  once?: boolean;
  amount?: number;
};

/**
 * Scroll-triggered entrance animation. Falls back to a plain wrapper when the
 * visitor prefers reduced motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  x = 0,
  scale = 1,
  once = true,
  amount = 0.18,
}: RevealProps) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
