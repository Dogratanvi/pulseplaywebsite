"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
}

/**
 * Types out text character-by-character on mount with a subtle cursor,
 * while keeping the full string accessible to screen readers and crawlers.
 */
export function TypewriterText({
  text,
  speedMs = 45,
  startDelayMs = 200,
  className = "",
}: TypewriterTextProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setCount(text.length);
      setDone(true);
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      let i = 0;
      intervalId = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs]);

  return (
    <span className={`relative inline-flex items-center whitespace-nowrap ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Invisible placeholder preserves exact pill width during typing */}
      <span aria-hidden="true" className="invisible select-none whitespace-nowrap">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 flex items-center whitespace-nowrap">
        <span>{text.slice(0, count)}</span>
        <span
          className={`ml-[1px] inline-block h-[13px] w-[1.5px] shrink-0 bg-[#1e1e1e] transition-opacity duration-300 ${
            done ? "opacity-0" : "animate-pulse opacity-80"
          }`}
        />
      </span>
    </span>
  );
}

