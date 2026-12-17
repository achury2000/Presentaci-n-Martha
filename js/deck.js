/* Tecnoparque Nodo Medellín · SENA — control de la presentación */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// 8 líneas tecnológicas (anillo) — mismos colores/orden que world.js
const LC=['#2F8FD8','#39C1D6','#8BC34A','#6639B6','#D2572D','#00AD00','#932A2A','#C9A227'];
const LS=['Diseño','Producción','Biotecnología',"TIC's/IA",'Logística','Transforma','Sociedad','Econ. Popular']; // etiquetas cortas (chips/HUD)
// 4 líneas programáticas (fichas del hub)
const TC=['#00AD00','#07A19E','#503679','#D2572D'];
const mix=(h,k)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=c=>Math.round(c+(255-c)*k);return'#'+[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const LB=LC.map(c=>mix(c,.42));
const LINES=window.TP.lines;
let cur=-1,timers=[],started=false,auto=null;
const W=(f)=>{try{if(window.World&&World.isReady())f(World)}catch(e){console.warn(e)}};
const clearT=()=>{timers.forEach(clearInterval);timers.length=0};
const pad2=n=>String(n).padStart(2,'0');
/* ---------- construir contenido dinámico ---------- */
// portada: título por letras + chips (8 líneas tecnológicas, navegación rápida)
(function(){const h=$('#h1');let i=0;h.innerHTML=h.innerHTML.split('<br>').map(l=>[...l].map(c=>'<span class="ch" style="--i:'+(i++)+'">'+c+'</span>').join('')).join('<br>')})();
$('#chips8').innerHTML=LS.map((n,i)=>'<button style="--c:'+LC[i]+'" data-i="'+i+'">'+pad2(i+1)+' '+n+'</button>').join('');
// SENNOVA · líneas programáticas (pestañas, sin interactividad 3D: las fichas ya giran en el hub)
const PROG=window.TP.programaticas;
$('#prog-tabs').innerHTML=PROG.map((p,i)=>'<button data-k="'+(i+1)+'" style="--lc:'+TC[i]+'"><b>'+p.n+'</b><span>'+p.d+'</span></button>').join('');
function progSet(k){$$('#prog-tabs button').forEach((b,j)=>b.classList.toggle('on',j===k-1))}
$$('#prog-tabs button').forEach((b,i)=>{b.onclick=()=>progSet(i+1);b.onmouseenter=()=>progSet(i+1)});
// opciones de etapa productiva
$('#etapas').innerHTML=window.TP.etapas.map((e,i)=>'<button data-i="'+i+'">'+(i+1)+'. '+e+'</button>').join('');
$$('#etapas button').forEach(b=>b.onclick=()=>$$('#etapas button').forEach(x=>x.classList.toggle('on',x===b)));
// líneas tecnológicas (8 diapositivas, insertadas tras el catálogo)
const catSlide=$$('.slide')[5];let after=catSlide;
LINES.forEach((L,i)=>{
 const s=document.createElement('section');s.className='slide '+(i%2?'ui-R':'ui-L');s.dataset.title='Línea '+pad2(i+1)+' · '+L.n;
 const hasSvc=L.services&&L.services.length;
 s.dataset.notes=hasSvc?(L.services.length+' sublíneas: '+L.services.map((v,k)=>(k+1)+') '+v.name).join(' · ')+'. Pulsa una sublínea (o las teclas 1-'+L.services.length+') para ver qué incluye; el satélite correspondiente se ilumina en 3D.'):'Línea tecnológica sin sublíneas detalladas en el portafolio original; se muestra su descripción general.';
 s.style.setProperty('--lc',LC[i]);s.style.setProperty('--lb',LB[i]);
 if(hasSvc){
  s.innerHTML='<div class="panel w54 line"><div class="kicker rv">LÍNEA TECNOLÓGICA '+pad2(i+1)+'</div><h2 class="rv">'+L.n+'</h2><p class="sub rv">'+(L.r||L.d)+'</p>'+
   '<div class="svcgrid rv"><ul class="svcs">'+L.services.map((v,k)=>'<li><button data-k="'+k+'"><i>'+pad2(k+1)+'</i><span>'+v.name+'</span></button></li>').join('')+'</ul><div class="detail" data-d></div></div></div>';
  after.after(s);after=s;
  $$('.svcs button',s).forEach(b=>b.onclick=()=>{clearT();selSvc(i,+b.dataset.k)});
 }else{
  s.innerHTML='<div class="panel w52 line"><div class="kicker rv">LÍNEA TECNOLÓGICA '+pad2(i+1)+'</div><h2 class="rv">'+L.n+'</h2><p class="lead sm rv">'+L.d+'</p></div>';
  after.after(s);after=s;
 }
});
const slides=$$('.slide');
const NS=slides.length;$('#count').textContent='01 / '+NS;
const LINE0=6,LAST=NS-1;
function selSvc(i,k){const s=slides[LINE0+i],v=LINES[i].services[k];
 $$('.svcs button',s).forEach((b,j)=>b.classList.toggle('on',j===k));
 const d=$('[data-d]',s),n=d.cloneNode(false);
 n.innerHTML='<span class="badge">SUBLÍNEA</span><h3>'+v.name+'</h3><ul class="itemlist">'+v.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
 d.replaceWith(n);W(w=>w.setSel(i,k))}
// proceso de acompañamiento (6 pasos)
const PROC=window.TP.proceso;
$('#met-steps').innerHTML=PROC.map((m,i)=>'<li style="--lc:'+LC[i]+'" data-s="'+(i+1)+'"><b>'+pad2(i+1)+'</b><strong>'+m.n+'</strong><span>'+m.d+'</span></li>').join('');
function metSet(k){W(w=>w.set('step',k));$$('#met-steps li').forEach((li,j)=>{li.classList.toggle('on',j===k-1);li.classList.toggle('done',j<k-1)})}
$$('#met-steps li').forEach(li=>li.onclick=()=>{clearT();$('#met-play').classList.remove('on');metSet(+li.dataset.s)});
$('#met-play').onclick=()=>{clearT();$('#met-play').classList.add('on');let k=0;const f=()=>{k=k%6+1;metSet(k);if(k===6){setTimeout(()=>$('#met-play').classList.remove('on'),1800)}};f();timers.push(setInterval(f,1900))};
// ruta del proyecto (4 fases)
const RUTA=window.TP.ruta,RC=['#00AD00','#39C1D6','#D2572D','#932A2A'];
$('#ruta-list').innerHTML=RUTA.map((p,i)=>'<button style="--lc:'+RC[i]+'" data-k="'+(i+1)+'"><i>'+pad2(i+1)+'</i><b>'+p.n+'</b><span>'+p.d+(p.dur&&p.dur!=='—'?' · '+p.dur:'')+'</span></button>').join('');
function rutaSet(k){W(w=>w.set('prac',k));$$('#ruta-list button').forEach((b,j)=>b.classList.toggle('on',j===k-1))}
$$('#ruta-list button').forEach(b=>{b.onclick=()=>{clearT();rutaSet(+b.dataset.k)};b.onmouseenter=()=>{clearT();rutaSet(+b.dataset.k)}});
// beneficios (6)
const BEN=window.TP.beneficios,BEN_T=['Laboratorios','Asesoría experta','Materiales','Acompañamiento','Propiedad intelectual','Derechos patrimoniales'],BC=['#00AD00','#07A19E','#503679','#D2572D','#39C1D6','#932A2A'];
$('#ben-list').innerHTML=BEN.map((d,i)=>'<button style="--lc:'+BC[i]+'" data-k="'+(i+1)+'"><i>'+pad2(i+1)+'</i><b>'+BEN_T[i]+'</b><span>'+d+'</span></button>').join('');
function benSet(k){W(w=>w.set('enf',k));$$('#ben-list button').forEach((b,j)=>b.classList.toggle('on',j===k-1))}
$$('#ben-list button').forEach(b=>{b.onclick=()=>{clearT();benSet(+b.dataset.k)};b.onmouseenter=()=>{clearT();benSet(+b.dataset.k)}});
// catálogo
$('#cat8').innerHTML=LINES.map((L,i)=>'<button style="--c:'+LC[i]+'" data-i="'+i+'"><b>'+pad2(i+1)+'</b><strong>'+L.n+'</strong><em>'+(L.services.length?L.services.length+' SUBLÍNEAS':'VISIÓN GENERAL')+'</em></button>').join('');
const oneHot=i=>LS.map((_,j)=>j===i?1:0);
$$('#cat8 button').forEach(b=>{const i=+b.dataset.i;b.onmouseenter=()=>W(w=>w.set('hl',oneHot(i)));b.onmouseleave=()=>W(w=>w.set('hl',null));b.onclick=()=>go(LINE0+i)});
$$('#chips8 button').forEach(b=>b.onclick=()=>go(LINE0+(+b.dataset.i)));
// cierre / contacto
(function(){const c=window.TP.contacto,a=[];
 if(c.correo1)a.push('<a href="mailto:'+c.correo1+'">✉ '+c.correo1+'</a>');
 if(c.correo2)a.push('<a href="mailto:'+c.correo2+'">✉ '+c.correo2+'</a>');
 if(c.web)a.push('<a href="https://'+c.web.replace(/^https?:\/\//,'')+'" target="_blank" rel="noopener">'+c.web+'</a>');
 a.push('<button class="alt" id="c-cat">Ver el catálogo</button><button class="alt" id="c-home">↺ Volver al inicio</button>');$('#cta').innerHTML=a.join('');$('#c-cat').onclick=()=>go(5);$('#c-home').onclick=()=>go(0)})();
/* ---------- poses de cámara (campus isométrico: solo se desplaza y hace zoom) ---------- */
const S=World.STN,F=S.F,M=S.M,B=S.B,G=World.GATE;
const POSES=[
 {look:[0,1,-30],zoom:.55,ox:.15},
 {look:[0,4,0],zoom:1.7,oy:-.1},
 {look:[0,2,-6],zoom:1.3,ox:.08},
 {look:[-8,1,6],zoom:1.3,ox:-.08},
 {look:[0,1,-2],zoom:1.5,oy:.05},
 {look:[0,2,-10],zoom:.62,ox:.15}];
for(let i=0;i<8;i++){const lp=World.linePose(i);POSES.push({look:lp.look,zoom:2.3,ox:i%2?-.27:.27})}
POSES.push({look:[M.x,1.4,M.z],zoom:.8,oy:-.1});
POSES.push({look:[B.x,3,B.z-8],zoom:.62,oy:-.05});
POSES.push({look:[F.x,2,F.z],zoom:.78});
POSES.push({look:[G.x,3,G.z],zoom:.9,oy:-.1});
/* ---------- secciones y barra superior ---------- */
const secOf=n=>n===0?'i':n<=4?'m':n===5?'c':n<=13?'l'+(n-LINE0):n===14?'p':n===15?'r':n===16?'b':'f';
let hh='<button class="txt" data-i="0" data-s="i">Inicio</button><button class="txt" data-i="1" data-s="m">Info</button><button class="txt" data-i="5" data-s="c">Catálogo</button><span class="dots">';
LINES.forEach((L,i)=>{hh+='<button style="--c:'+LC[i]+'" data-i="'+(LINE0+i)+'" data-s="l'+i+'" title="'+pad2(i+1)+' · '+L.n+'">'+(i+1)+'</button>'});
hh+='</span><button class="txt" data-i="14" data-s="p">Proceso</button><button class="txt" data-i="15" data-s="r">Ruta</button><button class="txt" data-i="16" data-s="b">Beneficios</button><button class="txt" data-i="'+LAST+'" data-s="f">Cierre</button>';
$('#sections').innerHTML=hh;$$('#sections button').forEach(b=>b.onclick=()=>go(+b.dataset.i));
function tname(n){if(n===0)return'Inicio';if(n===1)return'SENNOVA';if(n===2)return'Qué es Tecnoparque';if(n===3)return'Grupo de valor';if(n===4)return'Etapa productiva';if(n===5)return'Catálogo completo';if(n<LINE0+8)return'Línea '+pad2(n-LINE0+1)+' · '+LS[n-LINE0];if(n===14)return'Proceso de acompañamiento';if(n===15)return'Ruta del proyecto';if(n===16)return'Beneficios';return'Cierre'}
/* ---------- entrada a cada diapositiva ---------- */
const DEF={focus:-1,hl:null,net:0,enf:0,step:0,prac:0,row:0};
function enter(n){
 if(n===0){$$('[data-count]').forEach(el=>{const to=+el.dataset.count,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0-900)/1400);el.textContent=Math.round(to*(k<0?0:1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
 if(n===1){progSet(1)}
 if(n===5){W(w=>w.set('net',1))}
 if(n>=LINE0&&n<LINE0+8){const i=n-LINE0;W(w=>{w.set('focus',i);w.set('net',0)});if(LINES[i].services&&LINES[i].services.length)selSvc(i,0)}
 if(n===14){metSet(0);setTimeout(()=>{if(cur===14&&!timers.length)$('#met-play').click()},1600)}
 if(n===15){rutaSet(0);let k=0;const f=()=>{k=k%4+1;rutaSet(k)};setTimeout(()=>{if(cur===15&&!timers.length){f();timers.push(setInterval(f,3400))}},1500)}
 if(n===16){benSet(0);let k=0;const f=()=>{k=k%6+1;benSet(k)};setTimeout(()=>{if(cur===16&&!timers.length){f();timers.push(setInterval(f,3200))}},1500)}
 if(n===LAST){W(w=>{w.set('row',1);w.set('net',1)})}
}
/* ---------- navegación ---------- */
function mobile(p){if(innerWidth>860)return p;const q=Object.assign({},p);q.ox=0;q.oy=(p.oy||0)-.2;return q}
function go(n,instant){n=Math.max(0,Math.min(LAST,n));if(n===cur)return;const from=cur>=0?slides[cur]:null,dir=n>=cur?1:-1,prevSec=cur>=0?secOf(cur):null;cur=n;const to=slides[n];
 clearT();W(w=>{Object.keys(DEF).forEach(k=>w.set(k,DEF[k]))});enter(n);
 W(w=>{if(!started){if(n===0&&!instant)w.intro(mobile(POSES[0]));else w.fly(mobile(POSES[n]),true)}else w.fly(mobile(POSES[n]),!!instant)});started=true;
 $('#prog i').style.width=((n+1)/NS*100)+'%';$('#count').textContent=pad2(n+1)+' / '+NS;
 $('#notes p').textContent=to.dataset.notes||'';
 const sc=secOf(n);$$('#sections button').forEach(b=>b.classList.toggle('on',b.dataset.s===sc));
 try{history.replaceState(null,'','#'+(n+1))}catch(e){}
 if(prevSec!==null&&prevSec!==sc&&!instant){const tr=$('#trname');tr.textContent='✦ Viajando a: '+tname(n);tr.animate([{opacity:0,transform:'translate(-50%,-8px)'},{opacity:1,transform:'translate(-50%,0)',offset:.2},{opacity:1,offset:.75},{opacity:0}],{duration:2200})}
 swap(from,to,dir,instant)}
function swap(from,to,dir,instant){
 slides.forEach(s=>{if(s!==to&&s!==from)s.classList.remove('active','leaving')});
 if(from&&from!==to){from.classList.remove('active');from.classList.add('leaving')}
 to.classList.add('active');to.classList.remove('leaving');
 const rv=$$('.rv',to),red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!from||instant||red){slides.forEach(s=>s!==to&&s.classList.remove('leaving'));return}
 const u=Math.max(9,Math.min(innerWidth/100,innerHeight/56.2));
 const out=from.animate([{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'translateX('+(-dir*5*u)+'px) rotateY('+(dir*16)+'deg) scale(.96)',filter:'blur(8px)'}],{duration:480,easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});
 out.onfinish=()=>from.classList.remove('leaving');out.oncancel=out.onfinish;
 rv.forEach((el,i)=>el.animate([{opacity:0,transform:'translateX('+(dir*(8+i*2.2)*u)+'px) translateY('+(2*u)+'px) rotateY('+(-dir*12)+'deg)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:760,delay:260+i*75,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))}
const next=()=>go(cur+1),prev=()=>go(cur-1);
$('#next').onclick=()=>{stopAuto();next()};$('#prev').onclick=()=>{stopAuto();prev()};
function stopAuto(){if(auto){clearInterval(auto);auto=null;$('#b-play').classList.remove('on');$('#b-play').textContent='▶'}}
function toggleAuto(){if(auto){stopAuto();return}$('#b-play').classList.add('on');$('#b-play').textContent='❚❚';auto=setInterval(()=>{if(cur>=LAST){stopAuto();return}next()},9000)}
addEventListener('keydown',e=>{const k=e.key;
 if(k==='ArrowRight'||k==='PageDown'||k===' '){e.preventDefault();stopAuto();next()}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();stopAuto();prev()}
 else if(k==='Home')go(0);else if(k==='End')go(LAST);
 else if(k==='n'||k==='N')$('#notes').hidden=!$('#notes').hidden;else if(k==='o'||k==='O')overview();else if(k==='f'||k==='F')fs();else if(k==='p'||k==='P')toggleAuto();else if(k==='Escape')$('#overview').hidden=true;
 else if(/^[1-9]$/.test(k)&&cur>=LINE0&&cur<LINE0+8){const i=cur-LINE0,sv=LINES[i].services;if(sv&&+k<=sv.length){clearT();selSvc(i,+k-1)}}});
$('#b-notes').onclick=()=>{$('#notes').hidden=!$('#notes').hidden};$('#b-ov').onclick=overview;$('#b-fs').onclick=fs;$('#b-play').onclick=toggleAuto;
function fs(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}
function overview(){const o=$('#overview');if(!o.hidden){o.hidden=true;return}o.innerHTML=slides.map((s,i)=>'<button class="ov'+(i===cur?' cur':'')+'" data-i="'+i+'" style="--c:'+(i>=LINE0&&i<LINE0+8?LC[i-LINE0]:'#00AD00')+'"><b>'+pad2(i+1)+'</b><span>'+s.dataset.title+'</span></button>').join('');$$('.ov',o).forEach(b=>b.onclick=()=>{o.hidden=true;go(+b.dataset.i)});o.hidden=false}
let tx=null;addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)d<0?next():prev();tx=null});
addEventListener('hashchange',()=>{const h=parseInt(location.hash.slice(1));if(h>0)go(h-1)});
/* ---------- arranque ---------- */
const start=Math.max(0,Math.min(LAST,(parseInt(location.hash.slice(1))||1)-1));
World.init($('#world')).then(()=>{
 $('#loader').classList.add('off');document.body.classList.add('go');
 go(start,start>0);
}).catch(err=>{console.error(err);$('#loader p').textContent='No se pudo iniciar el modo 3D. Revisa que tu navegador tenga WebGL activo.'});
})();
