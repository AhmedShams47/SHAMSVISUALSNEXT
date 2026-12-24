'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Lenis smooth scroll — desktop (fine pointer) only. Touch devices keep fully
 * native scroll (no fighting platform momentum); reduced-motion disables it.
 */
const SmoothScrollProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const preference = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
    let lenis: Lenis | undefined;
    let frame = 0;
    function tick(time: number) {
      lenis?.raf(time);
      frame = requestAnimationFrame(tick);
    }
    function stop() {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = undefined;
    }
    function sync() {
      stop();
      if (!preference.matches || document.hidden) return;
      lenis = new Lenis({ lerp: 0.125, smoothWheel: true });
      frame = requestAnimationFrame(tick);
    }
    sync();
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      stop();
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return <>{children}</>;
};

export default SmoothScrollProvider;
