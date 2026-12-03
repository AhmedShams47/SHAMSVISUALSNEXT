'use client';
import { useEffect, useState } from 'react';
export default function DragonIntro(){
 const [active,setActive]=useState(false);
 useEffect(()=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   try{if(sessionStorage.getItem('sv-intro-roar-v1'))return;sessionStorage.setItem('sv-intro-roar-v1','1');}catch{}
   setActive(true);
   const timer=setTimeout(()=>setActive(false),500);
   return()=>clearTimeout(timer);
 },[]);
 if(!active)return null;
 return <div aria-hidden="true" className="sv-dragon-intro"><img src="/images/poster-about.jpg" alt="" fetchPriority="high"/><video src="/videos/about-portrait.mp4" poster="/images/poster-about.jpg" muted playsInline autoPlay preload="metadata" disablePictureInPicture tabIndex={-1}/><div/><span>SHAMS VISUALS</span></div>;
}
