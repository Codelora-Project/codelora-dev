'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [useNativeCursor, setUseNativeCursor] = useState(false);
  const hoveredRef = useRef(false);
  const nativeCursorRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    // Only enable custom cursor graphic on desktop (devices with mouse pointer)
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(forced-colors: active)').matches
    ) {
      return;
    }

    // Visibilitas mengikuti capability pointer dari browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsVisible(true);

    // Inject cursor: none globally on html & body
    document.documentElement.classList.add('custom-cursor-active');

    const updateCursorTarget = (target: HTMLElement | null) => {
      if (!target) return;

      const isNativeCursorZone = Boolean(
        target.closest(
          'input, textarea, select, [contenteditable="true"], [role="textbox"], [data-native-cursor]',
        ),
      );

      if (nativeCursorRef.current !== isNativeCursorZone) {
        nativeCursorRef.current = isNativeCursorZone;
        setUseNativeCursor(isNativeCursorZone);
      }

      const isInteractive = Boolean(
        target.closest('a, button, input, select, textarea, [role="button"], .group, [data-cursor="hover"]'),
      );

      if (hoveredRef.current !== isInteractive) {
        hoveredRef.current = isInteractive;
        setIsHovered(isInteractive);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      updateCursorTarget(e.target as HTMLElement | null);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [mouseX, mouseY]);

  if (!isVisible || useNativeCursor) return null;

  return (
    <div
      data-custom-cursor
      className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden select-none"
    >
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isClicking ? 0.85 : isHovered ? 1.15 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed top-0 left-0"
      >
        <div className="relative">
          {/* Main Arrow SVG matching user reference image */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            {/* Bold Arrow Path */}
            <path
              d="M3 2 L22 14 L13 15.5 L8 24 L3 2 Z"
              fill={isHovered ? '#F59E0B' : '#FFFFFF'}
              stroke="#09090B"
              strokeWidth="2.5"
              strokeLinejoin="bevel"
            />

            {/* Inner Accent Line */}
            <path d="M5 5 L17 12.5 L12 13.5 L8 20 Z" fill={isHovered ? '#FBBF24' : '#F4F4F5'} opacity="0.9" />
          </svg>

          {/* Interactive Code Badge Tag appearing next to cursor when hovering links/buttons */}
          {isHovered && (
            <motion.div
              initial={{ scale: 0, opacity: 0, x: -5 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              className="absolute left-6 top-3 bg-zinc-950 text-amber-400 border border-amber-400/50 text-[9px] font-mono font-bold px-2 py-0.5 rounded-md shadow-xl flex items-center gap-1 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping inline-block" />
              <span>&lt;/&gt; CLICK</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
