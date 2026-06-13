"use client";

import { useEffect } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
  onDone?: () => void;
}

export default function TypewriterText({
  text,
  speed = 32,
  className,
  onDone,
}: TypewriterTextProps) {
  const { displayed, done } = useTypewriter(text, { speed });

  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);

  return (
    <p className={className}>
      {displayed}
      {!done && <span className="caret" aria-hidden="true" />}
    </p>
  );
}
