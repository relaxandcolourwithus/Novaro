import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {THREE};
export const c01=(x,a=0,b=1)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
export const ez=x=>x*x*(3-2*x);
export const E=(x,a,b)=>ez(c01(x,a,b));
export const hop=x=>x<=0||x>=1?0:4*x*(1-x);
export const pop=x=>{x=c01(x);return x<=0?0.0001:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2)};
export const mix=(a,b,k)=>a+(b-a)*k;
export const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const mats={},geos={};
export const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new THREE.MeshLambertMaterial({color:c,...o}))};
export const glow=c=>mats['g'+c]||(mats['g'+c]=new THREE.MeshBasicMaterial({color:c}));
const sh=m=>{m.castShadow=true;m.receiveShadow=true;return m};
export function box(g,w,h,d,c,x=0,y=0,z=0,r){const R=r??Math.min(.09,Math.min(w,h,d)*.22),k='b'+[w,h,d,R].join();
 geos[k]=geos[k]||(R>0?new RoundedBoxGeometry(w,h,d,2,R):new THREE.BoxGeometry(w,h,d));const m=sh(new THREE.Mesh(geos[k],typeof c==='string'?mat(c):c));m.position.set(x,y,z);g.add(m);return m}
export function cyl(g,r1,r2,h,c,x=0,y=0,z=0,s=20){const k='c'+[r1,r2,h,s].join();geos[k]=geos[k]||new THREE.CylinderGeometry(r1,r2,h,s);const m=sh(new THREE.Mesh(geos[k],typeof c==='string'?mat(c):c));m.position.set(x,y,z);g.add(m);return m}
export function ball(g,r,c,x=0,y=0,z=0){geos.s=geos.s||new THREE.SphereGeometry(1,20,14);const m=sh(new THREE.Mesh(geos.s,typeof c==='string'?mat(c):c));m.scale.setScalar(r);m.position.set(x,y,z);g.add(m);return m}
export const G=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p&&p.add(g);return g};
const texs={};
export function ctex(key,w,h,draw){if(texs[key])return texs[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return texs[key]=t}
export function plane(g,w,h,tex,x,y,z,o={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new (o.basic?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({map:tex,transparent:o.t??true,side:o.side??THREE.FrontSide}));m.position.set(x,y,z);g.add(m);return m}
// ---- faces
function faceTex(n){return ctex('face_'+n,256,256,(c)=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle='#1d1b2e';c.lineWidth=13;
 const eye=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+rx*.3,y-ry*.4,rx*.38,0,7);c.fill();c.fillStyle='#1d1b2e'};
 const wide=(x,y)=>{c.fillStyle='#fff';c.beginPath();c.arc(x,y,34,0,7);c.fill();c.lineWidth=8;c.stroke();c.fillStyle='#1d1b2e';c.beginPath();c.arc(x,y,13,0,7);c.fill();c.lineWidth=13};
 const line=(...p)=>{c.beginPath();c.moveTo(p[0],p[1]);if(p.length==6)c.quadraticCurveTo(...p.slice(2));else c.lineTo(p[2],p[3]);c.stroke()};
 const E2=()=>{eye(78,105,17,27);eye(178,105,17,27)},blush=()=>{c.fillStyle='rgba(255,90,120,.35)';c.beginPath();c.ellipse(42,155,20,12,0,0,7);c.ellipse(214,155,20,12,0,0,7);c.fill();c.fillStyle='#1d1b2e'};
 const mouth=(w,h)=>{c.beginPath();c.ellipse(128,182,w,h,0,0,7);c.fill();c.fillStyle='#ff6b7d';c.beginPath();c.ellipse(128,182+h*.45,w*.6,h*.4,0,0,7);c.fill();c.fillStyle='#1d1b2e'};
 if(n=='smile'){blush();E2();line(88,170,128,212,168,170)}
 if(n=='talk'){blush();E2();mouth(30,24)}
 if(n=='blink'){blush();line(58,108,78,120,98,108);line(158,108,178,120,198,108);line(88,170,128,212,168,170)}
 if(n=='flat'){E2();line(92,182,164,182)}
 if(n=='o'){wide(74,100);wide(182,100);mouth(20,26)}
 if(n=='ouch'){line(55,80,95,102);line(55,124,95,102);line(201,80,161,102);line(201,124,161,102);mouth(42,34)}
 if(n=='worry'){wide(74,108);wide(182,108);line(44,58,98,44);line(212,58,158,44);c.beginPath();c.moveTo(82,190);for(let i=1;i<=6;i++)c.lineTo(82+i*15,190+(i%2?-12:8));c.stroke()}
 if(n=='sad'){E2();line(52,66,98,52);line(204,66,158,52);line(90,204,128,164,166,204)}
 if(n=='mad'){E2();line(48,56,102,76);line(208,56,154,76);line(90,196,128,172,166,196)}
 if(n=='laugh'){blush();line(52,115,78,78,104,115);line(152,115,178,78,204,115);c.beginPath();c.arc(128,158,46,0,Math.PI);c.fill();c.fillStyle='#ff6b7d';c.beginPath();c.ellipse(128,190,26,13,0,0,7);c.fill()}
 if(n=='cool'||n=='cooltalk'){c.beginPath();c.roundRect(28,72,92,56,16);c.roundRect(136,72,92,56,16);c.fill();line(28,82,228,82);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(44,86,14,28);c.fillRect(152,86,14,28);c.fillStyle='#1d1b2e';if(n=='cool')line(104,186,140,198,164,174);else mouth(30,22)}
 if(n=='sleep'){line(56,100,78,118,100,100);line(156,100,178,118,200,100);mouth(12,9)}
})}
export function faceOn(g,w,x,y,z){const m=plane(g,w,w,faceTex('smile'),x,y,z);let cur='smile';m.set=n=>{if(n!==cur){m.material.map=faceTex(n);cur=n}};return m}
// ---- characters
export function person(p,o){const g=G(p,o.x||0,0,o.z||0),b=G(g);const S=o.skin,sh=o.shirt,pa=o.pants;
 const leg=x=>{const l=G(b,x,.72,0);box(l,.4,.62,.44,pa,0,-.3,0);box(l,.42,.2,.58,o.shoe||'#2d2a45',0,-.62,.06);return l};
 const lL=leg(-.23),lR=leg(.23);const tor=G(b,0,.7,0);box(tor,.96,.95,.6,sh,0,.46,0,.12);if(o.apron)box(tor,.7,.8,.06,'#ffffff',0,.38,.31);if(o.dress)box(tor,1.1,.5,.74,sh,0,0,0,.14);
 if(o.sash){const s=box(tor,.2,1.1,.05,'#ffd23f',0,.46,.31);s.rotation.z=.7}
 const arm=x=>{const a=G(tor,x,.82,0);const m=G(a);box(m,.3,.55,.36,sh,0,-.2,0,.1);box(m,.28,.32,.32,S,0,-.58,0,.1);a.m=m;return a};
 const aL=arm(-.65),aR=arm(.65);const hd=G(tor,0,.95,0);box(hd,1.18,1.08,1.04,S,0,.55,0,.2);const f=faceOn(hd,.98,0,.53,.535);
 const hat=G(hd,0,1.08,0);const H=o.hat;
 if(H=='cone'){box(hat,.95,.1,.95,'#ff7a1a',0,.04,0,.03);cyl(hat,.3,.37,.24,'#ff7a1a',0,.2,0);cyl(hat,.21,.3,.24,'#ffffff',0,.44,0);cyl(hat,.06,.21,.34,'#ff7a1a',0,.73,0)}
 if(H=='chef'){cyl(hat,.42,.42,.35,'#ffffff',0,.15,0);ball(hat,.36,'#ffffff',-.22,.45,0);ball(hat,.36,'#ffffff',.22,.45,0);ball(hat,.38,'#ffffff',0,.55,0)}
 if(H=='top'){cyl(hat,.68,.68,.08,'#3b2a6b',0,.04,0);cyl(hat,.46,.42,.62,'#3b2a6b',0,.38,0);cyl(hat,.44,.44,.13,'#ffd23f',0,.16,0)}
 if(H=='bun'){box(hat,1.24,.34,1.1,'#d9dce6',0,-.06,-.03,.14);box(hat,1.24,.8,.35,'#d9dce6',0,-.45,-.42,.14);ball(hat,.34,'#d9dce6',0,.3,-.1);for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.2,.035,8,24),mat('#c0392b'));t.position.set(s*.2,-.45,.56);hat.add(t)}box(hat,.1,.04,.04,'#c0392b',0,-.45,.57,0)}
 if(H=='crown'){cyl(hat,.42,.42,.22,'#ffd23f',0,.1,0);for(let i=0;i<6;i++){const a=i*1.047;const q=cyl(hat,0,.12,.28,'#ffd23f',Math.cos(a)*.34,.33,Math.sin(a)*.34,6)}}
 if(H=='cap'){box(hat,1.2,.3,1.06,o.hatc,0,.02,0,.13);box(hat,.9,.08,.5,o.hatc,0,-.08,.7,.03)}
 if(H=='hair'){box(hat,1.24,.34,1.1,o.hatc,0,-.04,-.02,.13);box(hat,1.24,.6,.3,o.hatc,0,-.35,-.44,.1)}
 if(H=='tails'){box(hat,1.24,.34,1.1,o.hatc,0,-.04,-.02,.13);box(hat,.34,.7,.34,o.hatc,-.76,-.45,-.1,.13);box(hat,.34,.7,.34,o.hatc,.76,-.45,-.1,.13)}
 Object.assign(g,{b,lL,lR,tor,aL,aR,hd,f,hat});
 g.face=n=>{f.set(n);return g};
 g.reset=()=>{for(const q of[lL,lR,aL,aR,hd,tor,b])q.rotation.set(0,0,0);b.position.set(0,0,0);b.scale.set(1,1,1);return g};
 g.walk=(ph,a=.8)=>{g.reset();const s=Math.sin(ph);lL.rotation.x=s*a;lR.rotation.x=-s*a;aL.rotation.x=-s*a*.9;aR.rotation.x=s*a*.9;b.position.y=Math.abs(Math.cos(ph))*.1*a;b.rotation.z=s*.05*a;return g};
 g.idle=(t,k=0)=>{g.reset();const s=Math.sin(t*4+k);tor.scale.y=1+s*.02;hd.rotation.z=Math.sin(t*2+k)*.05;aL.rotation.z=-.1-s*.03;aR.rotation.z=.1+s*.03;return g};
 g.up=(k=1,w=0)=>{aL.rotation.x=aR.rotation.x=-Math.PI*k;aL.rotation.z=-.5+w;aR.rotation.z=.5+w;return g};
 g.jump=(t,h=1.2,T=.6,k=0)=>{const u=((t/T+k)%1+1)%1,j=hop(u);g.reset();g.up(.95,Math.sin(t*12)*.12);b.position.y=j*h;const q=u<.1||u>.9?.12:0;b.scale.set(1+q*.6,1-q,1+q*.6);lL.rotation.x=-j*.5;lR.rotation.x=j*.4;return g};
 return g}
export const CAST={bonk:{skin:'#4fd8c2',shirt:'#7c4dff',pants:'#33307a',shoe:'#ff4d6d',hat:'cone'},baker:{skin:'#f2b98a',shirt:'#e8f1ff',pants:'#5b6b8c',hat:'chef',apron:1},mayor:{skin:'#ff9ecb',shirt:'#5b3fa8',pants:'#33235f',hat:'top',sash:1},
 grandma:{skin:'#f7cfae',shirt:'#b06be0',pants:'#8a8fb0',shoe:'#6b4a3a',hat:'bun',dress:1},pro:{skin:'#ffb35c',shirt:'#22252f',pants:'#3a3f52',shoe:'#ffd23f',hat:'crown'},
 blue:{skin:'#6db7ff',shirt:'#1f6fe0',pants:'#173a7a',hat:'cap',hatc:'#ffffff'},pink:{skin:'#ff9ecb',shirt:'#ff4f9a',pants:'#a32c6a',hat:'tails',hatc:'#7a2e8e'},green:{skin:'#9be36a',shirt:'#2fa84f',pants:'#1f5f33',hat:'cap',hatc:'#ffd23f'},
 a:{skin:'#ffd9a0',shirt:'#ff6b57',pants:'#2f4b7c',hat:'hair',hatc:'#6b3f22'},b:{skin:'#a9744f',shirt:'#ffc93c',pants:'#2f7c6b',hat:'tails',hatc:'#2a1a12'},c:{skin:'#ffc4d6',shirt:'#36b3e8',pants:'#54407c',hat:'cap',hatc:'#ff6b57'}};
export const P=(g,n,x=0,z=0,ry=0)=>{const q=person(g,{...CAST[n],x,z});q.rotation.y=ry;return q};
// ---- animals
export function frog(p,x=0,z=0){const g=G(p,x,0,z),b=G(g);const c='#5fcf4a';box(b,1.3,.75,1.1,c,0,.5,0,.2);box(b,1.1,.4,.1,'#d9f5b8',0,.35,.54,.04);for(const s of[-1,1]){box(b,.42,.42,.42,c,s*.38,1.02,.2,.14);box(b,.35,.25,.7,'#48b035',s*.72,.14,-.05,.08);box(b,.28,.4,.3,'#48b035',s*.5,.18,.5,.08)}
 const ey=[-1,1].map(s=>{const e=G(b,s*.38,1.04,.42);ball(e,.17,'#ffffff');const q=ball(e,.09,'#1d1b2e',0,0,.12);e.q=q;return e});
 const mo=plane(b,.9,.45,ctex('frogs',256,128,c=>{c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(40,40);c.quadraticCurveTo(128,120,216,40);c.stroke()}),0,.58,.6),ms=plane(b,.9,.45,ctex('frogf',256,128,c=>{c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(50,90);c.quadraticCurveTo(128,25,206,90);c.stroke()}),0,.58,.6);
 g.b=b;g.ey=ey;g.mood=s=>{mo.visible=!s;ms.visible=!!s};g.mood(0);return g}
export function dog(p,x=0,z=0){const g=G(p,x,0,z),b=G(g),c='#c98b4e';box(b,.7,.65,1.3,c,0,.8,-.2,.15);for(const[i,j]of[[-1,1],[1,1],[-1,-1],[1,-1]])box(b,.22,.55,.24,'#a86f38',i*.22,.28,-.2+j*.45,.06);const h=G(b,0,1.3,.55);box(h,.95,.85,.8,c,0,.1,0,.18);box(h,.45,.32,.35,'#f3dfc4',0,-.1,.5,.1);box(h,.18,.14,.1,'#1d1b2e',0,.02,.68,.04);for(const s of[-1,1]){box(h,.2,.55,.35,'#7a4a22',s*.54,.05,0,.08);ball(h,.09,'#1d1b2e',s*.24,.22,.4)}const t=G(b,0,1.05,-.85);box(t,.16,.5,.16,c,0,.2,0,.06);g.h=h;g.t=t;g.b=b;return g}
export function chicken(p,s=1,chick=false){const g=G(p),b=G(g);const c=chick?'#ffd93b':'#ffffff',w=chick?'#ffc400':'#e3e8f5';box(b,1.3,1.1,1.5,c,0,.95,-.1,.25);const h=G(b,0,1.5,.5);box(h,.95,1.05,.85,c,0,.35,0,.22);const bk=box(h,.36,.24,.4,'#ff9a1f',0,.28,.55,.06);
 if(!chick){box(h,.16,.3,.6,'#ff3b4e',0,.98,0,.07);box(h,.2,.28,.12,'#ff3b4e',0,.02,.5,.05)}
 const open=[],shut=[],mad=[];for(const q of[-1,1]){const e=G(h,q*.27,.52,.43);const a=ball(e,.13,'#1d1b2e');a.scale.z=.05;const gl=ball(e,.045,'#ffffff',.04,.05,.06);open.push(a,gl);const cl=box(e,.26,.06,.05,'#1d1b2e',0,-.02,0,.02);shut.push(cl);const m=box(e,.32,.07,.06,'#1d1b2e',0,.18,.02,.02);m.rotation.z=q*.45;mad.push(m)}
 const wL=G(b,-.68,1.25,0),wR=G(b,.68,1.25,0);box(wL,.16,.75,1,w,0,-.3,0,.07);box(wR,.16,.75,1,w,0,-.3,0,.07);const lg=[-1,1].map(q=>{const l=G(b,q*.3,.45,0);box(l,.13,.45,.13,'#ff9a1f',0,-.2,0,.03);box(l,.34,.08,.4,'#ff9a1f',0,-.41,.1,.03);return l});if(!chick)box(b,.5,.7,.3,w,0,1.5,-.85,.12);
 Object.assign(g,{b,h,wL,wR,lg});g.eyes=m=>{open.forEach(o=>o.visible=m!='shut');shut.forEach(o=>o.visible=m=='shut');mad.forEach(o=>o.visible=m=='mad')};g.eyes('open');
 g.run=(ph,a=.7)=>{lg[0].rotation.x=Math.sin(ph)*a;lg[1].rotation.x=-Math.sin(ph)*a;b.position.y=Math.abs(Math.cos(ph))*.18;b.rotation.z=Math.sin(ph)*.08;wL.rotation.z=-.5-Math.sin(ph*2)*.4;wR.rotation.z=.5+Math.sin(ph*2)*.4};
 g.sit=()=>{b.position.y=-.4};g.scale.setScalar(s);return g}
// ---- props
export function tree(p,x,z,s=1,k=0){const g=G(p,x,0,z);const c=['#4fbf4b','#3fae55','#6fcf4a'][k%3];box(g,.5,1.5,.5,'#8a5a34',0,.75,0,.08);box(g,2,1.3,2,c,0,2,0,.22);box(g,1.45,1,1.45,c,0,3,0,.2);g.scale.setScalar(s);return g}
export function sapling(p,x,z,s=1){const g=G(p,x,0,z);box(g,.12,.5,.12,'#8a5a34',0,.25,0,.03);box(g,.55,.5,.55,'#6fdc52',0,.65,0,.13);g.scale.setScalar(s);return g}
export function treeKid(p,s=1){const g=G(p),b=G(g);box(b,.42,.7,.42,'#a06a3c',0,.35,0,.1);const h=G(b,0,.65,0);box(h,1.5,1.25,1.3,'#5fd04e',0,.6,0,.28);box(h,.7,.4,.7,'#7be35f',0,1.35,0,.16);const f=faceOn(h,1.05,0,.58,.665);const a=[-1,1].map(q=>{const r=G(b,q*.24,.45,0);box(r,.55,.13,.13,'#a06a3c',q*.3,0,0,.05);return r});g.b=b;g.h=h;g.f=f;g.a=a;g.scale.setScalar(s);return g}
export const stump=(p,x,z,s=1)=>{const g=G(p,x,0,z);cyl(g,.42,.5,.4,'#8a5a34',0,.2,0,12);cyl(g,.36,.36,.03,'#e8c48c',0,.41,0,12);g.scale.setScalar(s);return g};
export function house(p,x,z,c,rc,ry=0,o={}){const g=G(p,x,0,z);g.rotation.y=ry;const w=o.w||4,h=o.h||3.4;box(g,w,h,4,c,0,h/2,0,.12);box(g,w+.5,.4,4.5,rc,0,h+.15,0,.12);box(g,w-.6,.7,3.6,rc,0,h+.65,0,.2);box(g,.95,1.8,.12,'#7a4a2b',-.8,.9,2.02,.05);ball(g,.07,'#ffd23f',-.5,.9,2.12);box(g,1.2,1.1,.1,'#ffffff',.95,1.7,2,.04);box(g,1,.9,.12,'#8fd8ff',.95,1.7,2.01,.02);
 if(o.sign){plane(g,3.4,.9,ctex('s_'+o.sign,512,136,(k,W,H)=>{k.fillStyle='#ff5d73';k.beginPath();k.roundRect(4,4,W-8,H-8,26);k.fill();k.fillStyle='#fff';k.font='84px LG';k.textAlign='center';k.textBaseline='middle';k.fillText(o.sign,W/2,H/2+8)}),0,h-.35,2.2)}return g}
export function sign(p,x,z,lines,o={}){const g=G(p,x,0,z);box(g,.16,2,.16,'#9b6b3d',0,1,0,.03);box(g,2.3,1.5,.14,'#ffffff',0,2.4,0,.06);plane(g,2.1,1.32,ctex('sg'+lines.join(),512,322,(k,W,H)=>{k.fillStyle=o.bg||'#ff3b4e';k.beginPath();k.roundRect(0,0,W,H,30);k.fill();k.fillStyle='#fff';k.textAlign='center';k.textBaseline='middle';lines.forEach((l,i)=>{let s=110;k.font=s+'px LG';while(k.measureText(l).width>W-50)k.font=--s+'px LG';k.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*118+10)})}),0,2.4,.09);return g}
export function egg(p,c='#ffd23f',s=1,spot='#fff1a8'){const g=G(p);const b=G(g,0,.62,0);const m=ball(b,1,c);m.scale.set(.5,.64,.5);for(let i=0;i<9;i++){const a=i*2.4,y=-.7+i*.17,r=Math.sqrt(1-y*y);const q=ball(b,.1,spot,Math.cos(a)*r*.46,y*.6,Math.sin(a)*r*.46);q.castShadow=false}
 const cr=plane(b,.7,.4,ctex('crack',256,146,k=>{k.lineWidth=11;k.strokeStyle='#4a2c12';k.lineJoin='round';k.beginPath();k.moveTo(5,70);[40,75,110,145,180,215,250].forEach((x,i)=>k.lineTo(x,i%2?105:35));k.stroke()}),0,.05,.52);cr.visible=false;g.b=b;g.cr=cr;g.scale.setScalar(s);return g}
export function halfShell(p,c,top,s=1){const g=G(p);const N=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,7,top?0:Math.PI/2,Math.PI/2),new THREE.MeshLambertMaterial({color:c,side:2}));N.scale.set(.5,.64,.5);N.castShadow=true;g.add(N);for(let i=0;i<12;i++){const a=i*.5236;const t=cyl(g,0,.13,.16,c,Math.cos(a)*.47,top?-.05:.05,Math.sin(a)*.47,4);if(top)t.rotation.x=Math.PI}g.scale.setScalar(s);return g}
export function nest(p,x=0,z=0,s=1){const g=G(p,x,0,z);for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(1.05+i*.08,.24,8,22),mat(['#c99a4b','#dbb060','#b98938'][i]));t.rotation.x=Math.PI/2;t.position.y=.18+i*.22;t.castShadow=t.receiveShadow=true;g.add(t)}cyl(g,1,1,.2,'#dbb060',0,.15,0);for(let i=0;i<26;i++){const a=rnd(i)*6.28;const q=box(g,.07,.07,.9,'#edc878',Math.cos(a)*1.15,.3+rnd(i+50)*.45,Math.sin(a)*1.15,0);q.rotation.set(rnd(i+9)-.5,a+rnd(i+3),0)}g.scale.setScalar(s);return g}
export function car(p,c='#ff4d5e'){const g=G(p);box(g,2.2,.75,4,c,0,.75,0,.2);box(g,1.9,.75,2,'#bfe8ff',0,1.4,-.2,.18);box(g,1.95,.14,2.05,c,0,1.8,-.2,.06);for(const[i,j]of[[-1,1],[1,1],[-1,-1],[1,-1]]){const w=cyl(g,.42,.42,.32,'#26263a',i*1.05,.42,j*1.25);w.rotation.z=Math.PI/2}for(const s of[-1,1])box(g,.45,.25,.1,'#fff6b0',s*.7,.85,2,.04);return g}
export function trophy(p){const g=G(p);box(g,.6,.25,.6,'#6b4a2b',0,.12,0,.05);cyl(g,.08,.14,.35,'#ffd23f',0,.42,0);cyl(g,.42,.18,.6,'#ffd23f',0,.88,0);for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.18,.05,8,18),mat('#ffd23f'));t.position.set(s*.45,.95,0);g.add(t)}return g}
export function axe(p){const g=G(p);box(g,.12,1.5,.12,'#a87443',0,0,0,.03);box(g,.6,.42,.1,'#cfd6e4',.28,.55,0,.03);return g}
export function cloud(p,x,y,z,s=1,c='#ffffff'){const g=G(p,x,y,z);const m=glow(c);for(const[a,b,w,h]of[[0,0,3.4,1],[-.6,.6,1.6,1],[.6,.5,1.3,.8]]){const q=box(g,w,h,1.4,m,a,b,0,.25);q.castShadow=q.receiveShadow=false}g.scale.setScalar(s);return g}
export function ground(g,c1='#7ed957',c2='#72cc4d',s=240){const t=ctex('gr'+c1,128,128,(k)=>{k.fillStyle=c1;k.fillRect(0,0,128,128);k.fillStyle=c2;k.fillRect(0,0,64,64);k.fillRect(64,64,64,64)}).clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(s/5,s/5);t.needsUpdate=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;g.add(m);return m}
export function lava(g){const t=ctex('lava',512,512,(k)=>{k.fillStyle='#ff5a1f';k.fillRect(0,0,512,512);for(let i=0;i<46;i++){const x=rnd(i)*512,y=rnd(i+99)*512,r=16+rnd(i+7)*42;k.fillStyle=['#ff7a1f','#ff9a2b','#f2440f'][i%3];for(const a of[-512,0,512])for(const b of[-512,0,512]){k.beginPath();k.ellipse(x+a,y+b,r,r*.7,0,0,7);k.fill()}}for(let i=0;i<20;i++){const x=rnd(i+300)*512,y=rnd(i+400)*512,r=5+rnd(i+70)*13;k.fillStyle='#ffd04a';for(const a of[-512,0,512])for(const b of[-512,0,512]){k.beginPath();k.arc(x+a,y+b,r,0,7);k.fill()}}}).clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(20,20);t.needsUpdate=true;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshLambertMaterial({map:t,emissive:'#ff4a10',emissiveIntensity:.45}));m.rotation.x=-Math.PI/2;m.position.y=.02;m.receiveShadow=true;g.add(m);const bs=[];for(let i=0;i<26;i++)bs.push(ball(g,.2,'#ffb03a',(rnd(i)-.5)*14,0,(rnd(i+40)-.7)*18));
 return T=>{t.offset.set(T*.012,T*.02);bs.forEach((b,i)=>{const u=(T*.6+rnd(i+5))%1;b.position.y=-.2+u*.35;b.scale.setScalar(.12+.3*u*(u<.9?1:0))})}}
export function town(g,o={}){if(!o.noGround)ground(g);if(!o.noRoad){const r=box(g,5.4,.06,160,'#8d93a8',0,.0,-50,0);r.castShadow=false;for(let z=14;z>-90;z-=4){const q=box(g,.22,.02,1.8,'#ffffff',0,.045,z,0);q.castShadow=false}for(const s of[-1,1]){box(g,.9,.2,160,'#d5d9e6',s*3.1,.05,-50,.04)}}
 const cs=[['#ffcf56','#e8505b'],['#ff8fab','#7c4dff'],['#8fd3ff','#2f6fd0'],['#c8f08f','#2f9e5b'],['#ffb26b','#8a4fd0'],['#d9b8ff','#ff6b9a']];let i=0;for(let z=o.z0??4;z>(o.z1??-60);z-=7){for(const s of[-1,1]){const k=cs[(i*(s>0?1:5)+(s>0?0:3))%6];house(g,s*(o.hx||6.4),z,k[0],k[1],s>0?-Math.PI/2:Math.PI/2,{h:3+(i*7%3)*.8});if(!o.noTrees)tree(g,s*4.3,z-3.5,.55,i)}i++}
 for(let j=0;j<6;j++)cloud(g,(rnd(j)-.5)*30,13+rnd(j+3)*9,-45-j*4,1.6)}
export function puff(g,n=10,c='#ffffff',R=1.6){const a=[];for(let i=0;i<n;i++){const b=ball(g,.4,glow(c));b.castShadow=b.receiveShadow=false;a.push(b)}return(k,x,y,z)=>a.forEach((b,i)=>{b.visible=k>0&&k<1;if(!b.visible)return;const A=i/n*6.28+rnd(i),e=1-Math.pow(1-k,3);b.position.set(x+Math.cos(A)*e*R*(.6+rnd(i+4)*.6),y+e*(rnd(i+8)-.2)*R,z+Math.sin(A)*e*R*.7);b.scale.setScalar(.42*(1-k)*(.7+rnd(i)*.7)+.001)})}
export function confetti(g,x=0,z=0,n=70,w=7){const cs=['#ff4d6d','#ffd23f','#4fd8c2','#7c4dff','#4aa8ff'],a=[];for(let i=0;i<n;i++){const b=box(g,.16,.16,.03,glow(cs[i%5]),0,0,0,0);b.castShadow=false;a.push(b)}return t=>a.forEach((b,i)=>{b.visible=t>0;const v=2+rnd(i)*1.6;b.position.set(x+(rnd(i+20)-.5)*w+Math.sin(t*2+i)*.3,7.5+rnd(i+60)*4-t*v,z+(rnd(i+90)-.5)*4);b.rotation.set(t*3+i,t*2+i,0)})}
export function hearts(g,n=5){const s=new THREE.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.9,.1,-.5,.7,0,.3);s.bezierCurveTo(.5,.7,.9,.1,0,-.5);const ge=new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}),a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(ge,glow('#ff4d7d'));g.add(m);a.push(m)}return(t,x,y,z)=>a.forEach((m,i)=>{const u=(t*.7+i/n)%1;m.visible=t>0;m.position.set(x+(rnd(i)-.5)*1.8,y+u*1.8,z);m.scale.setScalar(.5*Math.sin(Math.PI*u)+.001)})}
