'use client';
import { useEffect, useState } from 'react';
export default function DragonIntro(){
 const [active,setActive]=useState(false);
 useEffect(()=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   try{if(sessionStorage.getItem('sv-intro-v4'))return;sessionStorage.setItem('sv-intro-v4','1');}catch{}
   setActive(true);
   const timer=setTimeout(()=>setActive(false),500);
   return()=>clearTimeout(timer);
 },[]);
 if(!active)return null;
 return <div aria-hidden="true" className="sv-dragon-intro"><img src="/images/poster-1080.jpg" alt="" /><div/><span>SHAMS VISUALS</span></div>;
}
