'use client';
import {useEffect,useRef} from 'react';

/** Dependency-free WebGL point sculpture. No media download, no offscreen animation. */
export default function SpatialLight(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches)return;
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,powerPreference:'low-power'});
  if(!gl)return;
  function shader(kind:number,source:string){
   const sh=gl!.createShader(kind);if(!sh)return null;
   gl!.shaderSource(sh,source);gl!.compileShader(sh);
   if(!gl!.getShaderParameter(sh,gl!.COMPILE_STATUS)){gl!.deleteShader(sh);return null;}return sh;
  }
  const vert=shader(gl.VERTEX_SHADER,`attribute vec3 point;
 uniform float time;uniform float aspect;uniform vec2 pointer;
 varying float light;
 void main(){
 float a=time*.13+pointer.x*.16;
 float b=.35+pointer.y*.14;
 vec3 p=point;
 p=vec3(cos(a)*p.x+sin(a)*p.z,p.y,-sin(a)*p.x+cos(a)*p.z);
 p=vec3(p.x,cos(b)*p.y-sin(b)*p.z,sin(b)*p.y+cos(b)*p.z);
 float depth=3.8-p.z;
 gl_Position=vec4(p.x*2.05/aspect/depth,p.y*2.05/depth,0.,1.);
 gl_PointSize=clamp(5.2/depth,1.1,3.2);
 light=clamp(.3+(p.z+1.6)*.22,0.,1.);
 }`);
  const frag=shader(gl.FRAGMENT_SHADER,`precision mediump float;
 varying float light;
 void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.1,.5,d);
 gl_FragColor=vec4(.58+.26*light,.24+.22*light,.93,a*light*.78);}`);
  const program=gl.createProgram(),buffer=gl.createBuffer();
  if(!vert||!frag||!program||!buffer){if(vert)gl.deleteShader(vert);if(frag)gl.deleteShader(frag);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);return;}
  gl.attachShader(program,vert);gl.attachShader(program,frag);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteShader(vert);gl.deleteShader(frag);gl.deleteBuffer(buffer);return;}
  gl.useProgram(program);
  const small=window.matchMedia('(max-width: 767px)').matches;
  const uCount=small?48:84,vCount=small?12:24;
  const data=new Float32Array(uCount*vCount*3);let n=0;
  for(let i=0;i<uCount;i++)for(let j=0;j<vCount;j++){
   const u=i/uCount*Math.PI*2,v=j/vCount*Math.PI*2;
   const r=.32+.045*Math.cos(3*u);
   data[n++]=(1.12+r*Math.cos(v))*Math.cos(u);
   data[n++]=(1.12+r*Math.cos(v))*Math.sin(u);
   data[n++]=r*Math.sin(v)+.12*Math.sin(3*u);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  const point=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(point);gl.vertexAttribPointer(point,3,gl.FLOAT,false,0,0);
  const time=gl.getUniformLocation(program,'time'),aspect=gl.getUniformLocation(program,'aspect'),pointer=gl.getUniformLocation(program,'pointer');
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.clearColor(0,0,0,0);
  let visible=false,raf=0,last=0,x=0,y=0,px=0,py=0,lost=false;
  const draw=(now:number)=>{
   if(!visible||document.hidden||motion.matches||lost){raf=0;return;}
   raf=requestAnimationFrame(draw);
   if(now-last<33)return;last=now;
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const scale=Math.min(window.devicePixelRatio||1,1.25,1000/w,700/h);
   const width=Math.max(1,Math.round(w*scale)),height=Math.max(1,Math.round(h*scale));
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
   px+=(x-px)*.08;py+=(y-py)*.08;
   gl.viewport(0,0,width,height);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(time,now*.001);gl.uniform1f(aspect,width/height);gl.uniform2f(pointer,px,py);gl.drawArrays(gl.POINTS,0,data.length/3);
  };
  const sync=()=>{if(visible&&!document.hidden&&!motion.matches&&!lost){if(!raf)raf=requestAnimationFrame(draw);}else if(raf){cancelAnimationFrame(raf);raf=0;}};
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});io.observe(canvas);
  const parent=canvas.parentElement;
  const move=(e:PointerEvent)=>{if(e.pointerType!=='mouse')return;const rect=canvas.getBoundingClientRect();x=(e.clientX-rect.left)/Math.max(1,rect.width)*2-1;y=(e.clientY-rect.top)/Math.max(1,rect.height)*2-1;};
  const reset=()=>{x=0;y=0;};
  const onLost=()=>{lost=true;sync();canvas.style.opacity='0';};
  parent?.addEventListener('pointermove',move);parent?.addEventListener('pointerleave',reset);canvas.addEventListener('webglcontextlost',onLost);
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
  return ()=>{cancelAnimationFrame(raf);io.disconnect();parent?.removeEventListener('pointermove',move);parent?.removeEventListener('pointerleave',reset);canvas.removeEventListener('webglcontextlost',onLost);document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vert);gl.deleteShader(frag);};
 },[]);
 return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none opacity-60"/>;
}
