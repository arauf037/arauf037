"use client";
import { motion } from "framer-motion";

/** Gentle fade + small rise when scrolled into view. MotionConfig (reducedMotion="user") disables the movement for those who ask. */
export default function Reveal({
  children, delay = 0, className = "", y = 18, as = "div",
}: { children: React.ReactNode; delay?: number; className?: string; y?: number; as?: "div" | "li" | "p" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}
