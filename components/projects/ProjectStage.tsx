'use client';
import { useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/projects-data';
import { useLanguage } from '@/lib/language-context';
const bn=['রিয়েল এস্টেট','পারফিউম ব্র্যান্ড','জুয়েলারি স্টোর','ঘড়ির ব্র্যান্ড','ফ্যাশন ব্র্যান্ড','ফার্মাসিউটিক্যাল','ফিটনেস ও জিম','ইলেকট্রনিক্স ও প্রযুক্তি','মেকআপ ও স্কিনকেয়ার','ফুটওয়্যার ব্র্যান্ড','এজেন্সি পোর্টফোলিও','অটোমোটিভ শোরুম','মোটরসাইকেল ব্র্যান্ড'];
export default function ProjectStage(){
 const [index,setIndex]=useState(0);
 const {lang}=useLanguage();
 const reduced=useReducedMotion();
 const touch=useRef<number|null>(null);
 const select=(next:number)=>setIndex((next+projects.length)%projects.length);
 const p=projects[index];
 return <section className="relative isolate px-5 md:px-12 py-20" aria-label={lang==='bn'?'ইন্টারঅ্যাক্টিভ পোর্টফোলিও':'Interactive portfolio'}>
 <div className="sv-live-surface opacity-40" aria-hidden="true"/>
 <div className="relative max-w-6xl mx-auto">
 <h2 className="font-display text-3xl md:text-5xl mb-4">{lang==='bn'?'প্রজেক্ট গ্যালারি':'Explore the work'}</h2>
 <p className="text-muted-foreground mb-8">{lang==='bn'?'স্লাইড করে প্রতিটি প্রজেক্ট দেখুন।':'Explore each project at your own pace.'}</p>
 <div className="flex flex-wrap items-center justify-between gap-3 mb-5"><button type="button" className="cinematic-btn-glass inline-flex items-center gap-2" onClick={()=>select(index-1)}><ChevronLeft className="w-4 h-4" aria-hidden="true"/>{lang==='bn'?'আগের প্রজেক্ট':'Previous project'}</button><span className="text-muted-foreground text-sm tabular-nums">{index+1} / {projects.length}</span><button type="button" className="cinematic-btn-primary inline-flex items-center gap-2" onClick={()=>select(index+1)}>{lang==='bn'?'পরের প্রজেক্ট':'Next project'}<ChevronRight className="w-4 h-4" aria-hidden="true"/></button></div>
 <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#100c18] shadow-2xl" style={{perspective:'1100px'}} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{if(touch.current!==null){const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>50)select(index+(delta<0?1:-1));touch.current=null;}}}>
 <AnimatePresence mode="wait" initial={false}>
 <motion.div key={p.id} initial={reduced?{opacity:1}:{opacity:0,rotateY:6,scale:.98}} animate={{opacity:1,rotateY:0,scale:1}} exit={reduced?{opacity:1}:{opacity:0,rotateY:-6,scale:.98}} transition={{duration:reduced?0:.32}} className="grid lg:grid-cols-[1.55fr_1fr]">
 <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[390px] bg-black"><Image src={p.image} alt={p.title} fill sizes="(max-width:1023px) 100vw, 65vw" className="object-cover"/></div>
 <div className="flex flex-col justify-center p-7 md:p-12 bg-gradient-to-br from-[#30203e] to-[#100c18]" aria-live="polite"><span className="text-primary text-sm font-semibold tabular-nums">{String(index+1).padStart(2,'0')} / {projects.length}</span><h3 className="font-display text-2xl md:text-4xl mt-4 mb-6">{lang==='bn'?bn[index]:p.title}</h3><Link className="cinematic-btn-glass self-start" href={'/projects/'+p.id}>{lang==='bn'?'কেস স্টাডি দেখুন':'View case study'}<ArrowUpRight className="ml-2 w-4 h-4"/></Link></div>
 </motion.div>
 </AnimatePresence>
 </div>
 <div className="flex items-center justify-between gap-4 mt-5"><button type="button" className="sv-social-glass" onClick={()=>select(index-1)} aria-label={lang==='bn'?'আগের প্রজেক্ট':'Previous project'}><ChevronLeft/></button><div className="flex gap-1.5 flex-wrap justify-center">{projects.map((item,i)=><button type="button" key={item.id} onClick={()=>select(i)} aria-label={item.title} aria-pressed={index===i} className="min-h-11 min-w-8 grid place-items-center"><span className={'h-1.5 rounded-full transition-all '+(index===i?'w-6 bg-primary':'w-3 bg-white/30')}/></button>)}</div><button type="button" className="sv-social-glass" onClick={()=>select(index+1)} aria-label={lang==='bn'?'পরের প্রজেক্ট':'Next project'}><ChevronRight/></button></div>
 </div></section>
}
