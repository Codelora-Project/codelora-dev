'use client';

import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

interface TypewriterBadgeProps {
  text?: string;
  speed?: number;
}

export default function TypewriterBadge({
  text = "npx codelora-dev@latest --help-skripsi",
  speed = 70,
}: TypewriterBadgeProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return (
    <div className="inline-flex items-center gap-2 bg-zinc-900 text-amber-400 text-xs font-mono px-3.5 py-1.5 rounded-full border border-zinc-800 shadow-md">
      <Terminal className="w-3.5 h-3.5 text-amber-400 animate-code-pulse shrink-0" />
      <span>{displayedText}</span>
      <span className="w-1.5 h-3.5 bg-amber-400 animate-pulse inline-block shrink-0" />
    </div>
  );
}
