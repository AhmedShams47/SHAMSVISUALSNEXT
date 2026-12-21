import * as T from 'three';

const V = T.Vector3;
const {sin,cos,PI,pow} = Math;
const tau = 2 * PI;
const clamp = (v:number) => Math.min(1,Math.max(0,v));
const smooth = (v:number) => clamp(v)**2 * (3-2*clamp(v));

export function mountDragon() {
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl) return;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  canvas.className='dragon-flight';
  canvas.setAttribute('aria-hidden','true');
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(0,1,1,0,1,3000);
  camera.position.z=1400;
  // Traced in 240 x 300 image coordinates. The mesh and photo share a parent,
  // including responsive resizing, camera zoom and pointer parallax.
  const contours:Record<string,number[][]>={
    dragon:[[24,300],[27,252],[37,226],[25,222],[37,169],[43,148],[54,138],[85,128],[94,122],[93,113],[86,99],[76,94],[69,79],[73,75],[67,54],[70,35],[88,21],[115,15],[135,18],[142,27],[139,56],[144,70],[148,76],[142,84],[142,112],[139,119],[147,126],[181,134],[194,143],[219,217],[210,220],[212,239],[205,259],[195,268],[182,267],[188,300]],
    gallery:[[105,300],[90,259],[91,231],[101,188],[109,175],[121,168],[151,158],[151,153],[143,151],[142,145],[140,138],[134,133],[137,128],[134,123],[140,120],[142,112],[145,105],[152,99],[166,92],[182,90],[194,92],[209,96],[216,106],[210,120],[196,139],[187,145],[188,151],[222,167],[231,175],[240,195],[240,300]]
  };
  const occluders:Record<string,T.Mesh>={};
  const depthOnly=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
  for(const kind of ['portrait','signature','dragon','gallery']){
    const outline=contours[kind];
    const shape=outline ? new T.ShapeGeometry(new T.Shape(outline.map(([x,y])=>new T.Vector2(x/240-.5,.5-y/300)))) : new T.CircleGeometry(.5,96);
    const mesh=new T.Mesh(shape,depthOnly);
    mesh.renderOrder=-10;mesh.visible=false;occluders[kind]=mesh;scene.add(mesh);
  }
  const shine=(c:number,power:number,x:number,y:number,z:number)=>{
    const light=new T.DirectionalLight(c,power);
    light.position.set(x,y,z); scene.add(light);
  };
  scene.add(new T.HemisphereLight(0xfce3ff,0x553883,1.15));
  shine(0xffe9da,2.35,-3,6,4);
  shine(0xff9349,3.8,2,-2,-1);
  shine(0xbd9cff,3.9,2,2,-3);
  // Mottled patina breaks up the smooth highlights on the horns and scutes.
  const grain=new Uint8Array(128*128);
  let seed=1927;
  for(let i=0;i<grain.length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    grain[i]=Math.min(255,Math.max(0,158+52*sin(i*.27)*cos((i>>7)*.32)+85*(seed/4294967296-.5)));
  }
  const bronze=new T.DataTexture(grain,128,128,T.RedFormat);
  bronze.wrapS=bronze.wrapT=T.RepeatWrapping;
  bronze.minFilter=T.LinearMipmapLinearFilter;bronze.magFilter=T.LinearFilter;
  bronze.generateMipmaps=true;bronze.needsUpdate=true;
  const enamel=(color:number,metalness=.43,roughness=.41)=>new T.MeshStandardMaterial({
    color,metalness,roughness,bumpMap:bronze,bumpScale:.055
  });
  const dusk=enamel(0x251033), violet=enamel(0x572332), silver=enamel(0xbf894d), bone=enamel(0xe7c381), coal=enamel(0x100617);
  const fire=new T.MeshBasicMaterial({color:0xff5d18});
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
  oval(head,dusk,2.65,.04,0,.63,.33,.72,.12);
  for(const side of [-1,1]){
    oval(head,violet,2.75,.18,.45*side,.45,.22,.33,.12);
    horn(head,silver,.088,[[2.97,.24,side*.53],[2.68,.4,side*.66],[2.11,.4,side*.62]]);
    for(let i=0;i<4;i++)oval(head,i%2?dusk:violet,1.28+i*.33,-.024,.68*side,.28,.19,.11,-.46);
  }
  oval(jaw,dusk,1.58,-.64,0,1.51,.28,.64,.02);
  oval(jaw,silver,1.72,-.81,0,1.24,.13,.47,.06);
  oval(jaw,enamel(0x8a2525),1.78,-.43,0,1.07,.09,.5);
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
  // Branching antlers, layered cheek armour and a tapered whisker fan.
  for (const s of [-1,1]){
    horn(head,bone,.14,[[-1.85,1.79,s*1.08],[-2.1,2.3,s*1.28],[-2.65,2.72,s*1.25]]);
    horn(head,silver,.13,[[2.08,.29,s*.5],[2.45,.63,s*.56],[2.51,.8,s*.54]]);
    for(let j=0;j<9;j++){
      const k=j/9;
      horn(head,j%3===0?silver:dusk,.15,[[.17,.38-k*.86,s],[-.85,.57-k*.77,s*1.24],[-1.6,.29-k,s*1.32],[-2.78-k,1.2-2*k,s*1.56]]);
    }
    for(let j=0;j<5;j++)horn(jaw,j===0?bone:violet,.087,[[1.9,-.7,.33*s],[1.51,-1-j*.09,.42*s],[.48,-1.15-j*.14,.6*s],[-.64-j*.14,-1.23-j*.18,.66*s]]);
    oval(head,dusk,1.98,.12,s*.56,.64,.15,.19,-.21);
    oval(head,silver,1.49,.27,s*.5,.45,.09,.19,-.27);
  }
  const count=94, lanes=11;
  const limbs=[16,57].flatMap(index=>[-1,1].map(side=>{
    const leg=new T.Group(),foot=new T.Group();
    scene.add(leg);leg.add(foot);
    horn(leg,violet,.44,[[0,0,0],[-.46,-.68,.38],[-.74,-1.33,.59]]);
    oval(leg,dusk,-.62,-1.12,.51,.41,.54,.39,-.49);
    foot.position.set(-.64,-1.18,.55);
    horn(foot,violet,.33,[[0,0,0],[.58,-.4,.11],[1.35,-.61,.21]]);
    oval(foot,dusk,1.21,-.62,.19,.45,.25,.37);
    for(let j=-1;j<=1;j++){
      horn(foot,silver,.145,[[1.27,-.59,.17+j*.18],[1.78,-.74,.12+j*.42],[1.86,-1.14,.09+j*.52]]);
    }
    return {index,side,leg,foot};
  }));
  function instances(geo:T.BufferGeometry,mat:T.Material,n:number){
    const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return m;
  }
  const spine=instances(new T.SphereGeometry(1,10,8),dusk,count);
  // Overlapping pointed scutes with a raised keel and burnished edges.
  const plate=new T.SphereGeometry(1,8,5);
  const pos=plate.attributes.position;
  const tint=[];
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
    pos.setXYZ(i,x,y+.38*(1-Math.abs(z))-.24*x,z*(.86+.42*x));
    const c=x<-.64 ? new T.Color(0xe6ab6e) : new T.Color(.68+Math.abs(z)*.15,.58,.75);
    tint.push(c.r,c.g,c.b);
  }
  plate.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  plate.computeVertexNormals();
  const armour=enamel(0xffffff,.38,.34);armour.vertexColors=true;
  const scales=instances(plate,armour,count*lanes);
  const crest=instances(new T.ConeGeometry(1,1,7),silver,count);
  const mane=instances(new T.ConeGeometry(1,1,6),violet,count*2);
  // Advect two layers of noise along the jaw so the plume has a hot core
  // and a feathered edge, even when projected onto a small phone screen.
  const flame=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    uniforms:{clock:{value:0},heat:{value:0}},
    transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
    `,
    fragmentShader:`
      varying vec2 st;
      uniform float clock,heat;
      float hash(vec2 p){return fract(sin(dot(p,vec2(17.2,76.9)))*16513.63);}
      float noise(vec2 p){
        vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
        return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),
                   mix(hash(a+vec2(0,1)),hash(a+vec2(1)),b.x),b.y);
      }
      void main(){
        float x=st.x;
        vec2 p=vec2(x*5.-clock*8.,st.y*8.);
        float n=noise(p)*.55+noise(p*2.41)*.3+noise(p*5.2)*.15;
        float y=abs(st.y-.5+(n-.5)*(.12+x*.53)+sin(x*8.-clock*6.)*x*.055);
        float plume=1.-smoothstep(.01,.1+.32*x,y);
        float f=clamp(plume*(1.-x*.89)+(n-.55)*.67,0.,1.);
        vec3 color=mix(vec3(1.,.08,.012),vec3(1.,.6,.12),smoothstep(.16,.6,f));
        color=mix(color,vec3(1.,.98,.75),smoothstep(.62,.9,f));
        gl_FragColor=vec4(color,heat*smoothstep(.06,.57,f)*(1.-smoothstep(.58,1.,x))*smoothstep(0.,.12,x)*plume);
      }
    `
  }));
  head.add(flame);
  const sparks=instances(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial({transparent:true,opacity:.74,blending:T.AdditiveBlending,depthWrite:false}),94);
  const palette=[0x401825,0x9c5030,0x6f3443,0x582437,0x996041,0xd4a862,0xdbad68,0x996041,0x582437,0x6f3443,0x9c5030];
  for(let i=0;i<count*lanes;i++){
    const tone=new T.Color(palette[i%lanes]);
    scales.setColorAt(i,tone.multiplyScalar(.76+.4*(.5+.5*sin(i*372.31))));
  }
  for(let i=0;i<sparks.count;i++)sparks.setColorAt(i,new T.Color([0xffb131,0xff4222,0xff62b8,0xffe99d][i%4]));
  const scratch=new T.Object3D(), tangent=new V(), up=new V(), normal=new V(), basis=new T.Matrix4(),turn=new T.Matrix4();
  const path=Array.from({length:count+1},()=>new V());
  let anchor:HTMLElement|null=null;
  let width=0,height=0,last=0,time=0,frame=0,aim=0,look=0,opacity=0;
  const observer=new ResizeObserver(resize);
  let size=0,cx=0,cy=0;
  function resize(){
    if(!anchor)return;
    const kind=anchor.dataset.flight!;
    const w=anchor.clientWidth,h=anchor.clientHeight;
    const full=!!contours[kind];
    width=Math.ceil(w*(full?1.25:2.08));height=Math.ceil(h*(full?1:2.1));
    renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(1580000/(width*height))));
    renderer.setSize(width,height);
    camera.right=width;camera.top=height;camera.updateProjectionMatrix();
    for(const [key,mesh] of Object.entries(occluders)){
      mesh.visible=key===kind;
      mesh.position.set(width/2,height/2,0);mesh.scale.set(w,h,1);
    }
    size=kind==='gallery'?w*.25:kind==='dragon'?w*.411:w*.68;
    cx=width/2+(kind==='gallery'?w*.208:0);
    cy=height/2+h*(kind==='gallery'?-.087:kind==='dragon'? .023:-.172);
  }
  // A continuous horizontal helix around the neck. The world vertical
  // stabilizes the spine even when the head travels directly toward us.
  const vertical=new V(0,1,0);
  function draw(){
    if(!anchor || !size)return;
    const kind=anchor.dataset.flight!;
    const hero=!!contours[kind];
    const unit=Math.min(19,size*(hero ? .068 : .081));
    const phase=time*.475-.91;
    look+=(aim-look)*.08;
    for(let i=0;i<=count;i++){
      const u=i/count;
      const a=phase-u*4.46;
      const angle=a+.105*sin(1.8*a+.32*time);
      const depth=cos(angle);
      const wave=sin(2.45*a-time*.94);
      const reach=1+.024*wave+.019*sin(a*2+.65*time);
      const x=sin(angle)*reach;
      const y=-(hero ? .34 : .41)*depth+.095*wave*depth+.155*x*sin(time*.46)
        +.042*sin(3.6*a-time*.73)*depth;
      path[i].set(cx+size*x*(1+depth*.045),cy+size*y,size*depth*.87);
    }
    for(let i=0;i<count;i++){
      const u=i/count, p=path[i];
      const r=unit*(.8+.25*sin(PI*u*1.45))*(1-pow(u,2.1))*(1+.16*p.z/size)+.12;
      tangent.subVectors(p,path[i+1]).normalize();
      up.crossVectors(tangent,vertical).normalize();
      normal.crossVectors(up,tangent).normalize();
      basis.makeBasis(tangent,normal,up);
      // Bank the back toward the outside of the turn and roll as the head dives.
      const bank=.19*sin(time*1.13-u*5.3)+.15*sin(time*.51-u*3.7);
      basis.multiply(turn.makeRotationX(bank));
      normal.setFromMatrixColumn(basis,1);up.setFromMatrixColumn(basis,2);
      for(const {index,side,leg,foot} of limbs){
        if(i!==index)continue;
        leg.position.copy(p).addScaledVector(up,r*side*.68);
        leg.quaternion.setFromRotationMatrix(basis);
        leg.rotateX(.37*sin(time*1.44+side+index));
        leg.rotateZ(-.54+.36*sin(time*1.63+index*.23+side));
        leg.scale.set(r,r,side*r);foot.rotation.z=.45*cos(time*1.63+index*.23+side);
      }
      if(i===0){
        head.position.copy(p);head.quaternion.setFromRotationMatrix(basis);
        head.rotateX(.22*sin(time*1.6));head.rotateY(-.28+.15*look);
        head.rotateZ(.14*sin(time*2.6)+.13*look);head.scale.setScalar(unit*(1.41+.18*p.z/size));
      }
      scratch.quaternion.setFromRotationMatrix(basis);
      scratch.position.lerpVectors(p,path[i+1],.5);
      const length=p.distanceTo(path[i+1]);
      scratch.scale.set(length*.76+r*.6,r,r);scratch.updateMatrix();spine.setMatrixAt(i,scratch.matrix);
      scratch.position.copy(p).addScaledVector(normal,r*1.28).addScaledVector(tangent,-r*.32);
      scratch.rotateZ(.85);scratch.scale.set(r*.33,r*(1.16+.43*sin(i*1.6)),r*.21);
      scratch.updateMatrix();crest.setMatrixAt(i,scratch.matrix);
      for(let j=0;j<2;j++){
        scratch.position.copy(p).addScaledVector(normal,r*1.16).addScaledVector(up,r*(j-.5)*.98).addScaledVector(tangent,-r*.57);
        scratch.quaternion.setFromRotationMatrix(basis);
        scratch.rotateX((j-.5)*1.2);scratch.rotateZ(1.03+.13*sin(time*3-i*.23));
        scratch.scale.set(.22*r,(1.27+.48*cos(i*2.1)+1.3*pow(1-u,9))*r,.18*r);
        scratch.updateMatrix();mane.setMatrixAt(i*2+j,scratch.matrix);
      }
      for(let j=0;j<lanes;j++){
        const a=(j+(i%2)*.35)*tau/lanes;
        scratch.position.copy(p).addScaledVector(normal,cos(a)*r).addScaledVector(up,sin(a)*r);
        scratch.quaternion.setFromRotationMatrix(basis);scratch.rotateX(a);scratch.rotateZ(-.19);
        scratch.scale.set(length*.84+r*.27,r*.19,r*.407);
        scratch.updateMatrix();scales.setMatrixAt(i*lanes+j,scratch.matrix);
      }
    }
    const burst=kind==='portrait' ? smooth((cos(phase+.15)-.925)/.066) : 0;
    const blink=.05+.95*smooth((1-cos(time*1.96))/.044);
    eyes.forEach((eye,i)=>{
      eye.scale.y=(i%2 ? .13 : .165)*blink;
      if(i%2) eye.position.x=.97+.055*sin(time*3.4)+.04*look;
    });
    jaw.rotation.z=-.05-.04*sin(time*3)-burst*.39;
    head.updateMatrixWorld();
    flame.visible=sparks.visible=burst>.01;
    flame.material.uniforms.clock.value=time;
    flame.material.uniforms.heat.value=burst;
    flame.position.set(2.34+2.3*burst,-.62-.42*burst,0);
    flame.rotation.z=.08;
    flame.scale.set(4.6*burst,2.55*burst,1);
    if(sparks.visible){
      for(let i=0;i<sparks.count;i++){
        const u=(i*.617+time*1.78)%1, reach=u*burst;
        scratch.position.set(3+reach*4.8,-.86+.12*reach+reach*sin(i*73+time*7),reach*cos(i*29));
        scratch.position.applyMatrix4(head.matrixWorld);
        scratch.scale.setScalar(unit*burst*(1-u)*(.025+.038*(i%3)));
        scratch.updateMatrix();sparks.setMatrixAt(i,scratch.matrix);
      }
    }
    for(const m of [spine,scales,crest,mane,sparks])m.instanceMatrix.needsUpdate=true;
    opacity=Math.min(1,opacity+.065);
    canvas.style.opacity=String(smooth(opacity)*(hero ? .94 : 1));
    renderer.render(scene,camera);
  }
  function tick(now:number){
    if(!anchor)return;
    if(!document.hidden && now-last>=1000/40){
      time+=Math.min(.07,(now-last)/1000);last=now;draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function focus(next:HTMLElement|null){
    if(anchor===next)return;
    cancelAnimationFrame(frame);observer.disconnect();canvas.remove();
    anchor=next;opacity=0;canvas.style.opacity='0';
    if(!anchor)return;
    anchor.appendChild(canvas);observer.observe(anchor);resize();
    last=performance.now();frame=requestAnimationFrame(tick);
  }
  function pointer(e:PointerEvent){aim=e.clientY/innerHeight*2-1;}
  window.addEventListener('pointermove',pointer);
  return {focus,dispose(){
    focus(null);window.removeEventListener('pointermove',pointer);
    scene.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();m.material.dispose();if(m instanceof T.InstancedMesh)m.dispose();}});
    bronze.dispose();renderer.dispose();
  }};
}
