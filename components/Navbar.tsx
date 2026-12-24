'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Languages, ArrowUpRight } from 'lucide-react';
import shamsLogoNav from '@/assets/shams-logo-nav.jpg';
import { useLanguage } from '@/lib/language-context';
import { SITE } from '@/lib/site';

const navItems = [
  { key: 'nav.home', path: '/' },
  { key: 'nav.about', path: '/about' },
  { key: 'nav.projects', path: '/projects' },
  { key: 'nav.packages', path: '/packages' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const isActive = (p: string) => (p === '/' ? pathname === '/' : pathname.startsWith(p));

  return (
    <nav className="nav-enter studio-nav" aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Primary'}>
      <div className="studio-bar">
        <Link href="/" className="studio-brand">
          <img src={shamsLogoNav.src} alt="" width={38} height={38} />
          <span>Shams Visuals<small>{lang === 'bn' ? 'নির্মাণাধীন' : 'Under Construction'}</small></span>
        </Link>
        <div className="studio-tabs">
          {navItems.map(({key,path}) => (
            <Link key={key} href={path} aria-current={isActive(path) ? 'page' : undefined}>{t(key)}</Link>
          ))}
        </div>
        <div className="studio-actions">
          <button onClick={toggleLang} aria-label={lang === 'en' ? 'Switch to Bangla' : 'Switch to English'}>
            <Languages size={17} aria-hidden="true" /> {lang === 'en' ? 'BN' : 'EN'}
          </button>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">{t('nav.connect')} <ArrowUpRight size={15} aria-hidden="true"/></a>
        </div>
      </div>
    </nav>
  );
}
