"use client";

import { useEffect, useState } from "react";

interface TypingTextProps {
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function TypingText({
  phrases,
  className,
  typingSpeed = 80,
  deletingSpeed = 45,
  pauseMs = 1200,
}: TypingTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length === 0) {
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];

    const timeoutId = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentPhrase.slice(0, visibleText.length + 1);
          setVisibleText(nextText);

          if (nextText === currentPhrase) {
            setIsDeleting(true);
          }
        } else {
          const nextText = currentPhrase.slice(0, Math.max(visibleText.length - 1, 0));
          setVisibleText(nextText);

          if (nextText.length === 0) {
            setIsDeleting(false);
            setPhraseIndex((previous) => (previous + 1) % phrases.length);
          }
        }
      },
      !isDeleting && visibleText === currentPhrase
        ? pauseMs
        : isDeleting
          ? deletingSpeed
          : typingSpeed
    );

    return () => window.clearTimeout(timeoutId);
  }, [deletingSpeed, isDeleting, pauseMs, phraseIndex, phrases, typingSpeed, visibleText]);

  return (
    <span className={className} aria-live="polite">
      {visibleText}
      <span className="ml-1 inline-block w-[1ch] animate-pulse text-primary">|</span>
    </span>
  );
}
