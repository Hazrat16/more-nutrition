"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "up" slides in from below; "pop" scales in. */
  variant?: "up" | "pop";
  as?: "div" | "span" | "li";
};

const HIDDEN = {
  up: { opacity: 0, y: 40 },
  pop: { opacity: 0, scale: 0.6, rotate: -20 },
};

/** Entrance animation on load. Renders static content when the user prefers reduced motion. */
export default function Reveal({ children, className, delay = 0, variant = "up", as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={reduce ? false : HIDDEN[variant]}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
