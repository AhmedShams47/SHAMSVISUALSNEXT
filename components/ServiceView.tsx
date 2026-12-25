'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import type { Service } from '@/lib/services';
import type { Project } from '@/lib/projects-data';

export default function ServiceView({service:s,example}:{service:Service;example:Project}){
  const {lang}=useLanguage();
  const bn=lang==='bn';
  const i=bn?1:0;
  return <article className="service-guide">
    <Link className="guide-link" href="/#services"><ArrowLeft size={16}/>{bn?'সব সার্ভিস':'All services'}</Link>
    <div className="guide-grid">
      <header>
        <p className="studio-label">Ahmed Shams <span>/</span> {bn?'ঢাকা, বাংলাদেশ':'Dhaka, Bangladesh'}</p>
        <h1 className="font-display">{s.title[i]}</h1>
        <p>{s.overview[i]}</p>
        <div className="flex gap-3 flex-wrap mt-7">
          <Link className="cinematic-btn-primary" href={'/packages?service='+s.key+'#brief'}>{bn?'কাজের বিবরণ দিন':'Build a brief'} <ArrowUpRight size={16}/></Link>
          <Link className="cinematic-btn-glass" href="/packages#pricing">{bn?'ওয়েবসাইটের দাম':'Website prices'}</Link>
        </div>
      </header>
      <Link href={'/projects/'+example.id} className="block">
        <div className="work-window"><Image alt={example.title} src={example.image} fill priority sizes="(min-width:900px) 42vw,90vw" className="object-cover"/></div>
        <span className="guide-link">{bn?'ওয়েব ডিজাইনের উদাহরণ':'Website concept'} · {example.title} <ArrowUpRight size={16}/></span>
      </Link>
    </div>
    <div className="guide-answers">
      <section><h2 className="font-display">{s.question[i]}</h2><p>{s.answer[i]}</p></section>
      <section><h2 className="font-display">{bn?'শুরু করতে কী লাগবে?':'What should I send for a quote?'}</h2><p>{s.start[i]}</p></section>
    </div>
  </article>;
}
