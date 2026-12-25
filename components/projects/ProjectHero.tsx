'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Move, X, Orbit, Rotate3d } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/lib/projects-data';
import { useLanguage } from '@/lib/language-context';
import { names, briefs } from './captions';
import { worlds, wrap, type Flight } from './worlds';
import s from './Universe.module.css';

function globe(i:number){
  return {backgroundImage:'radial-gradient(circle at 26% 23%, transparent 6%,#15082460 47%,#090519f7 72%,#afadff 106%),url(/space/m'+worlds[i][1]+'.webp)',backgroundColor:worlds[i][2]};
}

export default function ProjectHero() {
 const {lang}=useLanguage(), bn=lang==='bn';
 const [index,select]=useState(0),[ready,setReady]=useState(false);
 const [free,look]=useState(false),[flying,fly]=useState(false);
 const backdrop=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null), rail=useRef<HTMLDivElement>(null), dialog=useRef<HTMLDialogElement>(null);
 const flight=useRef<Flight>({yaw:0,pitch:0,goal:0,zoom:false,held:false,free:false});
 const pointer=useRef({x:0,y:0,yaw:0,pitch:0,id:-1});
 const timer=useRef(0);
 const project=projects[index], name=bn?names[index]:project.title.replace(/ Visuals$/,'');
 const url='/projects/'+project.id;
 useEffect(()=>{
   let done=false, stop:(()=>void)|undefined;
   import('./orbit').then(({orbit})=>{
     if(!done&&canvas.current&&backdrop.current)stop=orbit(canvas.current,flight.current,backdrop.current,setReady);
   }).catch(()=>{if(!done)setReady(false)});
   return ()=>{done=true;stop?.();clearTimeout(timer.current)};
 },[]);
 useEffect(()=>{
   const el=rail.current, item=el?.children[index] as HTMLElement;
   if(el&&item)el.scrollTo({left:item.offsetLeft-(el.clientWidth-item.clientWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 },[index]);
 function aim(to:number){
   if(flying)return;
   const f=flight.current;
   f.goal=to;f.held=false;f.pitch=0;
   select(wrap(to));
 }
 function shift(d:number){aim(flight.current.goal+d)}
 function go(i:number){
   const current=flight.current.goal;
   aim(current+wrap(i-current+6)-6);
 }
 function toggle(){
   const f=flight.current;
   f.free=!f.free;f.pitch=0;look(f.free);
 }
 function enter(){
   const f=flight.current;
   if(f.zoom||dialog.current?.open)return;
   f.pitch=0;f.held=false;
   const instant=matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(!instant){f.zoom=true;fly(true)}
   timer.current=window.setTimeout(()=>{
     dialog.current?.showModal();
     if(dialog.current)dialog.current.scrollTop=0;
     f.zoom=false;fly(false);
   },instant?0:720);
 }
 function start(e:PointerEvent<HTMLDivElement>){
   if(!e.isPrimary||e.button!==0||flying)return;
   e.currentTarget.setPointerCapture(e.pointerId);
   const f=flight.current;
   pointer.current={x:e.clientX,y:e.clientY,yaw:f.yaw,pitch:f.pitch,id:e.pointerId};f.held=true;
 }
 function move(e:PointerEvent<HTMLDivElement>){
   const p=pointer.current,f=flight.current;
   if(!f.held||p.id!==e.pointerId)return;
   f.yaw=p.yaw+(p.x-e.clientX)/Math.min(320,e.currentTarget.clientWidth*.36);
   if(free)f.pitch=Math.max(-1.5,Math.min(1.5,p.pitch+(e.clientY-p.y)*.005));
   select(wrap(Math.round(f.yaw)));
 }
 function finish(e:PointerEvent<HTMLDivElement>){
   const p=pointer.current,f=flight.current;
   if(p.id!==e.pointerId||!f.held)return;
   p.id=-1;f.held=false;
   const box=e.currentTarget.getBoundingClientRect();
   const x=(e.clientX-box.left)/box.width-(box.width<820?.37:.5);
   if(e.type==='pointerup'&&Math.hypot(p.x-e.clientX,p.y-e.clientY)<9){
     const hit=f.pick?.((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height)??-1;
     if(hit===index)return enter();
     if(hit>=0)return go(hit);
     if(Math.abs(x)<(box.width<820?.23:.15)&&Math.abs(e.clientY-box.top-box.height/2)<box.height*.31){
       if(Math.abs(f.pitch)>.25)aim(f.goal);
       else enter();
     }else shift(x>0?1:-1);
   }else{
     f.goal=Math.round(f.yaw);
     select(wrap(f.goal));
   }
 }
 const label=bn?'গ্রহে প্রবেশ করুন':'Enter world';
 return <section className={s.space} aria-labelledby="projects-title" data-flight={flying} data-free={free}
   onKeyDown={e=>{
     if(dialog.current?.open||flying)return;
     if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
     if(e.key==='Escape'&&free)toggle();
   }}>
   <div className={s.stage}>
    <div ref={backdrop} className={s.nebula}/>
    <div className={s.scene} onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
     {!ready&&<span className={s.fallback} style={globe(index)}/>}
     <canvas ref={canvas} aria-hidden="true" style={{opacity:ready?1:0}}/>
    </div>
    {ready&&<button type="button" className={s.free} aria-pressed={free} onClick={toggle}>
      {free?<X size={16}/>:<Rotate3d size={18}/>}{free?(bn?'ফিরুন':'Recenter'):'360°'}
    </button>}
    <div className={s.hint}><Move size={15}/>{free?(bn?'চারদিকে টেনে দেখুন':'Drag in any direction'):(bn?'টেনে গ্রহ বদলান':'Drag to orbit')}</div>
   </div>
   <div className={s.copy}>
     <p className={s.kicker}><Orbit size={16}/> {bn?'পোর্টফোলিও':'Portfolio'} &nbsp; / &nbsp; {String(index+1).padStart(2,'0')} — {projects.length}</p>
     <h1 className="font-display" id="projects-title">{bn?'প্রজেক্ট':'Project'} <em>{bn?'গ্যালাক্সি':'galaxy'}</em></h1>
     <div className={s.selection} aria-live="polite" aria-atomic="true">
      <Image src={project.image} width={94} height={64} alt="" sizes="94px"/>
      <div><small>{worlds[index][0]}</small><Link href={url}>{name} <ArrowUpRight size={15}/></Link></div>
     </div>
     <div className={s.actions}>
       <button type="button" className="cinematic-btn-primary" onClick={enter} aria-haspopup="dialog">{label} <ArrowRight size={17}/></button>
       <a href="#all-projects" className="cinematic-btn-glass">{bn?'সব কাজ':'View all'} <ArrowDown size={16}/></a>
     </div>
   </div>
   <div className={s.track}>
    <button type="button" onClick={()=>shift(-1)} aria-label={bn?'আগের গ্রহ':'Previous world'}><ArrowLeft size={20}/></button>
    <div className={s.rail} ref={rail} role="group" aria-label={bn?'গ্রহ বেছে নিন':'Choose a world'}>
     {projects.map((item,i)=><button key={item.id} type="button" onClick={()=>go(i)} title={worlds[i][0]+' · '+(bn?names[i]:item.title)} aria-pressed={i===index}>
       <i style={globe(i)}/><span className="sr-only">{worlds[i][0]} · {bn?names[i]:item.title}</span>
     </button>)}
    </div>
    <button type="button" onClick={()=>shift(1)} aria-label={bn?'পরের গ্রহ':'Next world'}><ArrowRight size={20}/></button>
   </div>
   {flying&&<div className={s.passage} aria-hidden="true">{[1,2,3,4].map(i=><img alt="" key={i} src={'/images/minerals/basalt-'+i+'.webp'}/>)}</div>}
   <dialog ref={dialog} data-lenis-prevent="" className={s.detail} aria-labelledby="world-title"
     onClick={e=>{if(e.target===dialog.current)e.currentTarget.close()}}>
    <div>
     <button className={s.close} aria-label={bn?'গ্যালাক্সিতে ফিরুন':'Back to galaxy'} onClick={()=>dialog.current?.close()}><X/></button>
     <Image src={project.image} width={900} height={510} alt={name} sizes="(max-width: 800px) 92vw, 760px"/>
     <div className={s.description}>
       <small>{worlds[index][0]} · {bn?'স্বতন্ত্র প্রজেক্ট':'Independent concept'}</small>
       <h2 className="font-display" id="world-title">{name}</h2>
       <p>{bn?briefs[index]:project.summary}</p>
       <div className={s.actions}>
        <Link className="cinematic-btn-primary" href={url}>{bn?'কেস স্টাডি':'Case study'} <ArrowUpRight size={16}/></Link>
        <a className="cinematic-btn-glass" target="_blank" rel="noreferrer" href={project.demoUrl}>{bn?'লাইভ ডেমো':'Live demo'} <ArrowUpRight size={16}/></a>
       </div>
     </div>
    </div>
   </dialog>
 </section>;
}
