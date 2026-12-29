"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

type TypewriterProps = {
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  holdTime?: number;
};

/**
 * Rotating typewriter subtitle. Types each phrase, holds, deletes, and moves
 * on; falls back to the first phrase when reduced motion is requested.
 */
export default function Typewriter({
  phrases,
  className,
  typingSpeed = 58,
  deletingSpeed = 28,
  holdTime = 1700,
}: TypewriterProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const current = phrases[index % phrases.length];
    if (!current) return;

    let delay = deleting ? deletingSpeed : typingSpeed;
    if (!deleting && text === current) delay = holdTime;
    else if (deleting && text === "") delay = 340;

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((value) => (value + 1) % phrases.length);
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, phrases, reduceMotion, typingSpeed, deletingSpeed, holdTime]);

  if (reduceMotion) {
    return <span className={className}>{phrases[0]}</span>;
  }

  return (
    <span className={className} aria-hidden="true">
      <span>{text}</span>
      <span className="ml-[3px] inline-block h-[1.05em] w-[2px] translate-y-[0.18em] animate-blink rounded-full bg-sky" />
    </span>
  );
}
