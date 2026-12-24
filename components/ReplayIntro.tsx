'use client';

import { useLanguage } from '@/lib/language-context';

export default function ReplayIntro() {
  const {lang} = useLanguage();
  return <button type="button" className="replay-link" onClick={() => window.dispatchEvent(new Event('shams:replay-intro'))}>
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" fill="none"/><path d="M6.5 4.8 11.2 8l-4.7 3.2z" fill="currentColor"/></svg>
    {lang === 'bn' ? 'ড্রাগন ইন্ট্রো দেখুন' : 'Watch dragon intro'}
  </button>;
}
