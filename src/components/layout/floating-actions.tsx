"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/data/site";

export function FloatingActions() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  function toTop() {
    if (reduce) {
      window.scrollTo(0, 0);
      return;
    }
    animate(window.scrollY, 0, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => window.scrollTo(0, v),
    });
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {show && (
          <motion.button
            key="to-top"
            type="button"
            aria-label="Back to top"
            onClick={toTop}
            initial={{ opacity: 0, scale: 0.6, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 12 }}
            className="glass relative grid size-12 place-items-center rounded-full text-foreground transition-colors hover:text-brand-cyan"
          >
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <motion.circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative grid size-14 place-items-center rounded-full text-[#06080c] shadow-[0_10px_30px_-6px_rgba(134,247,195,0.6)] transition-transform hover:scale-110"
        style={{ background: "var(--gradient)" }}
      >
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full"
            style={{ background: "var(--gradient)" }}
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <MessageCircle className="relative size-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground opacity-0 transition-opacity group-hover:opacity-100 sm:block">
          Chat with us
        </span>
      </a>
    </div>
  );
}
