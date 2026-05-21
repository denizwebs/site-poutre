import { useEffect, useState } from "react";

interface TypewriterRevealProps {
  text: string;
  speed?: number;
  delayMs?: number;
  className?: string;
}

export function TypewriterReveal({ text, speed = 34, delayMs = 0, className = "" }: TypewriterRevealProps) {
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    setVisibleChars(0);
    const start = window.setTimeout(() => {
      let index = 0;
      const interval = window.setInterval(() => {
        index += 1;
        setVisibleChars(index);
        if (index >= text.length) window.clearInterval(interval);
      }, speed);
    }, delayMs);

    return () => window.clearTimeout(start);
  }, [delayMs, speed, text]);

  return (
    <span className={`typewriter-once inline-block ${className}`}>
      {text.slice(0, visibleChars)}
      <span className={visibleChars >= text.length ? "opacity-0" : ""}>|</span>
    </span>
  );
}
