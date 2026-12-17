/* Campus 3D isométrico de Tecnoparque Nodo Medellín · SENA — three.js r149
   Plaza central (SENNOVA, 4 líneas programáticas) + anillo de 8 pabellones (líneas tecnológicas)
   + un camino que lleva al Proceso de acompañamiento, la Ruta del proyecto, los Beneficios y la
   puerta de cierre. Cámara ortográfica en ángulo isométrico fijo: solo se desplaza y hace zoom
   entre puntos del campus (no "vuela" por el espacio como un universo). */
(function(){
'use strict';
const T=THREE;
// 8 líneas tecnológicas (pabellones del anillo)
const LC=[0x2F8FD8,0x39C1D6,0x8BC34A,0x6639B6,0xD2572D,0x00AD00,0x932A2A,0xC9A227];
const LS=['DISEÑO DE PRODUCTOS','PRODUCCIÓN Y TRANSFORMACIÓN','MATERIALES Y BIOTECNOLOGÍA',"TIC'S E INTELIGENCIA ARTIFICIAL",'USUARIO, COMERC. Y LOGÍSTICA','SENA SE TRANSFORMA','SOCIEDAD, CULTURA Y PEDAGOGÍA','ECONOMÍA POPULAR Y CAMPESINA'];
const SC=[4,4,5,8,0,0,0,0];
// 4 líneas programáticas (alas de la plaza)
const TN=['TECNOACADEMIA','SERV. TECNOLÓGICOS','INV. SENNOVA','FOMENTO & MODERN.'];
const TC=[0x00AD00,0x07A19E,0x503679,0xD2572D];
const V=(x,y,z)=>new T.Vector3(x,y,z);
const bright=(c,k)=>new T.Color(c).lerp(new T.Color(0xffffff),k==null?.4:k);
const hex=(c,k)=>'#'+bright(c,k).getHexString();
const pad2=n=>String(n).padStart(2,'0');
/* ---------- geografía del campus ---------- */
const PR=34;                                      // radio del anillo de pabellones
const AN=i=>Math.PI/8+i*Math.PI/4;                 // desfasado 22.5° para no chocar con el camino
const PZ=i=>V(Math.cos(AN(i))*PR,0,Math.sin(AN(i))*PR);
const Z0=-(PR+16);
const WP=i=>V(0,0,Z0-i*16);                        // 6 paradas del Proceso de acompañamiento
const ROAD_MID=V(0,0,(WP(0).z+WP(5).z)/2);
const RUTA_P=V(0,0,Z0-6*16-22);
const BEN_P=V(0,0,RUTA_P.z-42);
const GATE_P=V(0,0,BEN_P.z-30);
let R,scene,cam,canvas,W=1,H=1,T0=0,ready=false,paused=false;
const upd=[],P={focus:-1,sel:[0,0,0,0,0,0,0,0],hl:null,net:0,enf:0,step:0,prac:0,row:0};
const pointer={x:0,y:0};
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
/* ---------- utilidades ---------- */
const GLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
function mat(c,ei,o){o=o||{};return new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:ei==null?.3:ei,roughness:.55,metalness:.15,transparent:o.op!=null,opacity:o.op==null?1:o.op,side:o.side||T.FrontSide})}
function glow(c,s,op){const sp=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:op==null?.8:op}));sp.scale.set(s,s,1);return sp}
function label(txt,o){o=o||{};const w=o.w||512,h=o.h||128,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');let fs=o.fs||64;const f=()=>(o.weight||800)+' '+fs+'px '+(o.font||'Bricolage')+', sans-serif';x.font=f();while(x.measureText(txt).width>w-30&&fs>14){fs-=4;x.font=f()}
 x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.color||'#F4F6FA';if(o.glow){x.shadowColor=o.glow;x.shadowBlur=22}x.fillText(txt,w/2,h/2);const t=new T.CanvasTexture(c);t.anisotropy=4;
 const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:o.op==null?1:o.op}));const sz=o.size||1.2;s.scale.set(sz*w/h,sz,1);return s}
function edges(mesh,c,op){const e=new T.LineSegments(new T.EdgesGeometry(mesh.geometry),new T.LineBasicMaterial({color:c,transparent:true,opacity:op==null?.9:op}));mesh.add(e);return e}
function slab(w,d,h,c,o){const b=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c,o));b.position.y=h/2;b.castShadow=false;return b}
function pathStrip(a,b,w,c){const len=a.distanceTo(b);const mid=a.clone().lerp(b,.5);const ang=Math.atan2(b.x-a.x,b.z-a.z);const pl=new T.Mesh(new T.BoxGeometry(w,.04,len),mat(c==null?0xdcd3bd:c,.1,{op:.92}));pl.rotation.y=ang;pl.position.copy(mid);pl.position.y=.02;return pl}
/* ---------- entorno (campus de día) ---------- */
function env(){
 scene.background=new T.Color(0xBFE6D8);scene.fog=new T.Fog(0xBFE6D8,170,440);
 scene.add(new T.AmbientLight(0xdff5e8,1.05));const sun=new T.DirectionalLight(0xfff6da,1.05);sun.position.set(70,110,50);scene.add(sun);
 const N=700,pos=new Float32Array(N*3),col=new Float32Array(N*3),r=rng(7);
 for(let i=0;i<N;i++){pos[i*3]=(r()-.5)*360;pos[i*3+1]=1+r()*20;pos[i*3+2]=(r()-.5)*420-90;const c=bright(LC[(r()*8)|0],.65);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
 const pts=new T.Points(g,new T.PointsMaterial({size:1.1,map:GLOW,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.5}));scene.add(pts);
 upd.push((dt,t)=>{pts.rotation.y=t*.008;pts.position.y=Math.sin(t*.2)*.3});
}
/* ---------- terreno y caminos ---------- */
function buildGround(){
 const ground=new T.Mesh(new T.CircleGeometry(300,48),mat(0x3f8a4f,.08));ground.rotation.x=-Math.PI/2;ground.position.y=-.03;scene.add(ground);
 const plaza=new T.Mesh(new T.CircleGeometry(13,40),mat(0xd9d1b8,.08));plaza.rotation.x=-Math.PI/2;plaza.position.y=.01;scene.add(plaza);
 for(let i=0;i<8;i++){const lot=new T.Mesh(new T.CircleGeometry(6.6,30),new T.MeshBasicMaterial({color:LC[i],transparent:true,opacity:.2}));lot.rotation.x=-Math.PI/2;lot.position.copy(PZ(i));lot.position.y=.015;scene.add(lot);
  scene.add(pathStrip(V(0,0,0),PZ(i),3.6));}
 scene.add(pathStrip(V(0,0,-(PR-3)),GATE_P,5.2));
 // zonas de las estaciones (discos tenues)
 [[ROAD_MID,0x7138B8],[RUTA_P,0xD2572D],[BEN_P,0x00AD00]].forEach(z=>{const d=new T.Mesh(new T.CircleGeometry(16,30),new T.MeshBasicMaterial({color:z[1],transparent:true,opacity:.07}));d.rotation.x=-Math.PI/2;d.position.copy(z[0]);d.position.y=.012;scene.add(d)});
 // árboles decorativos
 const r=rng(42);
 for(let i=0;i<34;i++){const a=r()*Math.PI*2,rad=20+r()*230;const x=Math.cos(a)*rad,z=Math.sin(a)*rad;
  if(Math.abs(x)<7&&z<-(PR-10))continue; // deja libre el camino central
  if(Math.sqrt(x*x+z*z)<16)continue;
  const tg=new T.Group();tg.position.set(x,0,z);
  const trunk=new T.Mesh(new T.CylinderGeometry(.18,.24,1.6,7),mat(0x6b4a2a,.2));trunk.position.y=.8;tg.add(trunk);
  const top=new T.Mesh(new T.IcosahedronGeometry(1+r()*.5,0),mat(bright(0x1f7a3a,r()*.3),.3));top.position.y=1.9;tg.add(top);
  scene.add(tg)}
}
/* ---------- PLAZA CENTRAL (SENNOVA · 4 líneas programáticas) ---------- */
const hub={};
function buildHub(){const g=new T.Group();scene.add(g);hub.g=g;
 const tower=new T.Mesh(new T.CylinderGeometry(2.6,3.1,7,8),mat(0x0f8a3a,.5));tower.position.y=3.5;g.add(tower);hub.tower=tower;edges(tower,0xffffff,.25);
 const roof=new T.Mesh(new T.ConeGeometry(3.5,3,8),mat(bright(0x0f8a3a,.3),.4));roof.position.y=7+1.5;g.add(roof);
 const spire=new T.Mesh(new T.CylinderGeometry(.12,.14,2.4,8),mat(0xffffff,.4));spire.position.y=7+3+1.2;g.add(spire);
 const beacon=new T.Mesh(new T.SphereGeometry(.24,12,12),mat(0xffffff,1.3));beacon.position.y=7+3+2.5;g.add(beacon);g.add((()=>{const s=glow(0x9fffc8,3,.7);s.position.y=7+3+2.5;return s})());hub.beacon=beacon;
 const t1=label('TECNOPARQUE',{size:2.4,color:'#ffffff',glow:'#3ddc84',w:900,h:200,fs:110});t1.position.set(0,7+5.6,0);g.add(t1);
 const t2=label('NODO MEDELLÍN · SENA',{size:.85,color:'#D6E1F4',font:'Inter',weight:700,w:800,h:90,fs:38});t2.position.set(0,7+4.3,0);g.add(t2);
 const WDIR=[V(1,0,.15),V(.15,0,1),V(-1,0,.15),V(.15,0,-1)];
 hub.wings=TN.map((n,i)=>{const dir=WDIR[i].clone().normalize(),c=TC[i],cb=bright(c,.3);const wg=new T.Group();wg.position.copy(dir.clone().multiplyScalar(5.8));wg.rotation.y=Math.atan2(dir.x,dir.z);g.add(wg);
  const body=new T.Mesh(new T.BoxGeometry(3.2,2.8,2.4),mat(c,.35));body.position.y=1.4;wg.add(body);edges(body,0xffffff,.3);
  const rf=new T.Mesh(new T.ConeGeometry(2.1,1.6,4),mat(cb,.4));rf.rotation.y=Math.PI/4;rf.position.y=2.8+.8;wg.add(rf);
  const flag=new T.Mesh(new T.PlaneGeometry(.9,.6),mat(c,.55,{op:.95,side:T.DoubleSide}));flag.position.set(0,2.8+1.7,1.1);wg.add(flag);
  const lb=label(n,{size:1,color:hex(c,.55),glow:hex(c,.2),font:'Inter',weight:700,w:620,h:120,fs:36});lb.position.set(0,4.6,0);wg.add(lb);
  return{g:wg,flag:flag,s:1}});
 hub.pulses=[0,1,2].map(i=>{const m=new T.Mesh(new T.RingGeometry(3.6,3.85,48),new T.MeshBasicMaterial({color:0x8fffc0,transparent:true,opacity:0,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;g.add(m);return{m:m,k:i/3}});
 hub.beams=[...Array(8)].map((_,i)=>{const p=PZ(i);const l=new T.Line(new T.BufferGeometry().setFromPoints([V(0,.08,0),V(p.x,.08,p.z)]),new T.LineBasicMaterial({color:bright(LC[i],.3),transparent:true,opacity:0}));scene.add(l);
  const pk=[0,1].map(()=>{const s=new T.Mesh(new T.SphereGeometry(.4,10,10),new T.MeshBasicMaterial({color:bright(LC[i],.6),transparent:true,opacity:0}));scene.add(s);return s});return{l:l,pk:pk,p:p}});
 upd.push((dt,t)=>{
  tower.rotation.y=t*.05;beacon.material.emissiveIntensity=1+Math.sin(t*3)*.7;
  hub.wings.forEach((w,i)=>{w.flag.rotation.y=Math.sin(t*2+i)*.45});
  hub.pulses.forEach(p=>{p.k=(p.k+dt*.18)%1;p.m.scale.setScalar(1+p.k*7);p.m.material.opacity=(1-p.k)*.4});
  const net=P.net||(P.row?1:0);
  hub.beams.forEach((b,i)=>{const on=net*(P.hl?(P.hl[i]?1:.2):1);b.l.material.opacity=lerp(b.l.material.opacity,on*.55,.1);
   b.pk.forEach((s,j)=>{const k=(t*.25+j*.5+i*.13)%1;s.position.lerpVectors(V(0,.1,0),V(b.p.x,.1,b.p.z),k);s.material.opacity=on>.3?.95*on:0;s.scale.setScalar(.55+Math.sin(k*Math.PI))})})
 })}
/* ---------- PABELLONES (8 líneas tecnológicas) ---------- */
const pavs=[];
function buildPavilion(i){const c=LC[i],cb=bright(c,.3),g=new T.Group(),m=new T.Group();g.add(m);g.position.copy(PZ(i));
 m.rotation.y=Math.atan2(-PZ(i).x,-PZ(i).z);
 const r=rng(100+i);const o={g:g,m:m,i:i,anim:null,sats:[],sc:1};
 const halo=new T.Mesh(new T.CircleGeometry(6.2,32),new T.MeshBasicMaterial({color:cb,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false}));halo.rotation.x=-Math.PI/2;halo.position.y=.05;g.add(halo);o.halo=halo;
 if(i===0){ // Diseño de Productos: taller con impresora 3D
  const body=slab(5,4,3.6,bright(c,.08));m.add(body);const roof=new T.Mesh(new T.ConeGeometry(3.6,2.1,4),mat(bright(c,.3),.4));roof.rotation.y=Math.PI/4;roof.position.y=3.6+1.05;m.add(roof);
  const silo=new T.Mesh(new T.CylinderGeometry(1.1,1.2,5,20),mat(cb,.35));silo.position.set(3.4,2.5,0);m.add(silo);
  const layers=[...Array(5)].map((_,k)=>{const d=new T.Mesh(new T.CylinderGeometry(1.25-k*.1,1.25-k*.1,.32,20),mat(k%2?cb:c,.55));d.position.set(3.4,.6+k*.42,0);m.add(d);return d});
  const arm=new T.Mesh(new T.BoxGeometry(.2,.2,2.6),mat(0xffffff,.5));arm.position.set(3.4,5.3,0);m.add(arm);
  o.anim=(dt,t)=>{const k=(t*.15)%1,n=Math.floor(k*5);layers.forEach((l,j)=>{l.scale.y=lerp(l.scale.y,j<=n?1:.06,.15)});arm.rotation.y=t*.6};
 }else if(i===1){ // Producción y Transformación: fábrica con chimeneas
  const body=slab(6.4,4.6,3.2,bright(c,.08));m.add(body);const roof=slab(6.6,4.8,.3,bright(c,.3));roof.position.y=3.2+.15;m.add(roof);
  const ch=[-2,-.6].map(x=>{const c1=new T.Mesh(new T.CylinderGeometry(.5,.55,3.4,12),mat(cb,.35));c1.position.set(x,3.2+1.7,1.2);m.add(c1);return c1});
  const smoke=[0,1,2,3].map(k=>{const s=glow(0xffffff,1.3,.45);m.add(s);return s});
  const ant=new T.Mesh(new T.BoxGeometry(.15,2,.15),mat(0xffffff,.5));ant.position.set(2.6,3.2+1,-1);m.add(ant);
  const led=new T.Mesh(new T.SphereGeometry(.18,8,8),mat(0xff5555,1.3));led.position.set(2.6,3.2+2,-1);m.add(led);
  o.anim=(dt,t)=>{smoke.forEach((s,k)=>{const k2=(t*.22+k*.25)%1;s.position.set(-1.3,3.2+3.4+k2*5.2,1.2);s.material.opacity=(1-k2)*.45;s.scale.setScalar(1+k2*2.6)});led.material.emissiveIntensity=1+Math.sin(t*5)*.8};
 }else if(i===2){ // Materiales y Biotecnología: invernadero + ADN
  const dome=new T.Mesh(new T.SphereGeometry(3,22,14,0,Math.PI*2,0,Math.PI/2),mat(c,.3,{op:.45,side:T.DoubleSide}));m.add(dome);
  const domeW=new T.LineSegments(new T.WireframeGeometry(new T.SphereGeometry(3.05,12,8,0,Math.PI*2,0,Math.PI/2)),new T.LineBasicMaterial({color:cb,transparent:true,opacity:.5}));m.add(domeW);
  const base=new T.Mesh(new T.CylinderGeometry(3.1,3.3,.5,24),mat(bright(c,-.1),.3));m.add(base);
  const N=16,s1=[],s2=[];for(let k=0;k<N;k++){const a=k/N*Math.PI*3,y=k*.32;s1.push(V(Math.cos(a)*.7,y,Math.sin(a)*.7));s2.push(V(Math.cos(a+Math.PI)*.7,y,Math.sin(a+Math.PI)*.7))}
  const hx=new T.Group();hx.position.set(4.1,.3,0);m.add(hx);
  hx.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(s1),70,.1,6),mat(c,.5)));hx.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(s2),70,.1,6),mat(cb,.5)));
  o.anim=(dt,t)=>{hx.rotation.y=t*.4;dome.material.opacity=.4+Math.sin(t*.8)*.05};
 }else if(i===3){ // TIC's e IA: centro de datos
  const body=slab(5.6,4,3.4,0x14213D,.4);m.add(body);edges(body,hex(c,.5),.6);
  const racks=[0,1,2].map(k=>{const rk=new T.Mesh(new T.BoxGeometry(.9,2.6,.5),mat(0x0c1424,.4));rk.position.set((k-1)*1.6,1.3+1.7,1.8);m.add(rk);return rk});
  const leds=racks.map(rk=>{const s=new T.Mesh(new T.SphereGeometry(.12,8,8),mat(cb,1.3));s.position.set(rk.position.x,rk.position.y+.9,rk.position.z+.3);m.add(s);return s});
  const dish=new T.Mesh(new T.CylinderGeometry(1,.2,.6,16,1,true,0,Math.PI),mat(cb,.4,{side:T.DoubleSide}));dish.rotation.x=Math.PI/2.4;dish.position.set(0,3.4+1.6,-1.6);m.add(dish);
  o.anim=(dt,t)=>{leds.forEach((s,k)=>{s.material.emissiveIntensity=1+Math.sin(t*4+k*1.6)*.8});dish.rotation.z=t*.3};
 }else if(i===4){ // Usuario, Comercialización y Logística: bodega
  const body=slab(6.4,4.4,3,bright(c,.04));m.add(body);
  const roofHalf=new T.Mesh(new T.CylinderGeometry(2.3,2.3,4.6,16,1,false,0,Math.PI),mat(bright(c,.25),.3));roofHalf.rotation.z=Math.PI/2;roofHalf.rotation.y=Math.PI/2;roofHalf.position.y=3;m.add(roofHalf);
  const dock=slab(2,1.6,1.2,0x333333,.3);dock.position.set(3.6,0,1.6);m.add(dock);
  const crates=[0,1].map(k=>{const b=new T.Mesh(new T.BoxGeometry(.9,.9,.9),mat(bright(c,.3),.5));b.position.set(3.2+k*1,.45,2.6);m.add(b);edges(b,0xffffff,.4);return b});
  o.anim=(dt,t)=>{crates.forEach((b,k)=>{b.position.y=.45+Math.sin(t*1.2+k)*.04})};
 }else if(i===5){ // SENA se Transforma: torre con anillo giratorio
  const body=slab(4.4,4.4,5,bright(c,.08));m.add(body);
  const spire=new T.Mesh(new T.CylinderGeometry(.25,.4,2.6,10),mat(cb,.35));spire.position.y=5+1.3;m.add(spire);
  const rg=new T.Mesh(new T.TorusGeometry(1.4,.16,10,32),mat(0xffffff,1));rg.position.y=5+2.5;m.add(rg);
  const flag=new T.Mesh(new T.PlaneGeometry(1.3,.8),mat(c,.5,{side:T.DoubleSide}));flag.position.set(.9,5+1.6,0);m.add(flag);
  o.anim=(dt,t)=>{rg.rotation.x=t*.9;rg.rotation.z=t*.4;flag.rotation.y=Math.sin(t*2)*.5};
 }else if(i===6){ // Sociedad, Cultura y Pedagogía: auditorio
  const body=slab(5.2,4.4,2.6,bright(c,.06));m.add(body);
  const roof=new T.Mesh(new T.CylinderGeometry(2.8,2.8,4.6,20,1,false,0,Math.PI),mat(bright(c,.25),.3));roof.rotation.z=Math.PI/2;roof.rotation.y=Math.PI/2;roof.position.y=2.6;m.add(roof);
  const pillars=[-1.8,1.8].map(x=>{const p=new T.Mesh(new T.CylinderGeometry(.22,.22,2.6,10),mat(0xffffff,.4));p.position.set(x,1.3,2.3);m.add(p);return p});
  o.anim=(dt,t)=>{m.rotation.y=Math.sin(t*.15)*.015};
 }else{ // Economía Popular y Campesina: granero + cultivo
  const body=slab(4.6,4,2.8,bright(c,.04));m.add(body);const roof=new T.Mesh(new T.ConeGeometry(3.4,1.8,4),mat(bright(c,.25),.3));roof.rotation.y=Math.PI/4;roof.position.y=2.8+.9;m.add(roof);
  const silo=new T.Mesh(new T.CylinderGeometry(.9,.9,3.6,16),mat(0xC9A227,.35));silo.position.set(-3,1.8,0);m.add(silo);
  const silotop=new T.Mesh(new T.ConeGeometry(.95,1,16),mat(0xC9A227,.3));silotop.position.set(-3,3.6+.5,0);m.add(silotop);
  const crops=[...Array(8)].map((_,k)=>{const cn=new T.Mesh(new T.ConeGeometry(.22,.6,6),mat(0x6fae3a,.4));cn.position.set(2.4+((k%4)-1.5)*.6,.3,1.6+Math.floor(k/4)*.7);m.add(cn);return cn});
  o.anim=(dt,t)=>{crops.forEach((cn,k)=>{cn.rotation.z=Math.sin(t*1.4+k)*.15})};
 }
 const lb=label(pad2(i+1)+' · '+LS[i],{size:1.3,color:hex(c,.55),glow:hex(c,.25),w:1100,h:130,fs:56});lb.position.set(0,9.6,0);g.add(lb);o.lab=lb;
 const sg=new T.Group();sg.position.y=8.4;sg.rotation.x=.3;g.add(sg);o.sg=sg;
 const names=(window.TP&&window.TP.lines[i].services)||[];
 for(let k=0;k<SC[i];k++){const orb=new T.Mesh(new T.SphereGeometry(.5,18,18),mat(cb,.5));sg.add(orb);
  const badge=label(String(k+1),{size:.75,color:'#ffffff',w:128,h:128,fs:96});badge.position.set(0,0,.01);orb.add(badge);badge.material.depthTest=false;badge.renderOrder=5;
  const halo2=new T.Mesh(new T.RingGeometry(.78,.9,32),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));orb.add(halo2);
  const nm=label(names[k]?names[k].name:'',{size:(innerWidth<=860?.3:.4),color:'#ffffff',font:'Inter',weight:700,w:1100,h:110,fs:56,glow:hex(c,.2)});nm.position.y=1.5;nm.material.opacity=0;nm.material.depthTest=false;nm.renderOrder=6;orb.add(nm);
  o.sats.push({orb:orb,badge:badge,ring:halo2,nm:nm,a0:k/SC[i]*Math.PI*2,k:k})}
 o.upd=(dt,t)=>{
  if(o.anim)o.anim(dt,t);
  const foc=P.focus===i,hl=P.hl?P.hl[i]:1;
  o.sc=lerp(o.sc,foc?1.05:1,.08);g.scale.setScalar(o.sc);
  o.halo.material.opacity=lerp(o.halo.material.opacity,foc?.55:(P.hl?(hl?.6:.06):.26),.08);
  o.lab.material.opacity=lerp(o.lab.material.opacity,P.hl?(hl?1:.22):1,.1);
  sg.rotation.y+=dt*(.16+i*.01);
  o.sats.forEach(s=>{const a=s.a0,rad=3.6;s.orb.position.set(Math.cos(a)*rad,0,Math.sin(a)*rad);
   const on=foc&&P.sel[i]===s.k;s.orb.scale.setScalar(lerp(s.orb.scale.x,on?1.9:(foc?1:.7),.12));
   s.orb.material.emissiveIntensity=lerp(s.orb.material.emissiveIntensity,on?1.4:.5,.12);
   s.ring.material.opacity=lerp(s.ring.material.opacity,on?.9:0,.12);s.ring.rotation.z=t*1.6;
   s.nm.material.opacity=lerp(s.nm.material.opacity,on?1:0,.15);s.badge.material.opacity=lerp(s.badge.material.opacity,foc?1:0,.12)});
 };
 scene.add(g);pavs.push(o);upd.push(o.upd);return o}
/* ---------- PROCESO DE ACOMPAÑAMIENTO (6 paradas en el camino) ---------- */
const met={};
function buildMet(){const g=new T.Group();scene.add(g);
 const NM=['Charla informativa','Registro y postulación','Taller de co-creación','Comité de ideas','Desarrollo del PBT','Prototipos y productos'];
 met.r=NM.map((n,i)=>{const p=WP(i),c=LC[i],cb=bright(c,.3),gg=new T.Group();gg.position.copy(p);g.add(gg);
  const ring=new T.Mesh(new T.RingGeometry(2.2,2.6,40),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.5,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;gg.add(ring);
  const post=new T.Mesh(new T.CylinderGeometry(.08,.08,2.6,8),mat(cb,.35));post.position.y=1.3;gg.add(post);
  const board=new T.Mesh(new T.BoxGeometry(1.7,1,.08),mat(0xffffff,.1,{op:.95}));board.position.set(0,2.7,0);gg.add(board);
  const nl=label(pad2(i+1),{size:1.6,color:hex(c,.3),w:220,h:220,fs:140});nl.position.set(0,2.75,.08);gg.add(nl);
  const tl=label(n,{size:.85,color:hex(c,.6),font:'Inter',weight:700,w:760,h:100,fs:42});tl.position.set(0,1.3,-2);gg.add(tl);
  return{g:gg,ring:ring,p:p}});
 const orb=new T.Mesh(new T.SphereGeometry(.5,16,16),mat(0xffffff,1.3));orb.add(glow(0xffffff,5,.8));g.add(orb);met.orb=orb;orb.position.set(0,.6,-(PR-3));
 const trail=[...Array(8)].map((_,k)=>{const s=glow(0xbcffd6,1.6-k*.15,.5-k*.05);g.add(s);return s});let tp=[];
 upd.push((dt,t)=>{const st=P.step;let tgt;if(st<1)tgt=V(0,.6,-(PR-3));else tgt=met.r[st-1].p.clone().setY(.6);
  orb.position.lerp(tgt,.07);tp.unshift(orb.position.clone());tp=tp.slice(0,24);trail.forEach((s,k)=>{const p=tp[Math.min(tp.length-1,k*3)];if(p)s.position.copy(p)});
  met.r.forEach((o,i)=>{const lit=st>=i+1,cur=st===i+1;o.ring.material.opacity=lerp(o.ring.material.opacity,lit?.85:.22,.1);o.g.scale.setScalar(lerp(o.g.scale.x,cur?1.22:1,.1));o.ring.rotation.z+=dt*(cur?1.2:.2)})})}
/* ---------- RUTA DEL PROYECTO (escalera de 4 fases) ---------- */
const prac={};
function buildPrac(){const g=new T.Group();g.position.copy(RUTA_P);scene.add(g);
 const NM=['Inicio','Planeación','Ejecución','Cierre'],CS=[0x00AD00,0x39C1D6,0xD2572D,0x932A2A];
 prac.p=NM.map((n,i)=>{const c=CS[i],h=2+i*1.6,w=4.4,z=-i*4.4;const gg=new T.Group();gg.position.set(0,0,z);g.add(gg);
  const step=new T.Mesh(new T.BoxGeometry(w,h,4.4),mat(c,.3));step.position.y=h/2;gg.add(step);edges(step,0xffffff,.3);
  const flag=i===3?(()=>{const f=new T.Mesh(new T.PlaneGeometry(1.4,.9),mat(0xffffff,.5,{side:T.DoubleSide}));f.position.set(0,h+1,0);gg.add(f);return f})():null;
  const lb=label(n,{size:1.5,color:hex(c,.55),glow:hex(c,.2),w:520});lb.position.set(0,h+1.7,1.7);gg.add(lb);
  return{g:gg,step:step,s:1,flag:flag,h:h}});
 upd.push((dt,t)=>{prac.p.forEach((o,i)=>{const on=P.prac===i+1,dim=P.prac&&!on;o.s=lerp(o.s,on?1.07:(dim?.93:1),.1);o.g.scale.set(o.s,1,o.s);o.step.material.emissiveIntensity=lerp(o.step.material.emissiveIntensity,on?.7:.3,.1);if(o.flag)o.flag.rotation.y=Math.sin(t*2)*.4})})}
/* ---------- BENEFICIOS (jardín de 6 tótems) ---------- */
const enf={};
function buildEnf(){const g=new T.Group();g.position.copy(BEN_P);scene.add(g);g.add(glow(0x3ddc84,20,.25));
 const BT=['Laboratorios','Asesoría experta','Materiales','Acompañamiento','Propiedad intelectual','Derechos patrimoniales'];
 const BC=[0x00AD00,0x07A19E,0x503679,0xD2572D,0x39C1D6,0x932A2A];
 enf.k=BT.map((n,i)=>{const c=BC[i],cb=bright(c,.3),a=i/6*Math.PI*2,rad=7;const gg=new T.Group();gg.position.set(Math.cos(a)*rad,0,Math.sin(a)*rad);g.add(gg);
  const base=new T.Mesh(new T.CylinderGeometry(.6,.7,.3,16),mat(0x6b6b6b,.15));gg.add(base);
  const pole=new T.Mesh(new T.CylinderGeometry(.22,.26,3,10),mat(c,.35));pole.position.y=1.65;gg.add(pole);
  const cap=new T.Mesh(new T.IcosahedronGeometry(.5,0),mat(cb,.65));cap.position.y=3.3;gg.add(cap);
  const lb=label(n,{size:1.05,color:hex(c,.55),glow:hex(c,.2),font:'Inter',weight:700,w:560,h:110,fs:40});lb.position.set(0,4.4,0);gg.add(lb);
  return{g:gg,cap:cap,s:1}});
 upd.push((dt,t)=>{enf.k.forEach((o,i)=>{const on=P.enf===i+1,dim=P.enf&&!on;o.cap.rotation.y=t*.6;o.s=lerp(o.s,on?1.2:(dim?.85:1),.1);o.g.scale.set(o.s,o.s,o.s);o.cap.position.y=3.3+Math.sin(t*1.3+i)*.15})})}
/* ---------- PUERTA DE CIERRE ---------- */
function buildGate(){const g=new T.Group();g.position.copy(GATE_P);scene.add(g);
 const pil=[-3.2,3.2].map(x=>{const p=new T.Mesh(new T.CylinderGeometry(.5,.6,5,12),mat(0x0f8a3a,.4));p.position.set(x,2.5,0);g.add(p);return p});
 const arch=new T.Mesh(new T.BoxGeometry(7,.6,.7),mat(bright(0x0f8a3a,.2),.4));arch.position.set(0,5.2,0);g.add(arch);
 const bl=label('¡GRACIAS, TECNOPARQUE!',{size:1.3,color:'#ffffff',glow:'#3ddc84',font:'Inter',weight:800,w:1200,h:140,fs:56});bl.position.set(0,4.4,.6);g.add(bl);
 const flags=[-4.8,4.8].map(x=>{const f=new T.Mesh(new T.PlaneGeometry(1.1,.7),mat(0x00AD00,.45,{side:T.DoubleSide}));f.position.set(x,5.7,0);g.add(f);return f});
 upd.push((dt,t)=>{flags.forEach((f,k)=>{f.rotation.y=Math.sin(t*2+k)*.5;f.position.y=5.7+(P.row?Math.sin(t*1.5+k)*.12:0)})})}
/* ---------- cámara isométrica (ortográfica, fija en dirección, se mueve y hace zoom) ---------- */
const ISO=V(1,1.3,1).normalize(),DIST=240,BASE=20;
const view={look:V(0,0,0),zoom:1,ox:0,oy:0};
const flight={on:false,t0:0,dur:1.6,from:null,to:null};
function fly(pose,instant,opt){opt=opt||{};const to={look:V(...pose.look),zoom:pose.zoom||1,ox:pose.ox||0,oy:pose.oy||0};
 if(instant||!ready){Object.assign(view,to);flight.on=false;return}
 const from={look:view.look.clone(),zoom:view.zoom,ox:view.ox,oy:view.oy};const d=from.look.distanceTo(to.look);
 flight.from=from;flight.to=to;flight.t0=performance.now()/1000;flight.dur=opt.dur||clamp(1.1+d*.012,1.1,2.6);flight.on=true}
function stepCam(dt,t){
 if(flight.on){const k=clamp((performance.now()/1000-flight.t0)/flight.dur,0,1),e=ease(k),f=flight.from,to=flight.to;
  view.look.lerpVectors(f.look,to.look,e);const dip=Math.sin(Math.PI*k)*.1*Math.min(f.zoom,to.zoom);
  view.zoom=Math.max(.15,lerp(f.zoom,to.zoom,e)-dip);view.ox=lerp(f.ox,to.ox,e);view.oy=lerp(f.oy,to.oy,e);
  if(k>=1)flight.on=false}
 cam.position.copy(view.look).addScaledVector(ISO,DIST);
 cam.position.x+=Math.sin(t*.25)*.3+pointer.x*1.1;cam.position.y+=Math.cos(t*.2)*.2;cam.position.z+=pointer.y*.6;
 cam.lookAt(view.look);
 if(Math.abs(cam.zoom-view.zoom)>.001){cam.zoom=Math.max(.1,view.zoom);cam.updateProjectionMatrix()}
 cam.setViewOffset(W,H,-view.ox*W,-view.oy*H,W,H);
}
/* ---------- ciclo ---------- */
function resize(){W=innerWidth;H=innerHeight;R.setSize(W,H);const asp=W/H;cam.left=-asp*BASE;cam.right=asp*BASE;cam.top=BASE;cam.bottom=-BASE;cam.updateProjectionMatrix()}
function loop(ts){requestAnimationFrame(loop);if(paused||!ready)return;const t=ts/1000,dt=Math.min(.05,T0?t-T0:.016);T0=t;stepCam(dt,t);upd.forEach(f=>f(dt,t));R.render(scene,cam)}
async function init(cv){canvas=cv;
 try{await Promise.all(['800 40px Bricolage','700 30px Inter','700 30px JBM'].map(f=>document.fonts.load(f)))}catch(e){}
 R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));scene=new T.Scene();
 cam=new T.OrthographicCamera(-1,1,1,-1,.1,900);scene.add(cam);
 env();buildGround();buildHub();for(let i=0;i<8;i++)buildPavilion(i);buildMet();buildPrac();buildEnf();buildGate();resize();addEventListener('resize',resize);
 addEventListener('pointermove',e=>{pointer.x=(e.clientX/innerWidth-.5)*2;pointer.y=(e.clientY/innerHeight-.5)*2});
 ready=true;requestAnimationFrame(loop)}
function linePose(i){return{look:PZ(i).toArray()}}
window.World={init:init,fly:fly,set(k,v){P[k]=v},get:k=>P[k],setSel(i,k){P.sel[i]=k},linePose:linePose,PP:PZ,STN:{F:BEN_P,M:ROAD_MID,B:RUTA_P},GATE:GATE_P,LC:LC,LS:LS,SC:SC,pause(v){paused=v;if(!v)T0=0},cam:()=>cam,isReady:()=>ready,flying:()=>flight.on,
 intro(pose){view.look.set(0,0,30);view.zoom=.4;view.ox=0;view.oy=0;fly(pose,false,{dur:3})}};
})();
