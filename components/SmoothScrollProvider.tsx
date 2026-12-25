'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

/**
 * Lenis smooth scroll — desktop (fine pointer) only. Touch devices keep fully
 * native scroll (no fighting platform momentum); reduced-motion disables it.
 */
const SmoothScrollProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const engine = useRef<Lenis | null>(null);
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    const mode = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = mode; };
  }, []);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    // Cancel the old wheel animation as well as the browser scroll position.
    // Preserve named links such as /packages#brief and /projects#all-projects.
    const align = () => {
      const anchor = document.getElementById(location.hash.slice(1));
      const margin = anchor ? parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0 : 0;
      const top = anchor ? Math.max(0,anchor.getBoundingClientRect().top + window.scrollY - margin) : 0;
      window.scrollTo({ top, left:0, behavior:'instant' });
      engine.current?.resize();
      engine.current?.scrollTo(top,{ immediate:true, force:true });
    };
    align();
    const frame = requestAnimationFrame(align);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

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
      engine.current = null;
    }
    function sync() {
      stop();
      if (!preference.matches || document.hidden) return;
      lenis = new Lenis({ lerp: 0.125, smoothWheel: true });
      engine.current = lenis;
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
