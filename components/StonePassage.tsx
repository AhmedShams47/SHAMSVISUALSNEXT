'use client';

import { useSceneReducedMotion } from '@/hooks/use-scene-reduced-motion';
import { motion, type MotionValue, useTransform } from 'framer-motion';
import styles from './StonePassage.module.css';

type Track = {progress:MotionValue<number>;exit:MotionValue<number>};
const positions = [
  [-45,-32,18], [43,-25,12], [-34,37,15], [46,32,21],
  [22,-44,8], [-46,9,9], [8,46,7],
];

function Rock({i,progress,exit,reduced,variant}:{i:number;reduced:boolean;variant:number} & Track){
  const [x,y,size]=positions[(i+variant*3)%positions.length];
  const seed=variant*1.83+i*2.39;
  const speed=.52+.38*(1+Math.sin(seed))/2;
  const angle=seed*39;
  const sign=variant%2?-1:1;
  const transform=useTransform([progress,exit],([p,out]:number[])=>{
    const wave=Math.sin(p*Math.PI+seed)*Math.sin(p*Math.PI);
    const distance=.65+speed*p*.62;
    const dx=sign*(x*(distance+out*.36)+wave*8);
    const dy=y*distance+out*speed*38+wave*5;
    const turn=angle+(p*48+out*63)*Math.cos(seed);
    return 'translate(-50%,-50%) translate('+dx+'cqw,'+dy+'cqh) rotate('+turn+'deg) scale('+(.45+distance*.54+out*.16)+')';
  });
  return <motion.img className={styles.rock} src={'/images/minerals/basalt-'+(1+(i+variant)%4)+'.webp'} alt="" loading="lazy"
    style={{width:size*(variant ? .66 : .84)+'%',transform: reduced?'translate(-50%,-50%) translate('+sign*x+'cqw,'+y+'cqh) rotate('+angle+'deg)':transform}}/>;
}

export default function StonePassage({progress,exit,variant=0}:Track & {variant?:number}){
  const reduced=!!useSceneReducedMotion();
  return <div aria-hidden="true" className={styles.field}>
    {positions.slice(0,variant ? 3+variant%2 : 5).map((_,i)=><Rock key={i} i={i} variant={variant} exit={exit} progress={progress} reduced={reduced}/>)}
  </div>;
}
