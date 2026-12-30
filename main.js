const $=s=>document.querySelector(s),mk=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},H=(h)=>{const d=mk('div');d.innerHTML=h;return d};
const lt=(w,o=0)=>[...w].map((ch,i)=>`<span style="--i:${i+o}">${ch==' '?'&nbsp;':ch}</span>`).join('');
document.querySelectorAll('[data-p]').forEach(e=>e.src=P[e.dataset.p]);document.querySelectorAll('[data-s]').forEach(e=>e.src=SI[e.dataset.s]);document.querySelectorAll('[data-v]').forEach(e=>e.src=V[e.dataset.v]);

/* MAGAZINE COVER */
const star=n=>'polygon('+[...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n,r=i%2?42:50;return(50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%'}).join(',')+')';
function cover(th,k){const dk=th=='dk';
 const A=(c,d,an,st,h)=>`<div class="a ${c}" style="--d:${d};--an:${an};${st}">${h}</div>`;
 const hb=(x,bg,r,fg)=>`<span class="hb2" style="--bg:${bg};--r:${r}deg;--fg:${fg||'#fff'}">${x}</span>`;
 const items=dk?['Social media','Short-form video','Event content','Photography','Copy','Analytics'].map(x=>`<span>${x}</span>`):[['Services','#do','04'],['Tools','#tools','08'],['Reels','#reels','12'],['Work','#work','24'],['Photography','#photo','36'],['Contact','#contact','48']].map(([n,h,pg])=>`<a href="${h}">${n} <b>p.${pg}</b></a>`);
 const row='<em>Inside this issue</em>'+items.join('<b>✦</b>')+'<b>✦</b>';
 const sp=(c,x,y,g,d)=>`<span class="spk a" style="--c:${c};left:${x};top:${y};--d:${d};--an:apop">${g}</span>`;
 return `<div class="cv ${th}" style="--k:${k}">
 <div class="dots" style="--c:var(--pink);left:-3vw;top:34%;width:30vw;height:36%;-webkit-mask-image:linear-gradient(90deg,#000,transparent);mask-image:linear-gradient(90deg,#000,transparent)"></div>
 <div class="dots" style="--c:var(--blue);right:-3vw;top:30%;width:26vw;height:34%;-webkit-mask-image:linear-gradient(270deg,#000,transparent);mask-image:linear-gradient(270deg,#000,transparent)"></div>
 ${A('tb ni',.2,'aup','','<span>The Creator Issue</span><span>London * 2026</span><span><b>No. 01</b></span>')}
 <div class="mast" role="heading" aria-level="1" aria-label="Anshu">${[...'ANSHU'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div>
 <img class="cut" style="--d:1.3" src="${CUT}" alt="Anshu Agarwal">
 ${A('cl ni',2.1,'asl','left:3vw;top:40%',`<small>EXCLUSIVE</small>${hb('Event Content','var(--fire)',-3)}${hb('Specialist','var(--gold)',2,'#0a0a0a')}`)}
 ${A('cl ni',2.7,'asl','left:3vw;top:62%',`<small>PLUS</small>${hb('Marketing','var(--blue)',2,'#0a0a0a')}${hb('Generalist','var(--mint)',-2)}`)}
 ${A('cl r xl ni',3.3,'asr','right:3vw;top:40%',`<small>MEET THE</small>${hb('Creator','var(--pink)',3)}`)}
 <div class="bsw a ni" style="--d:3.9;--an:apop;right:2.5vw;top:54%;width:min(15vw,27vh)"><div class="bst" style="clip-path:${star(14)};width:100%"><span>All-in-all<b>Marketing<br>Wizz</b></span></div></div>
 ${A('inset',4.4,'adrop','left:3vw;bottom:12%;--r:-5deg',`<img src="${P[12]}" alt=""><span>Shot by Anshu</span>`)}
 ${A('bar ni',4.7,'aup','right:3vw;bottom:9.5%','<i></i>ANSHU.LDN 0126')}
 ${A('note ni',5,'aup','left:3vw;top:35%;--r:-5deg','(yes, all of it)')}
 <svg class="ar" style="left:15vw;top:35%;--d:5.2;--k:${k}" viewBox="0 0 160 90"><path d="M5 10 C 60 0, 120 20, 140 70 M140 70 L 120 62 M140 70 L 146 48"/></svg>
 ${sp('var(--fire)','2%','22%','✦',3)}${sp('var(--gold)','93%','24%','✺',3.4)}${sp('var(--pink)','27%','72%','+',4)}${sp('var(--blue)','70%','76%','✦',4.2)}${sp('var(--mint)','48%','36%','✧',4.6)}
 <div class="vt">ANSHU AGARWAL * PORTFOLIO 2026</div>
 <div class="ins"><div>${row}${row}${row}</div></div></div>`}
const pg=mk('div','pg');pg.innerHTML=cover('dk',1);$('#intro').prepend(pg);$('#top').innerHTML=cover('lt',.5)+`<div class="rvl" id="rvl">${cover('rv',0)}</div><svg width="0" height="0" style="position:absolute"><clipPath id="liq" clipPathUnits="userSpaceOnUse">${'<circle r="0" cx="-999" cy="-999"/>'.repeat(14)}</clipPath></svg>`;
let done=false;const t0=Date.now(),TOT=8600;
function end(){if(done)return;done=true;$('#top').classList.add('go');$('#intro').classList.add('out');document.body.classList.remove('lock');setTimeout(()=>$('#intro').remove(),1700)}
setInterval(()=>{if(!done)$('#prog').style.width=Math.min(100,(Date.now()-t0)/TOT*100)+'%'},40);
setTimeout(end,TOT);$('#skip').onclick=end;

/* 3D carousel */
(()=>{const car=$('#car'),stg=$('#stage'),cs=[...car.children];let a=0,drag=false,lx=0,v=.25,hov=false;
stg.onpointerdown=e=>{drag=true;lx=e.clientX;stg.style.cursor='grabbing'};addEventListener('pointerup',()=>{drag=false;stg.style.cursor='grab'});
stg.onpointermove=e=>{if(drag){v=(e.clientX-lx)*.4;a+=v;lx=e.clientX}};stg.onpointerenter=()=>hov=true;stg.onpointerleave=()=>hov=false;
(function f(){if(!drag){v+=((hov?0:.25)-v)*.05;a+=v}car.style.transform=`rotateX(-8deg) rotateY(${a}deg)`;const f0=((-a%360)+360)%360;cs.forEach((c,i)=>c.classList.toggle('on',Math.abs(((i*60-f0+540)%360)-180)<30));requestAnimationFrame(f)})()})();
/* tilt + sheen */
document.querySelectorAll('.gc,.cc').forEach(t=>{t.onpointermove=e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.transform=`rotateY(${(x-.5)*20}deg) rotateX(${(.5-y)*20}deg)`;t.style.setProperty('--mx',x*100+'%');t.style.setProperty('--my',y*100+'%')};t.onpointerleave=()=>t.style.transform=''});
/* section titles land in 3D */
document.querySelectorAll('h2').forEach(h=>{let n=0;(function w(el){[...el.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.append(' ');return}const s=mk('span','wd');[...p].forEach(ch=>{const l=mk('span','lh');l.style.setProperty('--i',n++);l.textContent=ch;s.append(l)});f.append(s)});c.replaceWith(f)}else w(c)})})(h)});
/* reels */
const vt=['Food so good','Mac and cheese','Caribbean soul','Birthdays','House party','Travel reel'];
[4,5,2,3,1,0].forEach((k,j)=>{const n=vt[k],f=mk('div','ph'),v=mk('video');f.style.cssText=`--i:${j};--r:${[-3,2,-2,3,-1,2][j]}deg`;v.src=V[k];v.muted=true;v.loop=true;v.playsInline=true;f.append(v);f.insertAdjacentHTML('beforeend',`<span>${n}</span>`);$('#rl').append(f)});
/* photography wheel, automatic */
const gal=[1,12,27,3,9,10,8,14,18,19,7,26,2,0],N=gal.length,wh=$('#wheel'),ww=$('#wheelw'),wi=[],STEP=360/N,DUR=3400;
gal.forEach((i,n)=>{const b=mk('button','wi');b.innerHTML=`<img src="${P[i]}" alt="Photograph by Anshu"><i class="vfc"></i><span class="fc">FRAME ${String(n+1).padStart(2,'0')}</span>`;b.onclick=()=>{$('#lb img').src=P[i];$('#lb').classList.add('on')};wh.append(b);wi.push(b)});
let off=0,tgt=0,act=-1,vis=true,last=0;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(ww);
function prog(){const g=$('#prg');g.classList.remove('go');void g.offsetWidth;g.style.setProperty('--dur',DUR+'ms');g.classList.add('go')}
function step(){if(vis&&!document.hidden){tgt+=STEP;prog()}}
setInterval(step,DUR);prog();
function wf(){const W=ww.clientWidth,H=ww.clientHeight,cy=H*.66,R=Math.min(W*.42,H*.38),ih=Math.min(H*.25,W*.3),iw=ih*.78;
 ww.style.setProperty('--cy',cy+'px');ww.style.setProperty('--iw',iw+'px');ww.style.setProperty('--ih',ih+'px');
 [['rn1',R*2],['rn2',R*2+70],['rn3',R*2-ih*1.5]].forEach(([c,s])=>{const e=$('#'+c);e.style.width=e.style.height=s+'px'});
 off+=(tgt-off)*.07;
 wi.forEach((b,i)=>{let a=((i*STEP-off+540)%360)-180;const A=Math.abs(a),on=A<STEP/2,x=W/2+R*Math.sin(a*Math.PI/180),y=cy-R*Math.cos(a*Math.PI/180),s=on?1.3:Math.max(.62,1-A/300);
  b.style.transform=`translate(${x}px,${y}px) rotate(${a*.7}deg) scale(${s})`;b.style.opacity=Math.max(0,Math.min(1,(125-A)/25));b.style.filter=on?'none':'brightness(.85)';b.style.zIndex=on?20:10-Math.round(A/20);b.style.pointerEvents=A>120?'none':'auto';
  if(on&&act!==i){act=i;wi.forEach((q,j)=>q.classList.toggle('on',j==i));$('#rd2').textContent=String(i+1).padStart(2,'0')+'/'+N;$('#hd2').textContent='FRAME '+String(i+1).padStart(2,'0');$('#rd1').textContent=['f/1.8  1/250  ISO 100','f/2.8  1/500  ISO 200','f/4  1/125  ISO 100','f/1.4  1/1000  ISO 400'][i%4];const ir=$('#iris');ir.style.transform='scale(.45)';setTimeout(()=>ir.style.transform='scale(1)',220)}});
 $('#blades').style.transform=`rotate(${off*3}deg)`;requestAnimationFrame(wf)}
wf();
$('#lb').onclick=()=>$('#lb').classList.remove('on');
/* observers */
const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;
 if(t.tagName=='VIDEO'){e.isIntersecting?t.play().catch(()=>{}):t.pause();return}
 if(!e.isIntersecting||t.classList.contains('in'))return;t.classList.add('in');
 t.querySelectorAll('[data-to]').forEach(c=>{const to=+c.dataset.to,p=c.dataset.pre||'',s=c.dataset.suf||'',st=performance.now();(function f(n){const q=Math.min(1,(n-st)/1800);c.textContent=p+Math.round(to*(1-Math.pow(1-q,3)))+s;if(q<1)requestAnimationFrame(f)})(st)});
 }),{threshold:.3});
document.querySelectorAll('h2,.card,.ph,.edw,.cc,.rl video,.card video').forEach(e=>io.observe(e));
const cards=[...document.querySelectorAll('.card')];
addEventListener('scroll',()=>cards.forEach((c,i)=>{const n=cards[i+1];if(!n)return;const q=Math.max(0,Math.min(1,1-n.getBoundingClientRect().top/innerHeight));c.style.transform=`scale(${1-q*.06})`;c.style.filter=`brightness(${1-q*.5})`}),{passive:true});


/* back cover contact */
{const C=$('#contact'),LI='https://www.linkedin.com/';
const A=(c,d,an,st,h)=>`<div class="a ${c}" style="--d:${d};--an:${an};${st}">${h}</div>`;
const lk=(href,bg,fg,r,ic,txt,cur,ext='')=>`<a class="lkb" href="${href}" ${ext} data-cur="${cur}" style="--bg:${bg};--fg:${fg};--r:${r}deg">${ic}<span>${txt}</span></a>`;
const ENV='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path class="fl2" d="M3 7l9 7 9-7"/></svg>',PH='<svg class="phr" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.25 1z"/></svg>',IN='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13c0-3 5-3 5 0v4"/></svg>';
const sp=(c,x,y,g,d)=>`<span class="spk a" style="--c:${c};left:${x};top:${y};--d:${d};--an:apop">${g}</span>`;
const row='<em>Say hello</em>'+['Let’s collab','Brief me','Event content','Marketing','Creator'].map(x=>`<span>${x}</span>`).join('<b>✦</b>')+'<b>✦</b>';
C.innerHTML=`<div class="cv ct" style="--k:.7">
 <div class="dots" style="--c:var(--sky);left:-3vw;top:34%;width:30vw;height:36%;-webkit-mask-image:linear-gradient(90deg,#000,transparent);mask-image:linear-gradient(90deg,#000,transparent)"></div>
 <div class="dots" style="--c:var(--red);right:-3vw;top:30%;width:26vw;height:34%;-webkit-mask-image:linear-gradient(270deg,#000,transparent);mask-image:linear-gradient(270deg,#000,transparent)"></div>
 ${A('tb ni',.2,'aup','','<span>The Final Page</span><span>Let’s work together</span><span><b>Back cover</b></span>')}
 <div class="mast" role="heading" aria-level="2" aria-label="Hello">${[...'HELLO'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div>
 <img class="cut" style="--d:1.3" src="${CUT}" alt="Anshu Agarwal">
 ${A('cl c1 ni',2.1,'asl','left:3vw;top:47%',`<small>SLIDE INTO MY INBOX</small>${lk('mailto:anshuag5195@gmail.com','var(--red)','#fff',-2,ENV,'anshuag5195@gmail.com','Send an email')}`)}
 ${A('cl c2 ni',2.7,'asl','left:3vw;top:66%',`<small>RING ME, LET’S TALK</small>${lk('tel:+447743035905','var(--sky)','#0a0a0a',2,PH,'+44 7743 035905','Call now')}`)}
 ${A('cl c3 r ni',3.3,'asr','right:3vw;top:47%',`<small>LET’S LINK UP</small>${lk(LI,'#fff','#0a0a0a',2,IN,'Connect on LinkedIn','Open LinkedIn','target="_blank" rel="noopener"')}`)}
 <div class="bsw a ni" style="--d:3.9;--an:apop;right:2.5vw;top:62%;width:min(16vw,29vh)"><div class="bst" style="clip-path:${star(14)};width:100%"><span>Creating since<b id="yr">2023</b>with you ✦</span></div></div>
 ${A('bub ni',4.6,'apop','left:57vw;top:47%;--r:3deg','Got a launch coming up?')}
 ${A('bub ni',5.2,'apop','left:62vw;top:62%;--r:-3deg','Let’s make it unmissable.')}
 ${sp('var(--red)','2%','24%','✦',3)}${sp('var(--sky)','93%','26%','✺',3.4)}${sp('#fff','28%','78%','+',4)}${sp('var(--red)','66%','30%','✧',4.4)}
 <div class="ins"><div>${row}${row}${row}</div></div></div>`;
const yr=$('#yr');let st=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!st){st=true;C.classList.add('go');[2024,2025,2026].forEach((y,k)=>setTimeout(()=>{yr.textContent=y;yr.classList.remove('flp');void yr.offsetWidth;yr.classList.add('flp')},3300+k*650))}},{threshold:.3}).observe(C)}

/* v8 interactive */
{/* cursor */
const cu=$('#cur'),rg=cu.querySelector('.r'),dt=cu.querySelector('.d'),lb=$('#curl');let mx=innerWidth/2,my=innerHeight/2,rx2=mx,ry2=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;const t2=e.target.closest&&e.target.closest('a,button,.chip,.vx,.wi,.cc,.f3,.nd,.cut,.tile,#skip,.cd');cu.classList.toggle('h',!!t2);const c=e.target.closest&&e.target.closest('[data-cur]');lb.textContent=c?c.dataset.cur:'';cu.classList.toggle('l',!!c)});
(function f(){rx2+=(mx-rx2)*.18;ry2+=(my-ry2)*.18;rg.style.transform=`translate(${rx2}px,${ry2}px)`;dt.style.transform=`translate(${mx}px,${my}px)`;lb.style.transform=`translate(${rx2}px,${ry2}px)`;requestAnimationFrame(f)})()}
{/* liquid cursor reveal */
const T=$('#top'),cs=[...document.querySelectorAll('#liq circle')],N=cs.length,pts=cs.map(()=>({x:-999,y:-999}));let mx=-999,my=-999,on=false,R=0,big=0,vis=true;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(T);
T.addEventListener('pointermove',e=>{const r=T.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;on=true});T.addEventListener('pointerleave',()=>on=false);T.addEventListener('pointerdown',()=>big=1);
(function f(){if(vis){R+=((on?130:0)-R)*.12;big*=.94;pts.forEach((p,i)=>{const tx=i?pts[i-1].x:mx,ty=i?pts[i-1].y:my;if(p.x<-900){p.x=mx;p.y=my}const k=i?.4:.3;p.x+=(tx-p.x)*k;p.y+=(ty-p.y)*k;const c=cs[i];c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',Math.max(0,(R+big*170)*(1-i/N*.7)))})}requestAnimationFrame(f)})()}
{/* particle disintegration */
const T=$('#top'),c0=T.querySelector('.cv.lt .cut');c0.dataset.cur='Click to disintegrate';let busy=false;
T.addEventListener('click',e=>{const c=e.target.closest('.cut');if(!c||busy||!c.closest('.lt'))return;busy=true;
 const r=c.getBoundingClientRect(),tr=T.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height),of=mk('canvas');of.width=w;of.height=h;const o=of.getContext('2d');o.drawImage(c,0,0,w,h);const d=o.getImageData(0,0,w,h).data,ps=[];
 for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const i=(y*w+x)*4;if(d[i+3]>140)ps.push({x,y,r:d[i],g:d[i+1],b:d[i+2],vx:(Math.random()*2-.35)*220+((x/w)-.5)*60,vy:(Math.random()-.8)*260,dl:x/w*.5})}
 const cv=mk('canvas');cv.width=w;cv.height=h;cv.style.cssText=`position:absolute;z-index:4;pointer-events:none;left:${r.left-tr.left}px;top:${r.top-tr.top}px;width:${w}px;height:${h}px`;T.append(cv);const cx=cv.getContext('2d');c.style.visibility='hidden';const t0=performance.now();
 (function f(n){const s=(n-t0)/1000;cx.clearRect(0,0,w,h);const im=cx.createImageData(w,h),b=im.data;
  ps.forEach(p=>{const q=Math.max(0,s-p.dl);let k,a;if(q<1.3){const u=q/1.3;k=1-Math.pow(1-u,3);a=1-u*.92}else{const u=Math.min(1,(q-1.5)/1.3);k=u<0?1:1-(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2);a=.08+Math.max(0,u)*.92}
   const px=Math.round(p.x+p.vx*k*2.2),py=Math.round(p.y+p.vy*k*2.2+k*k*60);for(let yy=0;yy<3;yy++)for(let xx=0;xx<3;xx++){const X=px+xx,Y=py+yy;if(X<0||Y<0||X>=w||Y>=h)continue;const j=(Y*w+X)*4;b[j]=p.r;b[j+1]=p.g;b[j+2]=p.b;b[j+3]=a*255}});
  cx.putImageData(im,0,0);if(s<3.1)requestAnimationFrame(f);else{cv.remove();c.style.visibility='';busy=false}})(t0)})}
{/* arsenal physics */
const IC={instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',tiktok:'<path d="M14 3v11a4 4 0 1 1-4-4"/><path d="M14 3c.5 3 2.5 4.5 5 4.5"/>',pinterest:'<path d="M9 21V4h4.5a4 4 0 0 1 0 8H9"/>',pinterest2:'<path d="M9 21V4h4.5a4 4 0 0 1 0 8H9"/>',facebook:'<path d="M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-3 0-4 2-4 4v3H8v3h3v8z"/>',wix:'<path d="M3 7l3 10 3-8 3 8 3-10 3 10"/>',crm:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><path d="M16 11a3 3 0 1 0 0-6M17 14c3 .5 4 3 4 6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',scheduling:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>',copywriting:'<path d="M4 20l1-4L17 4l3 3L8 19z"/><path d="M14 7l3 3"/>',insights:'<path d="M5 20V10M12 20V4M19 20v-8"/>',analytics:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',research:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>'};
const ICN={instagram:'Instagram',tiktok:'TikTok',pinterest:'Pinterest',pinterest2:'Pinterest Analytics',facebook:'Facebook',wix:'Wix',crm:'CRM',email:'Email marketing',scheduling:'Scheduling',copywriting:'Copywriting',insights:'IG Insights',analytics:'Wix Analytics',research:'Market research'};
const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
const pit=$('#pit'),names=['instagram','tiktok','pinterest','facebook','wix','crm','email','scheduling','copywriting','insights','analytics','research','pinterest2'],pal=[['var(--red)','#fff'],['#fff','#000'],['var(--sky)','#000'],['#000','#fff']],bs=[];
names.forEach((n,i)=>{const e=mk('div','chip'+(i%4==3?' k':''));e.innerHTML=svg(n)+`<span>${ICN[n]}</span>`;e.dataset.cur=ICN[n];e.style.cssText+=`--bg:${pal[i%4][0]};--fg:${pal[i%4][1]}`;pit.append(e);bs.push({e,x:0,y:-300,vx:0,vy:0,w:0,h:0,live:false,drag:false,rot:0})});
document.querySelectorAll('.fb[data-ic]').forEach(f=>{f.innerHTML=f.dataset.ic.split(',').map(k=>`<div class="ic">${svg(k)}<span>${ICN[k]}</span></div>`).join('')});
let spawned=false,pv=false;new IntersectionObserver(en=>{pv=en[0].isIntersecting;if(pv&&!spawned){spawned=true;const W=pit.clientWidth;bs.forEach((b,i)=>{b.w=b.e.offsetWidth;b.h=b.e.offsetHeight;setTimeout(()=>{b.x=Math.random()*(W-b.w);b.y=-b.h-10;b.vy=0;b.vx=(Math.random()-.5)*200;b.live=true},i*220)})}},{threshold:.25}).observe(pit);
$('#shake').onclick=()=>bs.forEach(b=>{b.vy=-1100-Math.random()*700;b.vx=(Math.random()-.5)*1200});
bs.forEach(b=>{let sx,sy,ox,oy,lx,ly,lt,mv=0,t0;b.e.onpointerdown=e=>{e.preventDefault();b.e.setPointerCapture(e.pointerId);const r=pit.getBoundingClientRect();b.drag=true;b.e.classList.add('drag');ox=e.clientX-r.left-b.x;oy=e.clientY-r.top-b.y;lx=e.clientX;ly=e.clientY;lt=performance.now();mv=0;t0=lt;b.vx=b.vy=0};
 b.e.onpointermove=e=>{if(!b.drag)return;const r=pit.getBoundingClientRect(),n=performance.now(),dt=Math.max(1,n-lt)/1000;const nx=Math.min(Math.max(0,e.clientX-r.left-ox),r.width-b.w),ny=Math.min(Math.max(-40,e.clientY-r.top-oy),r.height-b.h);b.vx=(b.vx*.5+((nx-b.x)/dt)*.5);b.vy=(b.vy*.5+((ny-b.y)/dt)*.5);mv+=Math.abs(nx-b.x)+Math.abs(ny-b.y);b.x=nx;b.y=ny;lt=n};
 b.e.onpointerup=()=>{b.drag=false;b.e.classList.remove('drag');if(mv<8&&performance.now()-t0<400){b.vy=-1200-Math.random()*500;b.vx=(Math.random()-.5)*900}else{b.vx=Math.max(-2600,Math.min(2600,b.vx));b.vy=Math.max(-2600,Math.min(2600,b.vy))}}});
let lt2=performance.now();(function f(n){const dt=Math.min(.033,(n-lt2)/1000);lt2=n;if(pv&&spawned){const W=pit.clientWidth,H=pit.clientHeight;bs.forEach(b=>{if(!b.live||b.drag)return;b.vy+=2200*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.997});
 for(let it=0;it<3;it++){bs.forEach(b=>{if(!b.live)return;if(b.x<0){b.x=0;b.vx=Math.abs(b.vx)*.4}if(b.x+b.w>W){b.x=W-b.w;b.vx=-Math.abs(b.vx)*.4}if(b.y+b.h>H){b.y=H-b.h;b.vy=b.vy>60?-b.vy*.3:0;b.vx*=.92}});
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const A=bs[i],B=bs[j];if(!A.live||!B.live)continue;const ox=Math.min(A.x+A.w,B.x+B.w)-Math.max(A.x,B.x),oy=Math.min(A.y+A.h,B.y+B.h)-Math.max(A.y,B.y);if(ox<=0||oy<=0)continue;const wa=A.drag?0:1,wb=B.drag?0:1,ws=wa+wb;if(!ws)continue;
   if(ox<oy){const s=A.x<B.x?-1:1;A.x+=s*ox*wa/ws;B.x-=s*ox*wb/ws;const rv=(A.vx-B.vx)*s;if(rv<0){const im=-rv*1.3/2;A.vx+=s*im*wa;B.vx-=s*im*wb}}
   else{const s=A.y<B.y?-1:1;A.y+=s*oy*wa/ws;B.y-=s*oy*wb/ws;const rv=(A.vy-B.vy)*s;if(rv<0){const im=-rv*1.15/2;A.vy+=s*im*wa;B.vy-=s*im*wb}}}}
 bs.forEach(b=>{b.rot+=((Math.max(-9,Math.min(9,b.vx*.012)))-b.rot)*.2;b.e.style.transform=`translate(${b.x}px,${b.y}px) rotate(${b.rot}deg)`})}requestAnimationFrame(f)})(lt2);
document.querySelectorAll('.f3').forEach(f=>f.onclick=()=>f.classList.toggle('fl'));}
{/* build scenes */
const bp=$('#bpin'),stg=$('.bst2'),RL=$('#rail'),N5=5,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mkc=(n)=>[...Array(n)];
const defs=[
{c:'s1',t:'Research',n:'01',h:`<div class="gr">${mkc(98).map(()=>'<i></i>').join('')}</div><div class="sbar"></div><svg class="mag" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/></svg><b class="tg" style="left:16%;top:30%">Audience</b><b class="tg" style="left:44%;top:62%">Competitors</b><b class="tg" style="left:68%;top:36%">Trends</b>`,u(s,lp){const c=[...s.querySelectorAll('.gr i')];c.forEach((e,i)=>e.classList.toggle('hit',(i%14)/14<lp));s.querySelector('.sbar').style.left=(8+lp*87)+'%';const m=s.querySelector('.mag');m.style.transform=`translate(${lp*stg.clientWidth*.82}px,${stg.clientHeight*(.42+Math.sin(lp*9)*.14)}px) rotate(${lp*40}deg)`;[...s.querySelectorAll('.tg')].forEach((e,i)=>e.classList.toggle('on',lp>[.22,.5,.74][i]))}},
{c:'s2',t:'Plan',n:'02',h:`<div class="cal">${mkc(35).map((_,i)=>{const k=[['Reel','var(--red)'],['Post','var(--sky)','#000'],['','transparent'],['Event','#fff','#000'],['Post','var(--sky)','#000'],['Reel','var(--red)'],['','transparent']][i%7];return `<i style="--cc:${k[1]};--ct:${k[2]||'#fff'}">${i+1}${k[0]?`<b>${k[0]}</b>`:''}</i>`}).join('')}</div>`,u(s,lp){[...s.querySelectorAll('.cal i')].forEach((e,i)=>e.classList.toggle('f',i/35<lp*1.08))}},
{c:'s3',t:'Create',n:'03',h:`<div class="pol3" style="left:5%;top:30%;rotate:-8deg"><img src="${P[12]}" alt=""></div><div class="pol3" style="right:5%;top:48%;rotate:7deg"><img src="${P[27]}" alt=""></div>${[[V[1],'24%',-6],[V[4],'41%',0],[V[0],'58%',6]].map(([v,x,r])=>`<div class="p3" style="left:${x};rotate:${r}deg"><video src="${v}" muted loop playsinline autoplay></video></div>`).join('')}`,u(s,lp){[...s.querySelectorAll('.p3')].forEach((e,i)=>{const q=cl(lp*1.5-i*.18);e.style.transform=`translateY(${(1-q)*105}vh)`});[...s.querySelectorAll('.pol3')].forEach((e,i)=>{const q=cl(lp*2-.2);e.style.transform=`translateX(${(i?1:-1)*(1-q)*60}vw) rotate(${(1-q)*(i?25:-25)}deg)`})}},
{c:'s4',t:'Launch',n:'04',h:`<svg class="trail" viewBox="0 0 100 60" preserveAspectRatio="none"><path pathLength="1" d="M5 52 Q 40 0 95 14"/></svg><svg class="pl" viewBox="0 0 24 24"><path d="M2 12L22 3l-6 18-4-8z"/></svg><div class="tk">ADMIT ONE</div><div class="live">LIVE</div>${mkc(40).map((_,i)=>`<i class="cf2" style="left:88%;top:20%;--c:${['#EB2F33','#fff','#000','#03203D'][i%4]};--x:${(Math.random()*60-50)}vw;--y:${(Math.random()*70-10)}vh"></i>`).join('')}`,u(s,lp){const q=cl(lp*1.1),P0=[5,52],P1=[40,0],P2=[95,14],B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];const [x,y]=B(q),[x2,y2]=B(Math.min(1,q+.02));const pl=s.querySelector('.pl');pl.style.left=x+'%';pl.style.top=(y/60*100)+'%';pl.style.rotate=(Math.atan2((y2-y)/60*stg.clientHeight,(x2-x)/100*stg.clientWidth)*180/Math.PI-20)+'deg';s.querySelector('.trail path').style.strokeDashoffset=1-q;s.classList.toggle('boom',lp>.85);s.querySelector('.live').style.opacity=lp>.6?1:0}},
{c:'s5',t:'Measure',n:'05',h:`<div class="bars5">${[28,44,36,58,52,74,86,100].map((h,i)=>`<i data-h="${h}" style="--c:${i%3==0?'var(--red)':i%3==1?'var(--sky)':'#fff'}"></i>`).join('')}</div><svg class="line5" viewBox="0 0 100 60" preserveAspectRatio="none"><path pathLength="1" d="M0 52 L14 46 L28 49 L43 34 L57 38 L72 20 L86 12 L100 2"/></svg><div class="big5"><span id="cnt5">+0%</span><small>follower growth at Mama Ky</small></div>`,u(s,lp){s.querySelectorAll('.bars5 i').forEach(e=>e.style.height=(e.dataset.h*cl(lp*1.3)*.9)+'%');s.querySelector('.line5 path').style.strokeDashoffset=1-cl(lp*1.1);s.querySelector('#cnt5').textContent='~+'+Math.round(20*cl(lp*1.2))+'%'}}];
const SC=defs.map(d=>{const e=mk('div','bsc '+d.c);e.innerHTML=`${d.h}<span class="num">${d.n}</span><h3>${d.t}</h3>`;stg.append(e);RL.append(mk('i'));return{e,u:d.u}});
let last=-1;function bf(){const r=bp.getBoundingClientRect(),p=cl(-r.top/(bp.offsetHeight-innerHeight));const cur=Math.min(N5-1,Math.floor(p*N5));if(cur!==last){last=cur;[...RL.children].forEach((i,k)=>i.classList.toggle('on',k==cur))}
 SC.forEach((o,i)=>{const rev=i==0?1:cl((p*N5-i+.35)/.5);const nx=i<N5-1?cl((p*N5-(i+1)+.35)/.5):0;o.e.style.visibility=(rev>0&&nx<1)?'visible':'hidden';o.e.style.clipPath=rev>=1?'none':`circle(${rev*150}% at 50% 60%)`;if(rev>0)o.u(o.e,cl((p*N5-i-.15)/.85))})}
addEventListener('scroll',bf,{passive:true});addEventListener('resize',bf);bf()}
{/* inspiration wall */
const wall=$('#wall'),wr=[];for(let r=0;r<4;r++){const row=mk('div','wr'+(r%2?' rv':'')),inn=mk('div','in2');inn.style.setProperty('--t',[64,80,58,72][r]+'s');const items=VB.filter((_,i)=>i%4==r);[...items,...items].forEach(s=>{const f=mk('figure','vx');f.innerHTML=`<img src="${s}" alt="Inspiration">`;f.onclick=()=>{$('#lb img').src=s;$('#lb').classList.add('on')};inn.append(f)});row.append(inn);wall.append(row);wr.push(row)}
function wf(){const ww=$('#wallw'),rc=ww.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-rc.top)/(innerHeight*.85)));wall.style.transform=`rotateX(${70-50*p}deg) rotateZ(${-7*p}deg) scale(${.8+.32*p})`;wall.style.opacity=.15+.85*p;wr.forEach((r,i)=>r.style.setProperty('--sx',((i%2?-1:1)*rc.top*.4)+'px'))}
addEventListener('scroll',wf,{passive:true});wf()}
{/* flythrough + hyperspace tunnel */
const fly=$('#fly'),sc=$('#scene'),cv=$('#warp'),cx=cv.getContext('2d'),FR=14,GAP=420,LL=FR*GAP;const fr=[...Array(FR)].map((_,i)=>{const d=mk('div','fr');d.style.setProperty('--c',['var(--red)','var(--sky)','#fff'][i%3]);sc.append(d);return d});
const PN=[['Events','Live, on-site, on-brand',P[22],'var(--red)',-1],['Content','Reels, copy, culture',SI[1],'var(--sky)',1],['Culture','Travel, food, music',P[27],'var(--navy)',-1],['Marketing Wizz','All in all, that’s me',CUT,'var(--navy)',0]];
const pn=PN.map(([h,s,src,c,sd],i)=>{const d=mk('div','pn'+(i==3?' cu':''));d.style.setProperty('--c',c);d.innerHTML=`<img src="${src}" alt=""><div>${h}<small>${s}</small></div>`;sc.append(d);return{d,z:1700+i*1600,sd}});
const DEPTH=pn[3].z+1700;let W=0,H=0;const rz=()=>{W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight};rz();addEventListener('resize',rz);
const st=[...Array(260)].map(()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));let pp=0,sv=0,vis=true;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(fly);
(function f(){if(vis){const r=fly.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(fly.offsetHeight-innerHeight)));sv+=(Math.abs(p-pp)*60-sv)*.1;pp=p;const cam=p*DEPTH;
 fr.forEach((d,i)=>{const f2=((i*GAP-cam)%LL+LL)%LL;d.style.transform=`translateZ(${-f2}px) rotate(${cam*.012+i*4}deg)`;d.style.opacity=Math.min(1,f2/300)*Math.min(1,(LL-f2)/900)});
 pn.forEach(o=>{const dd=o.z-cam;if(dd<-350||dd>4300){o.d.style.opacity=0;return}const x=o.sd*innerWidth*.2;o.d.style.transform=`translate3d(calc(-50% + ${x}px),-50%,${-dd}px) rotateY(${-o.sd*14}deg)`;o.d.style.opacity=Math.max(0,Math.min(1,(4300-dd)/1400,(dd+350)/500))});
 $('#fh1').style.opacity=Math.max(0,1-p*9);$('#fh2').style.opacity=Math.max(0,Math.min(1,(p-.9)*12));
 cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(0,0,W,H);const sp=.003+sv*.05;st.forEach(s=>{const z0=s.z;s.z-=sp;if(s.z<=.02){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1;return}const x1=W/2+s.x/z0*W*.18,y1=H/2+s.y/z0*W*.18,x2=W/2+s.x/s.z*W*.18,y2=H/2+s.y/s.z*W*.18;cx.strokeStyle=(s.x>0)?'rgba(99,156,197,.9)':'rgba(235,47,51,.9)';cx.lineWidth=Math.min(3,1+(1-s.z)*2);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()})}requestAnimationFrame(f)})()}

{const cu=$('#cur'),lb=$('#curl');let lx=0,ly=0;addEventListener('pointermove',e=>{lx=e.clientX;ly=e.clientY},{passive:true});addEventListener('scroll',()=>{const el=document.elementFromPoint(lx,ly),c=el&&el.closest('[data-cur]');lb.textContent=c?c.dataset.cur:'';cu.classList.toggle('l',!!c);cu.classList.toggle('h',!!(el&&el.closest('a,button,.chip,.vx,.wi,.cc,.f3,.nd,.cut,#skip,.cd')))},{passive:true})}
