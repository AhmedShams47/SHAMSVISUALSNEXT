import * as T from 'three';
import { worlds, type Flight } from './worlds';

// The camera sits inside a ring of worlds. One unit of yaw is the angle
// between adjacent projects, so the camera can cross zero in either direction.
export function orbit(canvas:HTMLCanvasElement, flight:Flight, backdrop:HTMLDivElement, ready:(ok:boolean)=>void) {
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!gl) return;
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(50,1,.08,120);
 const step=Math.PI*2/worlds.length, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let lastPitch=0, lastFree=false, halfHeight=.4, dead=false, visible=false, dirty=true, last=0, raf=0, time=0, zoom=0, small=false, radius=1;
 const loader=new T.TextureLoader();
 function texture(path:string){
   return loader.load(path,()=>{if(!dead)dirty=true});
 }
 const maps=[0,1,2,3].map(i=>texture('/space/m'+i+'.webp'));
 const stones=[1,2,3,4].map(i=>texture('/images/minerals/basalt-'+i+'.webp'));
 stones.forEach(t=>{t.colorSpace=T.SRGBColorSpace});
 const sphere=new T.SphereGeometry(1,64,40);
 const ring=new T.RingGeometry(1.21,1.83,96,1);
 const bodies=worlds.map(([,kind,tint,rings],i)=>{
   const group=new T.Group();
   const skin=new T.ShaderMaterial({
     uniforms:{map:{value:maps[kind]},tone:{value:new T.Color(tint).convertLinearToSRGB()},grey:{value:i>3?.8:0}},
     vertexShader:`
       varying vec3 N; varying vec2 coords; varying vec3 eye;
       void main(){
         coords=uv; N=normalMatrix*normal;
         vec4 pos=modelViewMatrix*vec4(position,1.);
         eye=-pos.xyz; gl_Position=projectionMatrix*pos;
       }`,
     fragmentShader:`
       varying vec3 N; varying vec2 coords; varying vec3 eye;
       uniform sampler2D map; uniform vec3 tone; uniform float grey;
       void main(){
         vec3 n=normalize(N);
         vec3 grain=texture2D(map,coords).rgb;
         float height=dot(grain,vec3(.3,.59,.11));
         vec3 rock=mix(grain,vec3(height),grey)*tone;
         vec3 key=normalize(vec3(-.75,.55,.2));
         float d=dot(n,key)+clamp((dFdy(height)-dFdx(height))*.6,-.08,.08);
         float edge=pow(1.-max(0.,dot(n,normalize(eye))),3.);
         vec3 light=rock*(.095+1.31*smoothstep(-.43,1.,d)) + vec3(.012,.009,.045);
         light+=edge*(tone*.5+vec3(.17,.19,.38))*(.53+d*.37);
         light+=vec3(.27,.18,.44)*pow(max(0.,dot(n,normalize(vec3(.8,-.45,-.27)))),3.);
         gl_FragColor=vec4(light,1.);
       }`});
   const globe=new T.Mesh(sphere,skin);
   globe.rotation.z=(i%3-1)*.21;
   group.add(globe);
   if(rings){
     const belt=new T.Mesh(ring,new T.ShaderMaterial({
       side:T.DoubleSide,transparent:true,depthWrite:false,
       uniforms:{tone:{value:skin.uniforms.tone.value}},
       vertexShader:'varying vec2 xy;void main(){xy=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
       fragmentShader:'varying vec2 xy; uniform vec3 tone;void main(){float r=length(xy);float w=sin(r*162.)*.08+.39+sin(r*34.)*.17;if(r>1.55&&r<1.6)discard;gl_FragColor=vec4(tone,w);}'
     }));
     belt.rotation.order='ZXY';belt.rotation.z=.35;belt.rotation.x=1.28;group.add(belt);
   }
   group.rotation.y=-i*step;
   scene.add(group);
   return {group,globe,angle:i*step,depth:10+Math.sin(i*23),rings};
 });
 // Repeatable positions avoid a jump when users return from a case study.
 let seed=1769;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const stars=new T.BufferGeometry(), coords=[];
 for(let i=0;i<4200;i++){
   const a=rand()*Math.PI*2, y=rand()*2-1, r=Math.sqrt(1-y*y);
   coords.push(Math.sin(a)*r*54,y*54,Math.cos(a)*r*54);
 }
 stars.setAttribute('position',new T.Float32BufferAttribute(coords,3));
 const sky=new T.Points(stars,new T.PointsMaterial({color:0xe1cfff,size:.105,transparent:true,opacity:.7,depthWrite:false}));
 scene.add(sky);
 const debris=Array.from({length:worlds.length*5},(_,i)=>{
   const mesh=new T.Sprite(new T.SpriteMaterial({map:stones[i%4],transparent:true,depthWrite:false,opacity:.94}));
   const a=(Math.floor(i/5)+[-.33,.4,.27,-.45,.18][i%5])*step;
   const z=4+rand()*3.4, h=[.135,.1,-.16,-.08,.209][i%5];
   mesh.position.set(Math.sin(a)*z,h*z,-Math.cos(a)*z);
   mesh.scale.setScalar((.014+rand()*.036)*z);
   scene.add(mesh);
   return {mesh,y:h*z,phase:rand()*6};
 });
 function size(){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h)return;
   small=w<820;
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,1600/w));
   renderer.setSize(w,h,false);
   camera.aspect=w/h;
   const fov=small?.92:1.47;
   const span=Math.min(fov,1.2*camera.aspect);
   halfHeight=.5*span/camera.aspect;
   camera.fov=T.MathUtils.radToDeg(2*Math.atan(span*.5/camera.aspect));
   camera.clearViewOffset();
   camera.setViewOffset(w,h,small?w*.13:0,small?-h*.035:0,w,h);
   radius=Math.min(span*(small?.203:.107),span/camera.aspect*.255);
   camera.updateProjectionMatrix();dirty=true;
 }
 const resize=new ResizeObserver(size);resize.observe(canvas);size();
 const forward=new T.Vector3();
 const ray=new T.Raycaster();
 flight.pick=(x,y)=>{
   ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),camera);
   const hit=ray.intersectObjects(bodies.map(b=>b.globe),false)[0];
   return hit?bodies.findIndex(b=>b.globe===hit.object):-1;
 };
 function draw(now:number){
   if(!visible||dead||document.hidden)return;
   raf=requestAnimationFrame(draw);
   const active=lastPitch!==flight.pitch||lastFree!==flight.free||flight.held||Math.abs(flight.goal-flight.yaw)>.0001||Math.abs(zoom-Number(flight.zoom))>.001;
   if(!dirty&&!active&&(reduced.matches||now-last<32))return;
   const dt=Math.min((now-last)/1000,.05);last=now;dirty=false;
   if(!reduced.matches)time+=dt;
   const ease=reduced.matches?1:1-Math.exp(-dt*9);
   if(!flight.held)flight.yaw+=(flight.goal-flight.yaw)*ease;
   if(!flight.free&&!flight.held)flight.pitch*=1-ease;
   zoom=T.MathUtils.clamp(zoom+(flight.zoom?1:-1)*dt*1.45,0,1);
   const yaw=flight.yaw*step;
   lastPitch=flight.pitch;lastFree=flight.free;
   // Pan the distant nebula more slowly than the nearby planets and rocks.
   const slide=flight.free?35:2;
   backdrop.style.translate=(-Math.sin(yaw)*slide)+'% '+(flight.pitch*55)+'%';
   backdrop.style.opacity=String(flight.free?Math.max(0,Math.cos(yaw)*Math.cos(flight.pitch)):1);
   camera.rotation.set(flight.pitch,-yaw,0,'YXZ');
   const arrival=bodies[Math.round((flight.goal%worlds.length+worlds.length)%worlds.length)%worlds.length];
   camera.getWorldDirection(forward);
   camera.position.copy(forward).multiplyScalar(zoom*zoom*arrival.depth*.834);
   bodies.forEach(({group,angle,globe,depth,rings},i)=>{
     const facing=Math.max(0,Math.cos(yaw-angle));
     const near=Math.pow(facing,17);
     group.position.set(Math.sin(angle)*depth,depth*(1-near)*halfHeight*(small?-.69:-.72),-Math.cos(angle)*depth);
     group.scale.setScalar(radius*depth*(.145+.855*near)*(rings?.77:1));
     globe.rotation.y=time*.081+i*1.8;
   });
   debris.forEach(({mesh,y,phase})=>{
     mesh.position.y=y+.13*Math.sin(time*.4+phase);
     mesh.material.rotation=phase+time*.095;
   });
   sky.rotation.y=time*.002;
   renderer.render(scene,camera);
   if(maps.every(t=>t.image)&&!canvas.dataset.ready){canvas.dataset.ready='yes';ready(true)}
 }
 function sync(){cancelAnimationFrame(raf);dirty=true;if(visible&&!document.hidden)raf=requestAnimationFrame(draw)}
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});
 observer.observe(canvas);
 function lost(e:Event){e.preventDefault();visible=false;ready(false);delete canvas.dataset.ready;sync()}
 function restore(){visible=true;sync()}
 canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',restore);
 document.addEventListener('visibilitychange',sync);
 return ()=>{
   flight.pick=undefined;dead=true;resize.disconnect();observer.disconnect();cancelAnimationFrame(raf);
   document.removeEventListener('visibilitychange',sync);
   canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restore);
   scene.traverse(obj=>{if(obj instanceof T.Mesh||obj instanceof T.Sprite||obj instanceof T.Points)obj.material.dispose()});
   sphere.dispose();ring.dispose();stars.dispose();[...maps,...stones].forEach(t=>t.dispose());renderer.dispose();
 };
}
