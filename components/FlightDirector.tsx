'use client';

import { useEffect } from 'react';

// One context per page. Visibility selects the stage, never the pose or direction.
export default function FlightDirector() {
  useEffect(() => {
    const anchors = Array.from(document.querySelectorAll<HTMLElement>('main [data-flight]'));
    if (!anchors.length) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const visible = new Map<HTMLElement, number>();
    let flight: ReturnType<typeof import('./serpent').mountDragon>;
    let disposed = false, loading = false;
    async function select() {
      if (motion.matches || !visible.size) { flight?.focus(null); return; }
      if (!flight && !loading) {
        loading = true;
        try {
          const {mountDragon} = await import('./serpent');
          if (disposed) return;
          flight = mountDragon();
        } catch { return; }
      }
      const best = [...visible].sort((a,b)=>b[1]-a[1])[0]?.[0];
      flight?.focus(!motion.matches && best ? best : null);
    }
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        const node = entry.target as HTMLElement;
        if (entry.intersectionRatio > .12) visible.set(node,entry.intersectionRatio);
        else visible.delete(node);
      }
      select();
    },{threshold:[0,.12,.25,.5,.75,.95,1]});
    anchors.forEach(a=>observer.observe(a));
    motion.addEventListener('change',select);
    return ()=>{
      disposed=true;
      observer.disconnect();
      motion.removeEventListener('change',select);
      flight?.dispose();
    };
  },[]);
  return null;
}
