'use client';

import { useEffect, useRef } from 'react';

export default function PortraitOrbit() {
  const anchor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = anchor.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import('./serpent').then(({ mountDragon }) => {
      if (!cancelled) dispose = mountDragon(node);
    }).catch(() => { /* The portrait remains usable without WebGL. */ });
    return () => { cancelled = true; dispose?.(); };
  }, []);
  return <div className="portrait-orbit" ref={anchor}>
    <span className="portrait-glass">
      <img src="/images/portrait-orbit.webp" alt="Ahmed Shams" width={540} height={540}/>
    </span>
  </div>;
}
