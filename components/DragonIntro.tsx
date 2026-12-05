'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/language-context';

const seenKey = 'sv-dragon-intro-seen';

export default function DragonIntro() {
  const [open, setOpen] = useState(false);
  const ambient = useRef<HTMLCanvasElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    const replay = () => setOpen(true);
    window.addEventListener('shams:replay-intro', replay);
    return () => window.removeEventListener('shams:replay-intro', replay);
  }, []);

  function blendFrame(video: HTMLVideoElement) {
    if (video.readyState >= 2) ambient.current?.getContext('2d')?.drawImage(video,0,0,48,32);
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (localStorage.getItem(seenKey)) return;
      localStorage.setItem(seenKey, '1');
    } catch {
      return;
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const timer = window.setTimeout(() => setOpen(false), 4500);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!open) return null;
  return (
    <dialog ref={dialog} className="brand-intro" aria-label="Shams Visuals" onCancel={() => setOpen(false)}>
      <canvas className="intro-ambient" ref={ambient} width={48} height={32} aria-hidden="true"/>
      <video onLoadedData={event => blendFrame(event.currentTarget)} onTimeUpdate={event => blendFrame(event.currentTarget)} src="/videos/violet-dragon-web.mp4" autoPlay muted playsInline
        disablePictureInPicture onEnded={() => setOpen(false)} onError={() => setOpen(false)} />
      <button className="cinematic-btn-glass" onClick={() => setOpen(false)}>
        {lang === 'bn' ? 'এড়িয়ে যান' : 'Skip intro'}
      </button>
    </dialog>
  );
}
