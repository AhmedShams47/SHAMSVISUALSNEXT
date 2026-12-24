import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const pi = Math.PI;
const silver = 0xded9ea, white = 0xfff9f1, gold = 0xf6b55b, ink = 0x242232;
const coral = 0xff454b, lilac = 0xb598ff, teal = 0x57dcc6;

function sculpture(id:string) {
  const root = new T.Group();
  const finishes = new Map<number,T.MeshStandardMaterial>();
  function piece(shape:T.BufferGeometry, color:number, x=0,y=0,z=0) {
    if (!finishes.has(color)) {
      const metal = [silver,gold,ink].includes(color);
      finishes.set(color,new T.MeshStandardMaterial({
        color, roughness:metal ? .27 : .38, metalness:metal ? .68 : .16,
        side:T.DoubleSide
      }));
    }
    const mesh = new T.Mesh(shape,finishes.get(color)!);
    mesh.position.set(x,y,z);
    root.add(mesh);
    return mesh;
  }
  function box(w:number,h:number,d:number,c:number,x=0,y=0,z=0,r=.055) {
    return piece(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z);
  }
  function oval(w:number,h:number,d:number,c:number,x=0,y=0,z=0) {
    const m = piece(new T.SphereGeometry(1,28,20),c,x,y,z);
    m.scale.set(w,h,d);
    return m;
  }
  function ring(r:number,t:number,c:number,z=0) {
    return piece(new T.TorusGeometry(r,t,14,60),c,0,0,z);
  }
  function disk(r:number,h:number,c:number,z=0) {
    const m = piece(new T.CylinderGeometry(r,r,h,48),c,0,0,z);
    m.rotation.x = pi/2;
    return m;
  }
  function spokes(n:number,r:number,w:number,h:number,c:number,z:number,tilt=0) {
    for(let i=0;i<n;i++){
      const a = i*pi*2/n;
      box(w,h,.055,c,-r*Math.sin(a),r*Math.cos(a),z,.015).rotation.z=a+tilt;
    }
  }
  let animate: (t:number) => void = (t:number) => root.rotation.set(.22, t*4-.25, -.18);
  switch(id) {
    case 'real-estate-visuals': {
      // A cutaway tower opens floor by floor.
      const floors = [-2,-1,0,1,2].map(i => {
        const slab = box(1.38,.07,1.02,silver);
        const floor = box(1.14,.19,.88,i===1?teal:ink);
        return {i,slab,floor};
      });
      animate=t=>{
        root.rotation.set(.42,t*3+.65,.06);
        floors.forEach(({i,slab,floor})=>{
          slab.position.y=i*(.26+.145*Math.cos(t*6));
          floor.position.y=slab.position.y-.13;
          floor.rotation.y=slab.rotation.y=i*t*.45;
        });
      };
      break;
    }
    case 'perfume-brand-visuals': {
      box(1.23,1.19,.62,0xe393ba,0,-.24,0,.14);
      box(1.05,1.02,.63,0x852451,0,-.25);
      box(.65,.56,.04,gold,0,-.21,.33);
      box(.55,.46,.03,ink,0,-.21,.36);
      box(.17,.17,.025,gold,0,-.21,.38).rotation.z=.785;
      piece(new T.CylinderGeometry(.18,.22,.25,32),gold,0,.45);
      const cap = box(.65,.32,.47,ink,0,.68);
      animate=t=>{cap.position.y=.68+.22*Math.cos(6*t); root.rotation.set(.16,t*5,-.24+t);};
      break;
    }
    case 'jewelry-store-visuals': {
      // Flat normals keep the crown, girdle and pavilion distinct in the light.
      const outline = [new T.Vector2(0,-.86),new T.Vector2(.91,.18),new T.Vector2(.9,.23),new T.Vector2(.49,.61),new T.Vector2(0,.61)];
      const gem = new T.LatheGeometry(outline,10).toNonIndexed();
      gem.computeVertexNormals();
      piece(gem,0x65ebda);
      ring(.896,.022,gold).rotation.x=pi/2;
      root.children[1].position.y=.215;
      animate=t=>root.rotation.set(.36+t,t*7,-.27-t);
      break;
    }
    case 'watch-brand-visuals': {
      disk(.84,.24,silver);
      disk(.75,.07,ink,.14);
      ring(.78,.062,gold,.17);
      spokes(12,.63,.035,.135,silver,.2);
      box(.09,.21,.14,gold,.87);
      const minute=box(.04,.57,.035,white,0,0,.26);
      const hour=box(.07,.4,.035,gold,0,0,.23);
      disk(.063,.04,coral,.3);
      animate=t=>{
        root.rotation.set(.22,1.8*t-.22,-.28);
        [minute,hour].forEach((m,i)=>{
          const angle=i?1+t*.75:-.8+t*9;
          m.rotation.z=angle;
          m.position.set(-Math.sin(angle)*(i ? .2 : .285),Math.cos(angle)*(i ? .2 : .285),i ? .23 : .26);
        });
      };
      break;
    }
    case 'fashion-brand-visuals': {
      const points = Array.from({length:101},(_,i)=>{
        const a=i*pi/50;
        return new T.Vector3(.72*Math.cos(a),.37*Math.sin(2*a),.26*Math.sin(a));
      });
      const path = new T.CatmullRomCurve3(points.slice(0,-1),true);
      piece(new T.TubeGeometry(path,100,.175,12,true),0xec829a);
      ring(.23,.045,gold).rotation.y=pi/2;
      animate=t=>root.rotation.set(t*5,.4,t*2+.55);
      break;
    }
    case 'pharma-visuals': {
      for(const side of [-1,1]){
        const c=side===1?teal:white;
        piece(new T.CylinderGeometry(.405,.405,.53,40),c,0,side*.27);
        oval(.405,.405,.405,c,0,side*.535);
      }
      ring(.395,.02,silver).rotation.x=pi/2;
      box(.27,.07,.035,white,0,.29,.404);
      box(.07,.27,.035,white,0,.29,.405);
      animate=t=>root.rotation.set(.16,t*3,t*5-.62);
      break;
    }
    case 'fitness-gym-visuals': {
      disk(.091,1.96,silver);
      for(const sign of [-1,1]) {
        disk(.49,.23,ink,.51*sign);
        disk(.43,.18,coral,.7*sign);
        disk(.34,.13,ink,.84*sign);
        ring(.25,.026,silver,.91*sign);
      }
      animate=t=>root.rotation.set(.3+t,1.08+t*2,.42+t*2,'ZXY');
      break;
    }
    case 'electronics-tech-visuals': {
      box(1.34,1.34,.21,ink);
      box(1.02,1.02,.23,silver);
      box(.88,.88,.24,0x6451df);
      for(let i=-3;i<=3;i++) for(const side of [-1,1]){
        box(.064,.24,.075,gold,i*.17,.73*side);
        box(.24,.064,.075,gold,.73*side,i*.17);
      }
      for(let i=0;i<3;i++) box(.1,.41,.04,white,(i-1)*.19,0,.13).rotation.z=-.32;
      animate=t=>root.rotation.set(-.45+t,.42+2*t,3*t-.49);
      break;
    }
    case 'makeup-skincare-visuals': {
      const body=piece(new T.CylinderGeometry(.32,.32,.87,48),ink,0,-.54);
      const band=piece(new T.CylinderGeometry(.33,.33,.12,48),gold,0,-.12);
      piece(new T.CylinderGeometry(.255,.255,.47,48),gold,0,.15);
      const tip=piece(new T.CylinderGeometry(.202,.205,.49,40),0xe73156,0,.55);
      const cut=oval(.206,.12,.204,0xe73156,0,.79);
      cut.rotation.z=.48;
      animate=t=>{
        body.rotation.y=band.rotation.y=6*t;
        cut.position.y=.78-.25*Math.abs(t);
        tip.position.y=cut.position.y-.235;
        root.rotation.set(.2,4*t,t-.34);
      };
      break;
    }
    case 'footwear-brand-visuals': {
      box(1.94,.21,.7,white,0,-.37,0,.1);
      box(1.83,.12,.68,ink,0,-.48);
      box(.83,.82,.67,coral,-.49,.05,0,.19);
      oval(.81,.285,.34,0xff7559,.13,-.075);
      oval(.65,.235,.32,coral,-.04,.09).rotation.z=-.41;
      oval(.28,.09,.24,ink,-.53,.41);
      for(let i=0;i<4;i++)box(.07,.075,.53,white,-.15+i*.142,.357-i*.068).rotation.z=-.41;
      for(const side of [-1,1])box(.54,.095,.045,ink,-.29,-.035,.33*side).rotation.z=.43;
      animate=t=>root.rotation.set(.32+t,t*4,.23-t*.75);
      break;
    }
    case 'agency-portfolio-visuals': {
      // Free-floating explorer, with a separate visor, life-support pack and articulated limbs.
      box(.88,.98,.42,ink,0,0,-.34,.1);
      box(.73,.75,.56,white,0,.005,0,.18);
      box(.39,.26,.08,silver,0,.065,.29);
      box(.31,.16,.054,ink,0,.065,.34);
      box(.14,.05,.03,teal,-.046,.07,.375);
      oval(.48,.465,.468,white,0,.682);
      oval(.424,.352,.285,ink,0,.676,.245);
      oval(.378,.309,.209,0x994a10,0,.67,.347);
      oval(.212,.048,.025,0xffdf93,-.066,.838,.512).rotation.z=.19;
      const arms = [-1,1].map(sign=>{
        box(.125,.24,.19,silver,.456*sign,.65);
        const arm=new T.Group();
        root.add(arm);
        arm.position.set(.36*sign,.23,0);
        arm.add(oval(.148,.229,.16,white,0,-.134),box(.28,.11,.31,coral,0,-.29),
          oval(.14,.19,.157,white,0,-.428),oval(.125,.141,.14,ink,0,-.607,.04));
        box(.306,.55,.39,white,.201*sign,-.522,.035,.12).rotation.z=sign*.22;
        box(.317,.09,.405,coral,.235*sign,-.653,.035).rotation.z=sign*.22;
        box(.34,.242,.49,silver,.28*sign,-.847,.104,.08).rotation.z=sign*.22;
        box(.35,.065,.5,ink,.302*sign,-.941,.104).rotation.z=sign*.22;
        return arm;
      });
      root.scale.setScalar(.87);
      animate=t=>{
        arms[0].rotation.z=-.56+t;
        arms[1].rotation.z=2.26+.37*Math.sin(9*t);
        root.rotation.set(-.17+t*.8,t*2.7-.32,t*2.2+.32);
      };
      break;
    }
    case 'automotive-showroom-visuals': {
      ring(.62,.159,silver);
      spokes(14,.778,.175,.23,silver,.01);
      spokes(6,.37,.14,.48,ink,.015);
      ring(.225,.084,gold);
      animate=t=>root.rotation.set(.3-t,-.42+t,t*6);
      break;
    }
    case 'motorcycle-brand-visuals': {
      ring(.747,.197,ink);
      for(const side of [-1,1]){
        ring(.69,.022,coral,.19*side);
        ring(.557,.046,silver,.11*side);
      }
      spokes(8,.35,.068,.5,silver,0,.26);
      disk(.15,.44,ink);
      ring(.28,.032,gold,.14);
      disk(.078,.48,silver);
      animate=t=>root.rotation.set(-.18,t*2.3+.4,-t*10);
      break;
    }
  }
  return {root,animate,dispose(){
    root.traverse(o=>{if(o instanceof T.Mesh) o.geometry.dispose();});
    finishes.forEach(m=>m.dispose());
  }};
}

// Share one small WebGL surface across all the visible chapters. Draw on scroll
// or resize only, and release GPU resources when the tour leaves the page.
let renderer:T.WebGLRenderer | undefined;
let release:number | undefined;
let users=0;
const camera = new T.PerspectiveCamera(32,1,.1,20);
camera.position.z=4.35;
const scene = new T.Scene();
scene.add(new T.HemisphereLight(0xfffaff,0xb7a2da,1.6));
function light(color:number,power:number,x:number,y:number,z:number){
  const l=new T.DirectionalLight(color,power);
  l.position.set(x,y,z);
  scene.add(l);
}
light(0xfff1db,3.4,-3,5,4);
light(0xc8bcff,3.2,3,1,-2);
light(0xff9285,1.35,-3,-2,0);
light(0xd9ebff,1.4,1,-1,4);

export function mount(canvas:HTMLCanvasElement,stage:HTMLElement,id:string,reverse:boolean){
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  if (!renderer) {
    const surface=document.createElement('canvas');
    const context=surface.getContext('webgl2',{alpha:true,antialias:true});
    if (!context) return;
    renderer=new T.WebGLRenderer({canvas:surface,context,alpha:true,antialias:true});
    renderer.setSize(384,384,false);
    renderer.toneMapping=T.ACESFilmicToneMapping;
  }
  clearTimeout(release);
  users++;
  const model=sculpture(id);
  let frame=0;
  let previous=-1;
  function draw(){
    frame=0;
    if (!renderer || !ctx) return;
    const {top,height}=stage.getBoundingClientRect();
    const p=T.MathUtils.clamp((innerHeight-top)/(innerHeight+height),0,1);
    if (Math.abs(previous-p)<.0002) return;
    previous=p;
    const t=p-.5;
    const side=reverse?-1:1;
    const dx=side*(13*Math.sin(pi*2*p)-9);
    const dy=-86*t+8*Math.sin(pi*4*t);
    const scale=.78+.27*Math.cos(pi*t);
    canvas.style.transform='translate3d('+dx+'%,'+dy+'%,0) scale('+scale+')';
    model.animate(t*side);
    scene.add(model.root);
    renderer.render(scene,camera);
    scene.remove(model.root);
    ctx.clearRect(0,0,384,384);
    ctx.drawImage(renderer.domElement,0,0);
  }
  function queue(){ if(!frame) frame=requestAnimationFrame(draw); }
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  queue();
  return ()=>{
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll',queue);
    window.removeEventListener('resize',queue);
    model.dispose();
    if (--users===0) release=window.setTimeout(()=>{
      renderer?.dispose();
      renderer?.forceContextLoss();
      renderer=undefined;
    },2000);
  };
}
