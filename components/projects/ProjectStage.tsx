'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import KineticObject from './KineticObject';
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

const summaries = [
  'A property gallery pairs each home with its floor plan so visitors can check the layout before making an enquiry.',
  'Fragrance notes and close-up photography guide shoppers from the collection to a single bottle.',
  'Large product portraits put the metalwork and stone settings in focus, with an enquiry link beside each piece.',
  'A dark dial against a quiet backdrop draws attention to the hands, markers and finish of each watch.',
  'An editorial lookbook leads from full outfits to the individual pieces in the collection.',
  'A clear product directory helps people find medicine information and contact the right team.',
  'Visitors can compare membership options, choose a training programme and book a session.',
  'Product photos lead into side-by-side specs so buyers can compare devices before getting in touch.',
  'Close-ups show how each formula looks and feels, with ingredients alongside the product.',
  'A bold collection grid lets shoppers move from the latest drop to a closer look at each shoe.',
  'A project-led portfolio introduces the team through its work and gives prospective clients a place to start a brief.',
  'Drivers in Moghbazar can check repair services, locate the workshop and call from the same page.',
  'Riders can explore each bike, compare technical details and request a test ride.'
];

function Chapter({project, index}: {project: Project; index: number}) {
  const {lang} = useLanguage();
  const bn = lang === 'bn';
  const words = project.title.replace(/ Visuals$/, '').split(' ');
  const last = words.pop();
  const url = '/projects/' + project.id;
  return <article id={'chapter-'+project.id} className="work-chapter"
    style={{backgroundImage:'radial-gradient(ellipse at '+(index%2?'74%':'26%')+' 48%, '+tones[index]+'58, transparent 60%)'}}>
    <div className="work-panel">
      <div className="work-art-stage">
        <Link href={url} className="work-window" aria-label={(bn?'কেস স্টাডি দেখুন · ':'Open case study · ')+project.title}>
          <Image src={project.image} alt={project.title} fill quality={86} sizes="(min-width: 960px) 52vw, 92vw" className="object-cover" />
        </Link>
        <KineticObject id={project.id} reverse={index%2===1}/>
      </div>
      <div className="work-copy">
        <p className="work-number"><span>{String(index+1).padStart(2,'0')}</span> / {projects.length} &nbsp; {bn?'স্বতন্ত্র প্রজেক্ট':'Independent concept'}</p>
        <h3 className="font-display">{bn ? names[index] : <>{words.join(' ')} <em>{last}</em></>}</h3>
        <p className="work-summary">{bn ? briefs[index] : summaries[index]}</p>
        <div className="work-actions">
          <Link href={url} className="cinematic-btn-primary">{bn?'কেস স্টাডি':'Case study'} <ArrowUpRight size={16} aria-hidden="true"/></Link>
          <a href={project.demoUrl} target="_blank" rel="noreferrer" className="cinematic-btn-glass">{bn?'ওয়েবসাইট দেখুন':'Visit website'} <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <nav aria-label={bn?'প্রজেক্ট পরিবর্তন':'Browse chapters'}>
          {index>0 && <a href={'#chapter-'+projects[index-1].id}>← {bn?'আগের কাজ':'Previous'}</a>}
          {index<projects.length-1 && <a href={'#chapter-'+projects[index+1].id}>{bn?'পরের কাজ':'Next project'} →</a>}
          <a href="#all-projects">{bn?'সব কাজ':'Index'} ↓</a>
        </nav>
      </div>
    </div>
  </article>;
}

export default function ProjectStage(){
  const {lang}=useLanguage();
  return <section id="project-tour" className="work-tour" aria-labelledby="tour-title">
    <header className="text-center px-6 py-14">
      <h2 id="tour-title" className="font-display text-4xl md:text-6xl">{lang==='bn'?'গতিশীল ডিজাইন':<>Design in <em>motion</em></>}</h2>
      <a className="inline-block p-3 underline" href="#all-projects">{lang==='bn'?'সব প্রজেক্ট দেখুন':'Browse the project index'}</a>
    </header>
    {projects.map((project,index)=><Chapter key={project.id} project={project} index={index}/>)}
    <div className="tour-signature">
      <span className="relative"><img src="/images/portrait-home.webp" alt="Ahmed Shams" loading="lazy" width={192} height={192}/></span>
      <Link href="/about" className="cinematic-btn-glass">{lang==='bn'?'আহমেদ শামসের পরিচয়':'Meet Ahmed Shams'} →</Link>
    </div>
  </section>;
}
