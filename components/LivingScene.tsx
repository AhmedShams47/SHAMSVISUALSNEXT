'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './LivingScene.module.css';
import LazyVideo from '@/components/LazyVideo';

type Scene = 'dragon' | 'portrait' | 'gallery' | 'studio' | 'contact' | 'case';
const scenes = {
  dragon: ['/videos/about-portrait.mp4','/images/dragon-face.jpg'],
  portrait: ['/videos/particle-transition.mp4','/images/poster-1080.jpg'],
  gallery: ['/videos/hero-scroll.mp4','/images/poster-hero.jpg'],
  studio: ['/videos/cyberpunk.mp4','/images/poster-cyberpunk.jpg'],
  contact: ['/videos/particle-transition.mp4','/images/poster-1080.jpg'],
  case: ['/videos/ambient-process.mp4','/images/poster-1080.jpg'],
} as const;

export default function LivingScene({ scene, poster, image }: { scene: Scene; poster?: string; image?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled,setEnabled] = useState(false);
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(!media.matches);
    update(); media.addEventListener('change',update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold:0.01});
    observer.observe(el);
    const parent = el.parentElement;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (media.matches || e.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      const x = Math.max(-1,Math.min(1,(e.clientX-box.left)/box.width*2-1));
      const y = Math.max(-1,Math.min(1,(e.clientY-box.top)/box.height*2-1));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--sx',String(x));
        el.style.setProperty('--sy',String(y));
      });
    };
    const reset = () => {el.style.setProperty('--sx','0');el.style.setProperty('--sy','0');};
    parent?.addEventListener('pointermove',move);
    parent?.addEventListener('pointerleave',reset);
    return () => {observer.disconnect();media.removeEventListener('change',update);parent?.removeEventListener('pointermove',move);parent?.removeEventListener('pointerleave',reset);cancelAnimationFrame(frame);};
  },[]);
  const [video, fallback] = scenes[scene];
  return (
    <div ref={root} aria-hidden="true" className={`${styles.scene} ${styles[scene]}`} data-active={enabled && visible ? 'true' : 'false'}>
      <div className={styles.media}>
        {image && <img src={image} alt="" className={styles.art} />}
        {!image && <img src={poster || (scene === 'dragon' ? '/images/poster-1080.jpg' : fallback)} alt="" className={styles.art} fetchPriority={scene === 'dragon' ? 'high' : 'auto'} />}
        {scene === 'dragon' && enabled && !image && <LazyVideo mp4Src={video} poster={poster || '/images/poster-1080.jpg'} loop={false} rootMargin="0px" pauseWhenHidden playbackRate={0.85} className="absolute inset-0 w-full h-full" />}
      </div>
      <div className={styles.space}><div className={styles.orbit}/><div className={styles.orbit}/><div className={styles.orbit}/><div className={styles.glint}/></div>
      <div className={styles.shade}/>
      <div className={styles.grid}/>
    </div>
  );
}