/* Christmas Eve invitation: intro, envelope opening, letter scroll. Waits for GSAP to load. */
(function boot(n){
  if ((!window.gsap || !window.ScrollTrigger) && n < 80) return setTimeout(function(){ boot(n + 1); }, 50);
  if (window.__xmasStarted) return; window.__xmasStarted = true;

const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=window.gsap;if(G&&window.ScrollTrigger)G.registerPlugin(ScrollTrigger);
const M=window.Motion||null;
const eb=$('#eb'),ef=$('#ef'),L=$('#letter'),stage=$('#stage');

const hs=decodeURIComponent(location.hash.slice(1)).replace(/[-_]+/g,' ').trim();
if(hs)$('#gname').textContent=hs.replace(/\b\w/g,c=>c.toUpperCase()).slice(0,40);

const items=[
 ['5:30 PM','Arrival and welcome drinks','Zobo, chapman and mince pies',0],
 ['6:00 PM','Processional carol','O Come, All Ye Faithful',1],
 ['','Opening prayer and welcome','',0],
 ['','First lesson','Isaiah 9:2, 6–7',0],
 ['','Carol','Hark! The Herald Angels Sing',0],
 ['','Second lesson','Luke 2:1–7',0],
 ['','Choir special','O Holy Night',0],
 ['','Third lesson','Luke 2:8–20',0],
 ['7:15 PM','Lighting of the candles','Silent Night, sung by candlelight',2],
 ['','Christmas message','',0],
 ['','Closing carol','Joy to the World',0],
 ['','Benediction','',0],
 ['8:00 PM','Christmas Eve dinner','Fellowship and gift exchange under the tree',1]];
const candle='<svg class="candle" viewBox="0 0 16 26" aria-hidden="true"><path class="fl" d="M8 1C10.5 4.5 11 6 11 7.5a3 3 0 0 1-6 0C5 6 5.5 4.5 8 1z" fill="#e9a23b"/><rect x="5" y="11" width="6" height="14" rx="1" fill="#7a1626"/></svg>';
$('#tl').insertAdjacentHTML('beforeend',items.map(([t,a,b,k])=>`<div class="it rv${k?' k':''}">${t?`<small>${t}</small>`:''}<h3>${a}${k===2?candle:''}</h3>${b?`<p>${b}</p>`:''}</div>`).join(''));

/* geometry */
let R,S,Lw,T0,s;
function geo(){const W=innerWidth,H=innerHeight;
 const Rw=Math.min(W*0.96,520),Rh=Rw*516/623;R={w:Rw,h:Rh,x:(W-Rw)/2,y:H-Rh*0.5};
 Lw=Rw*0.88;T0=Math.max(64,H*0.08);
 const b=stage.getBoundingClientRect();S={x:b.left,y:b.top,w:b.width,h:b.height};s=S.w/R.w;}
function place(){for(const e of [eb,ef]){e.style.width=R.w+'px';e.style.height=R.h+'px';e.style.left=R.x+'px';e.style.top=R.y+'px'}
 L.style.width=Lw+'px';L.style.left=(innerWidth-Lw)/2+'px';L.style.top=T0+'px';}
function introPos(){if(!G)return;
 G.set([eb,ef],{x:S.x-R.x,y:S.y-R.y,scale:s});
 G.set(L,{x:S.x+S.w*0.06-(innerWidth-Lw)/2,y:S.y+S.h*0.07-T0,scale:s});clip();}
function clip(){const er=ef.getBoundingClientRect(),lr=L.getBoundingClientRect(),k=lr.width/L.offsetWidth||1;
 const h=Math.max(0,(er.bottom-4-lr.top)/k);L.style.clipPath=`inset(-40px -40px calc(100% - ${h}px) -40px)`;}
let opened=false;
geo();place();introPos();
addEventListener('resize',()=>{if(opened)return;geo();place();introPos();});

/* canvas: snow, garland, bokeh, sparkles, confetti */
const cv=$('#fx'),cx=cv.getContext('2d'),cv2=$('#fx2'),c2=cv2.getContext('2d');
let W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),flakes=[],lights=[],conf=[],spark=[];
const bulbC=['#ffd27a','#ff5a4e','#ffe9b0','#7ddc8f','#ffd27a','#ff8a3d'];
function size(){W=innerWidth;H=innerHeight;for(const [c,x] of [[cv,cx],[cv2,c2]]){c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
 flakes=Array.from({length:Math.round(W*H/5500)},()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z,r:.6+z*z*3.4,v:.3+z*1.3,o:Math.random()*6,a:Math.random()*6}});
 lights=Array.from({length:18},()=>({x:Math.random()*W,y:H*.15+Math.random()*H*.85,r:14+Math.random()*34,p:Math.random()*6,s:.4+Math.random()*.8}));}
size();addEventListener('resize',size);
function star(x,y,r,rot,col,a){c2.save();c2.translate(x,y);c2.rotate(rot);c2.globalAlpha=a;c2.fillStyle=col;c2.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*.45:r;const an=i*Math.PI/5-Math.PI/2;c2.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}c2.fill();c2.restore();}
function twinkle(x,y,r,a){c2.save();c2.globalAlpha=a;c2.fillStyle='#fff4d6';c2.beginPath();c2.moveTo(x,y-r);c2.quadraticCurveTo(x,y,x+r,y);c2.quadraticCurveTo(x,y,x,y+r);c2.quadraticCurveTo(x,y,x-r,y);c2.quadraticCurveTo(x,y,x,y-r);c2.fill();c2.restore();}
function flakeShape(f){cx.save();cx.translate(f.x,f.y);cx.rotate(f.a);cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;cx.moveTo(0,0);cx.lineTo(Math.cos(a)*f.r*2.2,Math.sin(a)*f.r*2.2)}cx.stroke();cx.restore();}
let t=0,garA=1;
function garland(){if(garA<=0)return;const n=2;
 for(let k=0;k<n;k++){const y0=k?34:14,sag=k?46:38,sw=Math.sin(t*.8+k)*4;
  cx.globalAlpha=garA*.6;cx.strokeStyle='#2b3b2a';cx.lineWidth=1.4;cx.beginPath();
  const pt=u=>[u*W,y0+sag*4*u*(1-u)+sw*Math.sin(u*Math.PI)];
  for(let u=0;u<=1.001;u+=.02){const [x,y]=pt(u);u?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();
  const cnt=Math.max(8,Math.round(W/40));
  for(let i=1;i<cnt;i++){const u=(i+(k?.5:0))/cnt;const [x,y]=pt(u);const col=bulbC[(i+k*3)%bulbC.length];
   const on=.55+.45*Math.sin(t*2.2+i*1.7+k*2);
   const g=cx.createRadialGradient(x,y+5,0,x,y+5,16);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');
   cx.globalAlpha=garA*on*.5;cx.fillStyle=g;cx.beginPath();cx.arc(x,y+5,16,0,7);cx.fill();
   cx.globalAlpha=garA*(.5+on*.5);cx.fillStyle=col;cx.beginPath();cx.ellipse(x,y+6,3.2,4.6,0,0,7);cx.fill();}}
 cx.globalAlpha=1;}
function draw(){t+=.016;cx.clearRect(0,0,W,H);c2.clearRect(0,0,W,H);
 for(const l of lights){const a=.06+.06*Math.sin(t*l.s+l.p);const g=cx.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);g.addColorStop(0,`rgba(255,206,120,${a*2})`);g.addColorStop(1,'rgba(255,206,120,0)');cx.fillStyle=g;cx.beginPath();cx.arc(l.x,l.y,l.r,0,7);cx.fill();}
 garland();
 for(const f of flakes){f.y+=f.v;f.x+=Math.sin(t*.9+f.o)*(.2+f.z*.6);f.a+=.01;if(f.y>H+6){f.y=-6;f.x=Math.random()*W}
  if(f.r>3){cx.globalAlpha=.5;flakeShape(f)}else{cx.globalAlpha=.3+f.z*.6;cx.fillStyle='#fff';cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill()}}
 cx.globalAlpha=1;
 for(const p of spark){const a=Math.max(0,Math.sin(t*p.s+p.p));if(a>.05)twinkle(p.x(),p.y(),p.r*a,a*.9)}
 for(let i=conf.length-1;i>=0;i--){const p=conf[i];p.vy+=.06;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life-=.006;
  if(p.life<=0||p.y>H+20){conf.splice(i,1);continue}
  if(p.k)star(p.x,p.y,p.r,p.rot,p.c,Math.min(1,p.life*2));else twinkle(p.x,p.y,p.r,Math.min(1,p.life*2))}
 if(!reduce)requestAnimationFrame(draw);}
spark=Array.from({length:16},()=>{const ax=Math.random(),ay=Math.random();return{x:()=>{const r=ef.getBoundingClientRect();return r.left-20+ax*(r.width+40)},y:()=>{const r=ef.getBoundingClientRect();return r.top-30+ay*(r.height+60)},r:3+Math.random()*6,s:1+Math.random()*2,p:Math.random()*6}});
draw();
function confetti(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*6;conf.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,r:3+Math.random()*6,rot:Math.random()*6,vr:(Math.random()-.5)*.3,life:1+Math.random()*.6,k:Math.random()<.7,c:['#d2ae66','#f3d48a','#ffffff','#c2283b'][i%4]})}}

/* falling holly */
const fallImgs=['leaf1','leaf2','berry1','berry2','berry3','star','cone'];
function drop(){if(document.hidden||!G)return;const n=fallImgs[Math.floor(Math.random()*fallImgs.length)];const im=new Image();im.src='/img/'+n+'.webp';im.alt='';
 const w=n.startsWith('berry')||n==='star'?14+Math.random()*8:24+Math.random()*16;const x=Math.random()*innerWidth;
 im.style.cssText=`position:absolute;left:${x}px;top:-50px;width:${w}px;opacity:.9`;$('#fall').appendChild(im);
 const d=7+Math.random()*6;
 G.to(im,{y:innerHeight+100,duration:d,ease:'none',onComplete:()=>im.remove()});
 G.to(im,{x:`+=${(Math.random()-.5)*160}`,rotation:(Math.random()-.5)*540,duration:d,ease:'sine.inOut'});
 G.to(im,{rotationY:180,duration:1.2+Math.random(),repeat:-1,yoyo:true,ease:'sine.inOut'});}
let dropT=null;if(G&&!reduce){dropT=setInterval(drop,900);for(let i=0;i<4;i++)setTimeout(drop,i*300)}

/* countdown */
function count(){const z=Math.max(0,new Date(2026,11,24,18,0,0)-new Date());
 const v=[Math.floor(z/864e5),Math.floor(z/36e5)%24,Math.floor(z/6e4)%60,Math.floor(z/1e3)%60];
 ['d','h','m','s'].forEach((id,i)=>{const el=$('#'+id);const x=String(v[i]);if(el.textContent!==x){el.textContent=x;if(G&&!reduce)G.fromTo(el,{rotationX:-90,opacity:.2},{rotationX:0,opacity:1,duration:.5,ease:'back.out(2)'})}});}
count();setInterval(count,1000);

/* reveal */
for(const e of [eb,ef,L])e.classList.remove('hide');
if(G&&!reduce){
 G.set(L,{opacity:0});
 G.from('#intro .wm',{opacity:0,scale:.85,duration:2.4,ease:'power2.out'});
 G.from('#intro .inv',{y:30,opacity:0,duration:1.2,ease:'power3.out',delay:.2});
 G.from('#intro .inv-sub, #intro .tap',{y:16,opacity:0,duration:1,stagger:.2,ease:'power3.out',delay:.5});
 G.from('.envin',{y:120,opacity:0,rotation:-4,duration:1.5,ease:'power3.out',delay:.3,onComplete:()=>G.set(L,{opacity:1})});
 G.from('#spl',{x:-80,y:-60,opacity:0,rotation:-30,duration:1.7,ease:'back.out(1.4)',delay:.9});
 G.from('#spr',{x:80,y:60,opacity:0,rotation:30,duration:1.7,ease:'back.out(1.4)',delay:1.05});
 G.from('#seal',{scale:3,opacity:0,rotation:-40,duration:.9,ease:'back.out(1.8)',delay:1.5,onComplete:()=>confetti(...sealC(),18)});
 G.from('#intro .dear, #intro .gname, #intro .sorry, #open',{y:20,opacity:0,duration:.9,stagger:.12,ease:'power3.out',delay:1.3});
 G.to('#spl',{rotation:4,duration:3,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.6});
 G.to('#spr',{rotation:-4,duration:3.4,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.8});
 G.to('#seal',{scale:1.06,duration:1.2,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.4});
 G.to('.tap svg',{y:-4,duration:.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2});
 G.to('#open',{boxShadow:'0 0 0 12px rgba(210,174,102,0)',startAt:{boxShadow:'0 0 0 0 rgba(210,174,102,.55)'},duration:1.8,repeat:-1,delay:2.4});
}
function sealC(){const r=$('#seal').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}

/* glint sweep via injected element */
const gl=document.createElement('i');gl.style.cssText='position:absolute;top:-20%;bottom:-20%;width:35%;left:0;background:linear-gradient(100deg,#fff0,#fffa,#fff0);transform:skewX(-15deg)';
$('#glint').appendChild(gl);const st=document.createElement('style');st.textContent='#glint::after{display:none}.sheen::after{display:none}';document.head.appendChild(st);
const sh=document.createElement('i');sh.style.cssText='position:absolute;top:-10%;bottom:-10%;width:30%;left:0;background:linear-gradient(100deg,#fff0,#fffc,#fff0);transform:skewX(-18deg)';$('#sheen').appendChild(sh);
if(G&&!reduce){G.fromTo(gl,{xPercent:-200},{xPercent:400,duration:1.1,ease:'power2.inOut',repeat:-1,repeatDelay:2.4,delay:2.8});
 G.fromTo(sh,{xPercent:-200},{xPercent:500,duration:1.8,ease:'power2.inOut',repeat:-1,repeatDelay:3.5,delay:1});}

/* press feedback */
if(M&&M.animate){const b=$('#open');b.addEventListener('pointerdown',()=>M.animate(b,{scale:.94},{type:'spring',bounce:.5,duration:.3}));b.addEventListener('pointerup',()=>M.animate(b,{scale:1},{type:'spring',bounce:.5,duration:.4}))}

/* burst of holly from the seal */
const bits=['leaf1','leaf2','berry1','berry2','berry3','star','cone','star','berry1','leaf2','berry2','star'];
function burst(){const [ox,oy]=sealC();
 bits.forEach((b,i)=>{const im=new Image();im.src='/img/'+b+'.webp';im.alt='';im.style.cssText=`position:fixed;left:${ox}px;top:${oy}px;width:${b.startsWith('berry')||b==='star'?18:32}px;z-index:8;pointer-events:none`;document.body.appendChild(im);
  const a=(i/bits.length)*Math.PI*2+Math.random()*.4,d=100+Math.random()*110;
  G.timeline({onComplete:()=>im.remove()}).fromTo(im,{xPercent:-50,yPercent:-50,scale:.2},{x:Math.cos(a)*d,y:Math.sin(a)*d-50,scale:1,rotation:G.utils.random(-220,220),duration:.75,ease:'power3.out'}).to(im,{y:'+=320',opacity:0,rotation:'+=140',duration:1.8,ease:'power1.in'});});
 confetti(ox,oy,70);}

/* scroll phase */
function scrollFx(){
 const rv=document.querySelectorAll('.rv');
 if(!G||reduce||!window.ScrollTrigger){rv.forEach(e=>{e.style.opacity=1;e.style.transform='none'});$('#fill').style.transform='scaleY(1)';return}
 rv.forEach(e=>G.to(e,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 74%'}}));
 G.utils.toArray('.div img').forEach(e=>G.from(e,{scale:0,rotation:-120,duration:1,ease:'back.out(2)',scrollTrigger:{trigger:e,start:'top 74%'}}));
 G.to('#fill',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 65%',end:'bottom 65%',scrub:.6}});
 G.utils.toArray('.fl').forEach(f=>G.to(f,{scaleY:'random(0.8,1.15)',scaleX:'random(0.85,1.1)',transformOrigin:'50% 100%',duration:.12,repeat:-1,repeatRefresh:true,ease:'none'}));
 G.utils.toArray('.flame').forEach(f=>G.to(f,{scale:'random(0.9,1.08)',duration:.15,repeat:-1,repeatRefresh:true,ease:'none'}));
 if(M&&M.inView&&M.animate){M.inView('#dress',()=>{M.animate('#dress .sw',{opacity:[0,1],scale:[.5,1],y:[20,0]},{delay:M.stagger?M.stagger(.14):0,type:'spring',bounce:.5,duration:1})},{amount:.5})}
 G.to('#spl',{x:-40,rotation:-12,ease:'none',scrollTrigger:{trigger:L,start:'top top',end:'bottom bottom',scrub:1}});
 G.to('#spr',{x:30,rotation:10,ease:'none',scrollTrigger:{trigger:L,start:'top top',end:'bottom bottom',scrub:1}});
 G.to([eb,ef],{y:()=>R.h*0.75,opacity:0,ease:'power1.in',scrollTrigger:{trigger:L,start:()=>`bottom ${Math.round(R.y+R.h*.25)}px`,end:()=>`bottom ${Math.round(R.y*.45)}px`,scrub:.8}});
 G.to('.sign .mc',{scrollTrigger:{trigger:'.sign .mc',start:'top 70%',onEnter:()=>{const r=$('.sign .mc').getBoundingClientRect();confetti(r.left+r.width/2,r.top,60)}}});
 ScrollTrigger.refresh();}

function finish(){
 L.style.clipPath='';G&&G.set(L,{clearProps:'transform,x,y,scale,left,top'});
 L.style.left='';L.style.top='';L.classList.add('flow');$('#main').style.paddingTop=T0+'px';
 $('#intro').remove();document.body.classList.remove('locked');scrollTo(0,0);scrollFx();}

function openIt(){if(opened)return;opened=true;
 if(!G||reduce){$('#flap').style.transform='rotateX(180deg)';$('#eb .envin').appendChild($('#flap'));['#seal','#glint','#hit'].forEach(q=>$(q).remove());
  for(const e of [eb,ef])e.style.transform='none';L.style.transform='none';finish();return}
 G.killTweensOf('#seal,#spl,#spr,#open');
 const tick=()=>clip();G.ticker.add(tick);
 const tl=G.timeline();
 tl.to('#seal',{scale:1.25,duration:.22,ease:'power2.out'})
  .add(burst)
  .to('#seal',{scale:0,rotation:-80,opacity:0,duration:.45,ease:'back.in(2)'})
  .set(['#glint','#hit'],{display:'none'})
  .to('#intro .tap',{opacity:0,duration:.3},'<')
  .to('#flap',{rotationX:180,duration:1.05,ease:'power2.inOut'},'-=.2')
  .add(()=>$('#eb .envin').appendChild($('#flap')),'-=.45')
  .to('#spl',{x:-30,y:-24,rotation:-10,duration:1,ease:'power2.out'},'<-.4')
  .to('#spr',{x:24,y:20,rotation:10,duration:1,ease:'power2.out'},'<')
  .to(L,{y:`-=${S.h*0.55}`,duration:1.1,ease:'power3.out'},'-=.2')
  .add(()=>{const r=ef.getBoundingClientRect();confetti(r.left+r.width/2,r.top,40)},'<.3')
  .addLabel('go','+=.15')
  .to('#intro .wm, #intro .inv, #intro .inv-sub',{y:-60,opacity:0,duration:.8,ease:'power2.in'},'go')
  .to('#intro .dear, #intro .gname, #intro .sorry, #open',{y:60,opacity:0,duration:.7,ease:'power2.in',stagger:.04},'go')
  .to([eb,ef],{x:0,y:0,scale:1,duration:1.4,ease:'expo.inOut'},'go')
  .to(L,{x:0,y:0,scale:1,duration:1.4,ease:'expo.inOut'},'go')
  .to({},{duration:.1,onComplete:()=>{G.ticker.remove(tick);finish()}});
}
$('#open').addEventListener('click',openIt);
$('#seal').addEventListener('click',openIt);
$('#hit').addEventListener('click',openIt);
})(0);
