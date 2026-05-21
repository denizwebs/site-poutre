import { useEffect, useMemo, useState } from "react";

interface TypewriterTextProps {
  prefix?: string;
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseMs?: number;
  className?: string;
}

export function TypewriterText({
  prefix = "",
  words,
  typeSpeed = 75,
  deleteSpeed = 45,
  pauseMs = 1300,
  className = "",
}: TypewriterTextProps) {
  const safeWords = useMemo(() => (words.length ? words : ["structures"]), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [mode, setMode] = useState<"typing" | "pausing" | "deleting">("typing");
  const currentWord = safeWords[wordIndex % safeWords.length];

  useEffect(() => {
    let timeout = 0;
    if (mode === "typing") {
      if (visibleChars < currentWord.length) {
        timeout = window.setTimeout(() => setVisibleChars((count) => count + 1), typeSpeed);
      } else {
        timeout = window.setTimeout(() => setMode("pausing"), pauseMs);
      }
    }
    if (mode === "pausing") {
      timeout = window.setTimeout(() => setMode("deleting"), pauseMs * 0.45);
    }
    if (mode === "deleting") {
      if (visibleChars > 0) {
        timeout = window.setTimeout(() => setVisibleChars((count) => count - 1), deleteSpeed);
      } else {
        setWordIndex((index) => (index + 1) % safeWords.length);
        setMode("typing");
      }
    }
    return () => window.clearTimeout(timeout);
  }, [currentWord.length, deleteSpeed, mode, pauseMs, safeWords.length, typeSpeed, visibleChars]);

  return (
    <span className={`typewriter-caret inline-block min-w-[10ch] text-left ${className}`}>
      {prefix}
      <span className="text-cyanx">{currentWord.slice(0, visibleChars)}</span>
    </span>
  );
}
