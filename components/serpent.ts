import * as T from 'three';

const V = T.Vector3;
const {sin,cos,PI,pow} = Math;
const tau = 2 * PI;
const clamp = (v:number) => Math.min(1,Math.max(0,v));
const smooth = (v:number) => clamp(v)**2 * (3-2*clamp(v));

export function mountDragon(anchor:HTMLElement) {
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl) return;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  canvas.className='dragon-flight';
  canvas.setAttribute('aria-hidden','true');
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(0,1,1,0,1,3000);
  camera.position.z=1400;
  const portrait=new T.Mesh(new T.CircleGeometry(1,80),new T.MeshBasicMaterial({colorWrite:false}));
  portrait.renderOrder=-10;
  scene.add(portrait);
  const shine=(c:number,power:number,x:number,y:number,z:number)=>{
    const light=new T.DirectionalLight(c,power);
    light.position.set(x,y,z); scene.add(light);
  };
  scene.add(new T.HemisphereLight(0xfce3ff,0x553883,1.15));
  shine(0xffe9da,2.35,-3,6,4);
  shine(0xe047ff,4.5,2,-2,-1);
  shine(0x9fafff,3,2,2,-3);
  const enamel=(color:number,metalness=.4,roughness=.33)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const dusk=enamel(0x251033), violet=enamel(0x66318c), silver=enamel(0xcca8ef), bone=enamel(0xf6dabc), coal=enamel(0x100617);
  const fire=new T.MeshBasicMaterial({color:0xff3d91});
  const white=new T.MeshBasicMaterial({color:0xfff5db});
  const ball=new T.SphereGeometry(1,20,14);
  const head=new T.Group(),jaw=new T.Group();
  head.add(jaw);scene.add(head);
  function oval(parent:T.Object3D,mat:T.Material,x:number,y:number,z:number,a:number,b:number,c:number,angle=0){
    const m=new T.Mesh(ball,mat);
    m.position.set(x,y,z);m.scale.set(a,b,c);m.rotation.z=angle;parent.add(m);return m;
  }
  // Curved taper, shared by the crown, cheek spurs, fangs and whiskers.
  function horn(parent:T.Object3D,mat:T.Material,r:number,points:number[][]){
    const curve=new T.CatmullRomCurve3(points.map(([x,y,z])=>new V(x,y,z)));
    const geo=new T.TubeGeometry(curve,14,r,8,false);
    const attr=geo.attributes.position;
    for(let i=0;i<attr.count;i++){
      const u=Math.floor(i/9)/14;
      const p=new V().fromBufferAttribute(attr,i).lerp(curve.getPointAt(u),pow(u,.78));
      attr.setXYZ(i,p.x,p.y,p.z);
    }
    geo.computeVertexNormals();parent.add(new T.Mesh(geo,mat));
  }
  oval(head,dusk,0,0,0,1.45,1.1,1.12);
  oval(head,violet,.72,.23,0,1.28,.71,.87,-.28);
  oval(head,coal,1.68,-.36,0,1.31,.21,.62);
  oval(head,dusk,1.97,-.05,0,1.08,.45,.73);
  oval(head,violet,2.72,.08,0,.55,.42,.72,.15);
  oval(jaw,dusk,1.58,-.64,0,1.51,.28,.64,.02);
  oval(jaw,silver,1.72,-.81,0,1.24,.13,.47,.06);
  oval(jaw,fire,1.78,-.43,0,1.07,.09,.5);
  horn(jaw,violet,.24,[[1.6,-.75,0],[1.18,-1.25,0],[.3,-1.72,0]]);
  const eyes:T.Mesh[]=[];
  for(const side of [-1,1]){
    const s=side;
    horn(head,bone,.32,[[-.25,.76,.58*s],[-1.1,1.65,.88*s],[-2.28,1.8,1.16*s],[-3.14,2.44,1.02*s]]);
    horn(head,silver,.17,[[-1,1.55,.83*s],[-1.4,2.1,.99*s],[-1.48,2.55,.86*s]]);
    for(let i=0;i<6;i++){
      const y=.8-i*.29;
      horn(head,i%2? violet:silver,.29,[[.14,y,s*.86],[-.92,y+.42,s*1.15],[-2.45+.16*i,y+.86-i*.13,s*1.52]]);
    }
    oval(head,violet,.1,-.3,s*.87,.86,.4,.28,.38);
    oval(head,coal,.84,.33,.86*s,.55,.33,.19,-.32);
    eyes.push(oval(head,fire,.88,.34,1.01*s,.365,.165,.085,-.34));
    eyes.push(oval(head,white,.99,.35,1.086*s,.067,.13,.035));
    oval(head,silver,.69,.64,.91*s,.9,.16,.2,-.35);
    oval(head,coal,2.92,.24,.53*s,.2,.105,.1,.37);
    for(let i=0;i<5;i++){
      const x=1.34+.35*i;
      horn(head,bone,.11,[[x,-.25,s*.52],[x-.03,-.45,s*.54],[x-.13,i===4?-.92:-.66,s*.5]]);
    }
    horn(head,silver,.075,[[2.42,-.1,.65*s],[2.04,-.09,1.21*s],[.53,-.97,1.63*s],[-1,-1.42,1.8*s],[-2.3,-1.2,2*s]]);
  }
  for(let i=0;i<4;i++)horn(head,violet,.24,[[.75-i*.35,.74,0],[.1-i*.5,1.38,0],[-.5-i*.61,1.52,0]]);
  const count=76, lanes=9;
  function instances(geo:T.BufferGeometry,mat:T.Material,n:number){
    const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return m;
  }
  const spine=instances(new T.SphereGeometry(1,10,8),dusk,count);
  const scales=instances(new T.OctahedronGeometry(1,1),enamel(0xffffff,.52,.29),count*lanes);
  const crest=instances(new T.ConeGeometry(1,1,7),silver,count);
  const sparks=instances(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial({transparent:true,opacity:.74,blending:T.AdditiveBlending,depthWrite:false}),94);
  for(let i=0;i<count*lanes;i++)scales.setColorAt(i,new T.Color([0x633284,0x9045b4,0x512465,0x402153,0xa582ba,0xb590bd,0x402153,0x512465,0x9045b4][i%lanes]));
  for(let i=0;i<sparks.count;i++)sparks.setColorAt(i,new T.Color([0xffb131,0xff4222,0xff62b8,0xffe99d][i%4]));
  const scratch=new T.Object3D(), tangent=new V(), up=new V(), normal=new V(), basis=new T.Matrix4();
  const path=Array.from({length:count+1},()=>new V());
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let width=0,height=0,last=0,time=0,frame=0,aim=0,look=0;
  function resize(){
    width=innerWidth;height=innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio,width<700?1.5:1,Math.sqrt(1800000/(width*height))));
    renderer.setSize(width,height,false);
    camera.right=width;camera.top=height;camera.updateProjectionMatrix();
  }
  // The near arc clears the face. Scroll blends the orbit into a continuous flight along the page.
  function draw(){
    const box=anchor.getBoundingClientRect();
    const radius=box.width/2, cx=box.left+radius, cy=height-box.top-radius;
    portrait.position.set(cx,cy,0);portrait.scale.setScalar(radius);
    const travel=smooth(scrollY/Math.max(240,height*.55));
    const size=radius*(1-travel*.38);
    const unit=size*.116;
    const phase=time*.62-2.12;
    const side=sin(scrollY*.0038+time*.21);
    const crossing=smooth((side+.34)/.68);
    const margin=width<700?18:Math.max(48,(width-1040)*.36);
    const lane=margin+crossing*(width-2*margin);
    const flyY=height*(.55+.22*sin(time*.63+scrollY*.003));
    look+=(aim-look)*.08;
    for(let i=0;i<=count;i++){
      const u=i/count, a=phase-u*3.86;
      const ripple=sin(3*a-time*1.75)*.115;
      const x=cx+size*(1.37+ripple)*cos(a);
      const y=cy+size*((1.02+ripple)*sin(a)-.13*cos(a)-.075);
      const z=size*(-sin(a)+.16*sin(2*a-time));
      const w=time*2.2-u*8;
      const targetX=lane+size*((1-2*crossing)*.24+.32*sin(w)+.16*sin(w*.62));
      const targetY=flyY+size*(u*3.55-1.3);
      path[i].set(x+(targetX-x)*travel,y+(targetY-y)*travel,z+(size*cos(w)-z)*travel);
    }
    for(let i=0;i<count;i++){
      const u=i/count, p=path[i];
      const r=unit*(.75+.22*sin(PI*u*1.45))*(1-pow(u,2.1))+.18;
      tangent.subVectors(p,path[i+1]).normalize();
      normal.set(0,0,1).cross(tangent).normalize();
      up.crossVectors(tangent,normal);
      basis.makeBasis(tangent,normal,up);
      if(i===0){
        head.position.copy(p);head.quaternion.setFromRotationMatrix(basis);
        head.rotateX(.22*sin(time*1.6));head.rotateY(-.28+.15*look);
        head.rotateZ(.14*sin(time*2.6)+.13*look);head.scale.setScalar(unit*1.5);
      }
      scratch.quaternion.setFromRotationMatrix(basis);
      scratch.position.lerpVectors(p,path[i+1],.5);
      const length=p.distanceTo(path[i+1]);
      scratch.scale.set(length*.76+r*.6,r,r);scratch.updateMatrix();spine.setMatrixAt(i,scratch.matrix);
      scratch.position.copy(p).addScaledVector(normal,r*1.28).addScaledVector(tangent,-r*.32);
      scratch.rotateZ(.59);scratch.scale.set(r*.32,r*(1.33+.22*sin(i*1.6)),r*.23);
      scratch.updateMatrix();crest.setMatrixAt(i,scratch.matrix);
      for(let j=0;j<lanes;j++){
        const a=(j+(i%2)*.35)*tau/lanes;
        scratch.position.copy(p).addScaledVector(normal,cos(a)*r).addScaledVector(up,sin(a)*r);
        scratch.quaternion.setFromRotationMatrix(basis);scratch.rotateX(a);scratch.rotateZ(-.19);
        scratch.scale.set(length*.85+r*.23,r*.215,r*.43);
        scratch.updateMatrix();scales.setMatrixAt(i*lanes+j,scratch.matrix);
      }
    }
    const burst=(1-travel*.8)*smooth((cos(phase+1.55)-.73)/.25);
    const blink=.05+.95*smooth((1-cos(time*1.96))/.044);
    eyes.forEach((eye,i)=>{
      eye.scale.y=(i%2 ? .13 : .165)*blink;
      if(i%2) eye.position.x=.97+.055*sin(time*3.4)+.04*look;
    });
    jaw.rotation.z=-.05-.04*sin(time*3)-burst*.39;
    head.updateMatrixWorld();
    sparks.visible=burst>.01;
    if(sparks.visible){
      for(let i=0;i<sparks.count;i++){
        const u=(i*.617+time*1.78)%1, reach=u*burst;
        scratch.position.set(3+reach*5.4,-.86-.75*reach+reach*sin(i*73+time*7),reach*cos(i*29));
        scratch.position.applyMatrix4(head.matrixWorld);
        scratch.scale.setScalar(unit*burst*(1-u)*(.22+.42*(i%3)));
        scratch.updateMatrix();sparks.setMatrixAt(i,scratch.matrix);
      }
    }
    for(const m of [spine,scales,crest,sparks])m.instanceMatrix.needsUpdate=true;
    canvas.style.opacity=String(1-travel*((width<700 ? .48 : .18)+4*crossing*(1-crossing)*(width<700 ? .37 : .59)));
    renderer.render(scene,camera);
  }
  function tick(now:number){
    if(!document.hidden && !reduced.matches && now-last>=1000/40){
      time+=Math.min(.06,(now-last)/1000);last=now;draw();
    }
    if(!reduced.matches)frame=requestAnimationFrame(tick);
  }
  function motion(){cancelAnimationFrame(frame);canvas.hidden=reduced.matches;if(!reduced.matches)frame=requestAnimationFrame(tick);}
  function pointer(e:PointerEvent){aim=e.clientY/height*2-1;}
  document.body.appendChild(canvas);resize();motion();
  window.addEventListener('resize',resize);window.addEventListener('pointermove',pointer);
  reduced.addEventListener('change',motion);
  return ()=>{
    cancelAnimationFrame(frame);canvas.remove();
    reduced.removeEventListener('change',motion);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',pointer);
    scene.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();m.material.dispose();if(m instanceof T.InstancedMesh)m.dispose();}});
    renderer.dispose();
  };
}
