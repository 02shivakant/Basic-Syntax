"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type TypingWordsProps = {
  words: string[];
  typingSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
  className?: string;
};

export function TypingWords({
  words,
  typingSpeed = 80,
  deleteSpeed = 45,
  pause = 1600,
  className,
}: TypingWordsProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || words.length === 0) return;
    const word = words[index % words.length];
    let delay = deleting ? deleteSpeed : typingSpeed;
    let step = () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));

    if (!deleting && text === word) {
      delay = pause;
      step = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = 250;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      };
    }

    const t = setTimeout(step, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce, typingSpeed, deleteSpeed, pause]);

  return (
    <span className={className}>
      <span aria-hidden>{reduce ? words[0] : text}</span>
      <span className="sr-only">{words.join(", ")}</span>
      {!reduce && (
        <motion.span
          aria-hidden
          className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] rounded-full bg-brand-cyan"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        />
      )}
    </span>
  );
}