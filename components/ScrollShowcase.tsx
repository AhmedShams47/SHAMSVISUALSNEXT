'use client';
import {useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {projects} from '@/lib/projects-data';
import T from '@/components/T';
import {useLanguage} from '@/lib/language-context';
const featured=projects.slice(0,5);
const names=['রিয়েল এস্টেট','পারফিউম ব্র্যান্ড','জুয়েলারি স্টোর','ঘড়ির ব্র্যান্ড','ফ্যাশন ব্র্যান্ড'];
const tones=['#354f46','#65404c','#665736','#313e65','#534052'];
export default function ScrollShowcase(){
 const [active,setActive]=useState(0);
 const refs=useRef<(HTMLElement|null)[]>([]);
 const {lang}=useLanguage();
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){const i=Number((entry.target as HTMLElement).dataset.index);if(Number.isInteger(i))setActive(i);}}},{rootMargin:'-38% 0px -38% 0px'});
  refs.current.forEach(el=>{if(el)observer.observe(el);});
  return ()=>observer.disconnect();
 },[]);
 return <section className="relative isolate py-24 px-5 md:px-14" aria-labelledby="selected-work">
 <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse at 70% 35%, '+tones[active]+' 0%, transparent 62%)',opacity:.24,transition:'background .8s ease'}}/>
 <div className="relative max-w-6xl mx-auto">
 <p className="text-primary text-xs tracking-widest uppercase"><T k="v3.work.kicker"/></p><h2 id="selected-work" className="font-display text-4xl md:text-6xl mt-4"><T k="v3.work.title"/></h2><p className="text-muted-foreground mt-4 max-w-lg"><T k="v3.work.desc"/></p>
 <div className="lg:grid lg:grid-cols-[1.35fr_1fr] lg:gap-16 mt-12">
 <div className="hidden lg:block lg:sticky lg:top-[22vh] self-start" aria-hidden="true">
 <div className="sv-work-art relative" style={{perspective:'1000px'}}>{featured.map((p,i)=><div key={p.id} className="absolute inset-0" style={{opacity:i===active?1:0,transform:i===active?'scale(1) rotateY(0deg)':'scale(.96) rotateY(-5deg)',transition:'opacity .55s, transform .75s'}}><Image src={p.image} alt="" fill sizes="55vw" className="object-cover"/></div>)}</div>
 <div className="flex gap-2 mt-5">{featured.map((p,i)=><span key={p.id} className="h-1 flex-1 rounded-full" style={{background:i===active?'#c7a4ee':'#ffffff22'}}/>)}</div>
 </div>
 <div>{featured.map((p,i)=><article key={p.id} data-index={i} ref={el=>{refs.current[i]=el;}} className="py-9 lg:min-h-[58vh] flex flex-col justify-center border-t border-white/10">
 <div className="sv-work-art relative lg:hidden mb-7"><Image src={p.image} alt={p.title} fill sizes="100vw" className="object-cover"/></div>
 <p className="text-primary text-xs tracking-widest">{String(i+1).padStart(2,'0')} / {lang==='bn'?names[i]:p.industry}</p>
 <h3 className="font-display text-3xl md:text-4xl mt-4 mb-6">{lang==='bn'?names[i]:p.title}</h3>
 <Link href={'/projects/'+p.id} className="cinematic-btn-glass self-start"><T k="v3.work.case"/><ArrowUpRight className="w-4 h-4 ml-2" aria-hidden="true"/></Link>
 </article>)}</div></div>
 <Link href="/projects" className="cinematic-btn-primary mt-8"><T k="hero.viewProjects"/><ArrowUpRight className="w-4 h-4 ml-2" aria-hidden="true"/></Link>
 </div></section>
}
