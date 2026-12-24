'use client';

import { useSceneReducedMotion } from '@/hooks/use-scene-reduced-motion';

import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import T from '@/components/T';
import StonePassage from '@/components/StonePassage';
import { projects, type Project } from '@/lib/projects-data';
import type {MotionValue} from 'framer-motion';

function Preview({project,index,progress}:{project:Project;index:number;progress:MotionValue<number>}){
  const phases=[[0,.26,.38,1],[.26,.38,.61,.73],[.61,.73,.90,1]];
  const opacity=useTransform(progress,phases[index],index===0?[1,1,0,0]:index===1?[0,1,1,0]:[0,1,1,1]);
  const scale=useTransform(progress,[0,1],[.87,1.16]);
  return <motion.div className="absolute inset-0" style={{opacity,scale}}>
    <Image src={project.image} alt="" fill sizes="(min-width: 1100px) 800px, 83vw" className="object-cover"/>
  </motion.div>;
}

export default function ScrollShowcase(){
  const ref=useRef<HTMLElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
  const {scrollYProgress:exit}=useScroll({target:ref,offset:['end end','end start']});
  const reduced=useSceneReducedMotion();
  return <section ref={ref} aria-labelledby="selected-work" className="stone-track">
    <div className="stone-sticky">
      <div className="stone-halo"/>
      <Link href="/projects#project-tour" className="stone-entry work-entry">
        <span className="stone-screen" aria-hidden="true">
          {reduced?<Image src={projects[0].image} alt="" fill sizes="80vw" className="object-cover"/>:
           [projects[0],projects[1],projects[11]].map((p,i)=><Preview key={p.id} project={p} index={i} progress={scrollYProgress}/>)}
        </span>
        <StonePassage progress={scrollYProgress} exit={exit}/>
        <div className="stone-title">
          <h2 id="selected-work" className="font-display text-4xl md:text-6xl"><T k="v3.work.title"/></h2>
          <span className="cinematic-btn-glass mt-4"><T k="hero.viewProjects"/> <ArrowUpRight size={16} aria-hidden="true"/></span>
        </div>
      </Link>
    </div>
  </section>;
}
