'use client';

import { useSceneReducedMotion } from '@/hooks/use-scene-reduced-motion';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import StonePassage from '@/components/StonePassage';
import { projects, type Project } from '@/lib/projects-data';
import { useLanguage } from '@/lib/language-context';

const tones = ['#295549','#703e57','#735b2f','#354967','#673b58','#295961','#585136','#314977','#74435b','#63513f','#51406f','#733e37','#38584b'];
const names = ['রিয়েল এস্টেট','পারফিউম ব্র্যান্ড','জুয়েলারি স্টোর','ঘড়ির ব্র্যান্ড','ফ্যাশন ব্র্যান্ড','ফার্মাসিউটিক্যাল','ফিটনেস ও জিম','ইলেকট্রনিক্স','মেকআপ ও স্কিনকেয়ার','ফুটওয়্যার','এজেন্সি পোর্টফোলিও','আবুল মোটরস ওয়ার্কস','মোটরসাইকেল ব্র্যান্ড'];
const briefs = [
 'সম্পত্তির ছবি আর ফ্লোর প্ল্যান দেখে ক্রেতা যেন সহজে যোগাযোগ করতে পারেন।',
 'সুগন্ধির নিজস্ব আবহ বজায় রেখে কালেকশন ঘুরে দেখা ও অর্ডার করার অভিজ্ঞতা।',
 'গয়নার কারুকাজ কাছ থেকে দেখানো এবং পছন্দের কালেকশন নিয়ে যোগাযোগের পথ।',
 'ঘড়ির নকশা ও সূক্ষ্ম বিবরণকে সামনে রেখে কালেকশন ব্রাউজ করার অভিজ্ঞতা।',
 'ফ্যাশন কালেকশনের ছবি থেকে পছন্দের পোশাক খুঁজে পাওয়ার পথ।',
 'স্বাস্থ্যসেবার তথ্যকে পরিষ্কারভাবে সাজিয়ে পণ্যের পরিচয় তুলে ধরা।',
 'প্রশিক্ষণ ও ফিটনেস সেবা দেখে নিজের জন্য উপযুক্ত প্রোগ্রাম খুঁজে নেওয়া।',
 'ইলেকট্রনিক পণ্যের ছবি ও বৈশিষ্ট্য দেখে বিকল্পগুলো বোঝা।',
 'সৌন্দর্যচর্চার পণ্য আবিষ্কার এবং কালেকশন ধরে ব্রাউজ করার অভিজ্ঞতা।',
 'জুতার নকশা ও কালেকশনকে কেন্দ্র করে পণ্য দেখার অভিজ্ঞতা।',
 'একটি ক্রিয়েটিভ এজেন্সির কাজ ও সেবা দেখে নতুন প্রজেক্ট নিয়ে যোগাযোগ।',
 'মগবাজারে গাড়ি মেরামতের সেবা, ওয়ার্কশপের ঠিকানা ও যোগাযোগের উপায় একসঙ্গে দেখার ব্যবস্থা।',
 'মোটরসাইকেলের নকশা এবং মডেলগুলো ঘুরে দেখার অভিজ্ঞতা।'
];

function Chapter({project, index}: {project: Project; index: number}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSceneReducedMotion();
  const {lang} = useLanguage();
  const bn = lang === 'bn';
  const {scrollYProgress} = useScroll({target:ref, offset:['start end','start start']});
  const {scrollYProgress:exit}=useScroll({target:ref,offset:['start start','end start']});
  const zoom = useTransform(scrollYProgress,[0,1],[.84,1.04]);
  const recoil = useTransform(scrollYProgress,[.15,.85],['0%','-110%']);
  const lift = useTransform(scrollYProgress,[.15,.85],['0%','-80%']);
  const twist = useTransform(scrollYProgress,[.15,.85],[0,19]);
  const split = useTransform(scrollYProgress,[0.15,.85],['0%','110%']);
  const fade = useTransform(scrollYProgress,[.2,.85],[.68,0]);
  return <article ref={ref} id={'chapter-'+project.id} className="work-chapter" style={{backgroundImage:'radial-gradient(ellipse at 50% 45%, '+tones[index]+', transparent 73%)'}}>
    <div className="work-panel">
      <div className="work-art-stage" data-flight="project">
      <Link href={'/projects/'+project.id} className="work-window" aria-label={(bn?'কেস স্টাডি দেখুন · ':'Open case study · ')+project.title}>
        <motion.div className="absolute inset-0" style={{scale:reduced?1:zoom}}>
          <Image src={project.image} alt={project.title} fill sizes="(min-width: 900px) 55vw, 95vw" className="object-cover" />
        </motion.div>
        {!reduced && <div className="shards" aria-hidden="true">
          <motion.i style={{x:split,rotate:twist,opacity:fade}}/>
          <motion.i style={{x:recoil,opacity:fade}}/>
          <motion.i style={{y:lift,rotate:twist,opacity:fade}}/>
        </div>}
      </Link>
        <StonePassage progress={scrollYProgress} exit={exit} dragon={index===0 || index===6 || index===12}/>
      </div>
      <div className="work-copy">
        <p className="text-xs tracking-widest uppercase">{String(index+1).padStart(2,'0')} / {projects.length} · {bn?names[index]:project.industry}</p>
        <h3 className="font-display text-3xl md:text-5xl">{bn?names[index]:project.title}</h3>
        <p>{bn?briefs[index]:project.caseStudy.problem}</p>
        <p>{bn?null:project.caseStudy.solution.split('. ')[0]+'.'}</p>
        <ul className="work-features">{project.caseStudy.features.slice(0,3).map(f=><li key={f}>{f}</li>)}</ul>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href={'/projects/'+project.id} className="cinematic-btn-primary">{bn?'কেস স্টাডি দেখুন':'Explore case study'} ↗</Link>
          <a href={project.demoUrl} target="_blank" rel="noreferrer" className="cinematic-btn-glass">{bn?'ওয়েবসাইট দেখুন':'Visit website'} ↗</a>
        </div>
        <nav aria-label={bn?'প্রজেক্ট পরিবর্তন':'Browse chapters'} className="flex flex-wrap justify-center items-center gap-5">
          {index>0 && <a href={'#chapter-'+projects[index-1].id}>← {bn?'আগের কাজ':'Previous'}</a>}
          {index<projects.length-1 && <a href={'#chapter-'+projects[index+1].id}>{bn?'পরের কাজ':'Next project'} →</a>}
        </nav>
      </div>
    </div>
  </article>;
}

export default function ProjectStage(){
  const {lang}=useLanguage();
  return <section id="project-tour" className="work-tour" aria-labelledby="tour-title">
    <header className="text-center px-6 pt-14">
      <h2 id="tour-title" className="font-display text-4xl md:text-6xl">{lang==='bn'?'গতিশীল ডিজাইন':'Design in motion'}</h2>
      <a className="inline-block p-3 underline" href="#all-projects">{lang==='bn'?'সব প্রজেক্ট দেখুন':'Browse the project index'}</a>
    </header>
    {projects.map((project,index)=><Chapter key={project.id} project={project} index={index}/>)}
    <div className="tour-signature">
      <span className="relative" data-flight="portrait"><img src="/images/portrait-home.webp" alt="Ahmed Shams" loading="lazy" width={192} height={192}/></span>
      <Link href="/about" className="cinematic-btn-glass">{lang==='bn'?'আহমেদ শামসের পরিচয়':'Meet Ahmed Shams'} →</Link>
    </div>
  </section>;
}
