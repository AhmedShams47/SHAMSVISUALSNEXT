// Longitude order matches the project tour and the bilingual index.
export const worlds = [
 ['Mars',0,'#ffd3bd',0], ['Luna',1,'#ccd6ff',0], ['Saturn',2,'#fff0bd',1],
 ['Terra',3,'#b2e2ff',0], ['Callisto',1,'#ffaa86',0], ['Neptune',2,'#62baff',0],
 ['Vulcan',0,'#ff7247',0], ['Uranus',2,'#7bf5fa',1], ['Lyra',1,'#fc9bce',0],
 ['Europa',3,'#9afcdf',0], ['Amethyst',2,'#b48aff',1], ['Titan',0,'#ffd27f',0],
 ['Oberon',1,'#97afff',1],
] as const;
export const wrap=(n:number)=>(n%worlds.length+worlds.length)%worlds.length;
export type Flight = { yaw:number; pitch:number; goal:number; zoom:boolean; held:boolean; free:boolean; pick?:(x:number,y:number)=>number };
