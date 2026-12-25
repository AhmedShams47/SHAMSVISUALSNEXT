'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import ProjectStones from './ProjectStones';
import { projects, type Project } from '@/lib/projects-data';
import { useLanguage } from '@/lib/language-context';

const tones = ['#295549','#703e57','#735b2f','#354967','#673b58','#295961','#585136','#314977','#74435b','#63513f','#51406f','#733e37','#38584b'];
import { names, briefs } from './captions';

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
        <ProjectStones index={index} />
      </div>
      <div className="work-copy">
        <p className="work-number"><span>{String(index+1).padStart(2,'0')}</span> / {projects.length} &nbsp; {bn?'স্বতন্ত্র প্রজেক্ট':'Independent concept'}</p>
        <h3 className="font-display">{bn ? names[index] : <>{words.join(' ')} <em>{last}</em></>}</h3>
        <p className="work-summary">{bn ? briefs[index] : project.summary}</p>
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
      <span className="relative"><img src="/images/portrait-projects.webp" alt="Ahmed Shams" loading="lazy" width={192} height={192}/></span>
      <Link href="/about" className="cinematic-btn-glass">{lang==='bn'?'আহমেদ শামসের পরিচয়':'Meet Ahmed Shams'} →</Link>
    </div>
  </section>;
}
