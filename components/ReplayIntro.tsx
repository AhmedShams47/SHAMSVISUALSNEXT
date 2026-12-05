'use client';

import { useLanguage } from '@/lib/language-context';

export default function ReplayIntro() {
  const {lang} = useLanguage();
  return <button type="button" className="cinematic-btn-glass" onClick={() => window.dispatchEvent(new Event('shams:replay-intro'))}>
    {lang === 'bn' ? 'ড্রাগন ইন্ট্রো দেখুন' : 'Watch dragon intro'}
  </button>;
}
