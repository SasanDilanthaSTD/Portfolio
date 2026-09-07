"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

const pageTransitions = [
  { opacity: 0, x: 18, filter: "blur(7px)" },
  { opacity: 0, x: -18, filter: "blur(7px)" },
  { opacity: 0, y: 18, filter: "blur(6px)" },
];

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const routeSeed = [...pathname].reduce((total, character) => total + character.charCodeAt(0), 0);
  const initial = pageTransitions[routeSeed % pageTransitions.length];

  return (
    <motion.div
      className="page-transition"
      initial={reduceMotion ? false : initial}
      animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
