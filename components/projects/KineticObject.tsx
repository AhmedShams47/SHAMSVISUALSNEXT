'use client';

import { useEffect, useRef } from 'react';
import { useSceneReducedMotion } from '@/hooks/use-scene-reduced-motion';

export default function KineticObject({id, reverse=false}: {id:string; reverse?:boolean}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useSceneReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage || reduced || matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    let visible = false;
    let dispose: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        dispose?.();
        dispose = undefined;
        return;
      }
      import('./sculptures').then(({mount}) => {
        if (visible && !dispose) dispose = mount(canvas, stage, id, reverse);
      }).catch(() => { /* The image and links work without a WebGL chunk. */ });
    }, {rootMargin:'180px 0px'});
    observer.observe(stage);
    return () => { visible = false; observer.disconnect(); dispose?.(); };
  }, [id, reverse, reduced]);

  return reduced ? null : <canvas ref={ref} aria-hidden="true" data-object={id}
    className={'kinetic-object' + (reverse ? ' reverse' : '')} width="384" height="384" />;
}
