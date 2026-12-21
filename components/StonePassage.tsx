'use client';

import { useSceneReducedMotion } from '@/hooks/use-scene-reduced-motion';

import { motion, type MotionValue, useTransform } from 'framer-motion';
import styles from './StonePassage.module.css';

const stones = [
  { x:-45, y:-32, size:20, speed:.83, angle:31 },
  { x:43, y:-25, size:12, speed:.63, angle:-42 },
  { x:-32, y:34, size:16, speed:.72, angle:-14 },
  { x:46, y:30, size:26, speed:1.1, angle:53 },
  { x:22, y:-44, size:8, speed:.50, angle:-64 },
  { x:-46, y:9, size:9, speed:.54, angle:12 },
  { x:8, y:46, size:7, speed:.44, angle:81 },
];

function Rock({i,progress,exit,reduced}:{i:number; exit:MotionValue<number>; progress:MotionValue<number>; reduced:boolean}){
  const rock=stones[i];
  const transform=useTransform([progress,exit],([p,out]:number[])=>{
    const distance=.48+rock.speed*p;
    return 'translate(-50%, -50%) translate('+rock.x*(distance+out*.47)+'cqw,'+(rock.y*distance+out*rock.speed*45)+'cqh) rotate('+(rock.angle+(32*p+out*85)*rock.speed)+'deg) scale('+(.42+distance*.63+out*.32)+')';
  });
  return <motion.img className={styles.rock} src={'/images/minerals/basalt-'+(1+i%4)+'.webp'} alt="" loading="lazy"
    style={{width:rock.size+'%',transform: reduced?'translate(-50%, -50%) translate('+rock.x+'cqw,'+rock.y+'cqh) rotate('+rock.angle+'deg)':transform}}/>;
}

export default function StonePassage({progress,exit,dragon=false}:{exit:MotionValue<number>;progress:MotionValue<number>;dragon?:boolean}){
  const reduced=!!useSceneReducedMotion();
  const drift=useTransform(progress,[0,1],['translateX(7%) scale(.82)','translateX(-6%) scale(1.14)']);
  return <div aria-hidden="true" className={styles.field}>
    {dragon && <motion.img className={styles.guardian} src="/images/dragon-face.jpg" alt="" loading="lazy" style={{transform:reduced?'none':drift}}/>}
    {stones.map((_,i)=><Rock key={i} i={i} exit={exit} progress={progress} reduced={reduced}/>)}
  </div>;
}
