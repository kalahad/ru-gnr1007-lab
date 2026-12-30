/* station-common.js — ใช้ร่วมกันของห้องสถานีสูบน้ำ ภาค 1 (บทที่ 3) และภาค 2 (บทที่ 5)
 * ดูแล 4 เรื่อง: สลับภาษา ไทย/อังกฤษ · โหมดมืด/สว่าง · ภาพสถานี (ฝน ประตูน้ำ ปั๊ม) · เกม 10 ข้อ
 * ข้อความสองภาษาเขียนเป็น ['ไทย','English'] หรือใส่ data-en ในแท็ก HTML */
(function(){
'use strict';
const R=document.documentElement,get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const dark=()=>R.dataset.theme==='dark';
R.dataset.theme=get('gnr1007_theme')||R.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
R.lang=get('gnr1007_lang')==='en'?'en':'th';
const hooks=[],ST=window.ST={};
ST.L=a=>Array.isArray(a)?a[R.lang==='en'?1:0]:a;
const $=ST.$=i=>document.getElementById(i);
ST.el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=ST.L(x);return e};
ST.say=(e,t,c)=>{e.textContent=t?ST.L(t):'';e.className='say '+(c||'')};
ST.onLang=f=>hooks.push(f);
function lang(){document.querySelectorAll('[data-en]').forEach(e=>{if(e._th===undefined)e._th=e.innerHTML;e.innerHTML=R.lang==='en'?e.dataset.en:e._th});
 const b=document.querySelector('.bookBar div');if(b&&ST.book){if(b._th===undefined)b._th=b.innerHTML;b.innerHTML=R.lang==='en'?ST.book:b._th}
 $('bLang').textContent=R.lang==='en'?'ไทย':'English';theme();hooks.forEach(f=>f())}
/* แถบหัวข้อ: บอกจำนวน ตำแหน่งปัจจุบัน และลิงก์ไปแต่ละส่วน */
function toc(){const nav=$('toc'),secs=[...document.querySelectorAll('.wrap>section')],as=[...nav.querySelectorAll('a')];let cur=-1;
 const upd=f=>{const lim=nav.offsetHeight+60;let i=0;secs.forEach((x,k)=>{if(x.getBoundingClientRect().top<=lim)i=k});if(innerHeight+scrollY>=R.scrollHeight-4&&scrollY>0)i=secs.length-1;
  if(i===cur&&!f)return;cur=i;as.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));$('tocn').textContent=ST.L([`หัวข้อ ${i+1} จาก ${secs.length}`,`Part ${i+1} of ${secs.length}`]);
  const l=nav.querySelector('.links');l.scrollLeft=as[i].offsetLeft-l.offsetLeft-12};
 let w=false;addEventListener('scroll',()=>{if(!w){w=true;requestAnimationFrame(()=>{w=false;upd()})}},{passive:true});addEventListener('resize',()=>upd());ST.onLang(()=>upd(true));upd(true)}
function theme(){$('bTheme').textContent=ST.L(dark()?['โหมดสว่าง','Light mode']:['โหมดมืด','Dark mode'])}
document.addEventListener('DOMContentLoaded',()=>{
 $('bLang').addEventListener('click',()=>{R.lang=R.lang==='en'?'th':'en';put('gnr1007_lang',R.lang);lang()});
 $('bTheme').addEventListener('click',()=>{R.dataset.theme=dark()?'light':'dark';put('gnr1007_theme',R.dataset.theme);theme()});
 toc();new MutationObserver(theme).observe(R,{attributes:true,attributeFilter:['data-theme']});lang()});
/* เกณฑ์ฝนใน 24 ชั่วโมงของกรมอุตุนิยมวิทยา: 0.1-10 เล็กน้อย, 10.1-35 ปานกลาง, 35.1-90 หนัก, 90.1 ขึ้นไป หนักมาก */
ST.band=r=>r<.1?['ไม่มีฝน','No rain']:r<=10?['ฝนเล็กน้อย','Light rain']:r<=35?['ฝนปานกลาง','Moderate rain']:r<=90?['ฝนหนัก','Heavy rain']:['ฝนหนักมาก','Very heavy rain'];
const ND=220,Y=v=>290-v*76;
ST.scene=function(host,o){
 let d='';for(let i=0;i<ND;i++){const x=-40+(i*.5698403%1)*650,f=(.5+i*.7548777)%1;d+=`<line class="drop" x1="${x.toFixed(1)}" y1="0" x2="${(x-2.4).toFixed(1)}" y2="16" style="transform:translate(0,${(f*250).toFixed(0)}px);animation-delay:calc(var(--d,1s) * -${f.toFixed(3)})"/>`}
 host.innerHTML=`<svg class="scene" viewBox="-46 0 652 340" role="img">
<rect class="sky" x="-46" width="652" height="340"/><circle class="sun" cx="505" cy="38" r="20"/><rect class="gloom" x="-46" width="652" height="340"/>
<g class="cl1 cloud"><ellipse cx="350" cy="16" rx="60" ry="20"/><ellipse cx="395" cy="24" rx="44" ry="16"/></g><g class="cl2 cloud"><ellipse cx="470" cy="14" rx="66" ry="22"/><ellipse cx="520" cy="26" rx="46" ry="17"/></g><g class="cl3 cloud"><ellipse cx="170" cy="8" rx="70" ry="22"/><ellipse cx="560" cy="6" rx="60" ry="26"/><ellipse cx="290" cy="4" rx="60" ry="18"/></g>
<g class="rain" stroke-linecap="round">${d}</g>
<path class="bank" d="M-46 90H20V290H540V84H606V340H-46Z"/><rect class="w1" x="20" width="210"/><rect class="w2" x="280" width="260"/><rect class="wall" x="230" y="84" width="50" height="206"/><path class="ink" d="M20 90V290H540V84" stroke-width="4"/>
<rect class="hole w1" x="230" y="214" width="50" height="74"/><g class="flowg"><path class="flow" d="M238 252h30M258 242l11 10l-11 10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
<g data-k="gate"><g class="gatebox"><rect class="gate" x="237" y="210" width="36" height="79" rx="3" stroke-width="3"/><path d="M243 230h24M243 250h24M243 270h24" stroke="#f3f6fc" stroke-width="3"/></g><rect class="hit" x="226" y="200" width="58" height="92" rx="6"/></g>
<g data-k="name"><rect class="sign" x="20" y="14" width="104" height="40" rx="6" stroke-width="3"/><text class="signt" x="72" y="42" font-size="24" font-weight="800" text-anchor="middle">ST-01</text><rect class="hit" x="16" y="10" width="112" height="48" rx="8"/></g>
<g data-k="status"><rect x="36" y="100" width="18" height="38" fill="#c0392b"/><rect x="36" y="138" width="18" height="38" fill="#e8a21c"/><rect x="36" y="176" width="18" height="114" fill="#2e8b4d"/><path class="ptr inkf"/><rect class="hit" x="28" y="92" width="48" height="198" rx="6"/></g>
<g data-k="level"><path class="ink" d="M126 90H230" stroke-width="4"/><rect x="96" y="80" width="32" height="20" rx="4" fill="#8a5cc4"/><path class="beam" stroke="#8a5cc4" stroke-width="3" stroke-dasharray="6 6"/><rect class="hit" x="84" y="70" width="56" height="42" rx="6"/></g>
<g data-k="pumpOn" class="pg"><path d="M186 240V126H318M134 240V196H186" fill="none" stroke="#d1561c" stroke-width="10"/><circle cx="186" cy="250" r="23" fill="#d1561c"/><circle cx="134" cy="250" r="23" fill="#d1561c"/><path class="spin" d="M186 234V266M170 250H202" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path class="spin" d="M134 234V266M118 250H150" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g class="jet"><path class="fallw" fill="none" stroke="#a8d2f7" stroke-width="10"/><path class="flow" d="M328 126h30M346 116l12 10l-12 10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><rect class="hit" x="106" y="118" width="110" height="162" rx="8"/></g>
<g data-k="rain"><path d="M240 12H270L264 40H246Z" fill="#dff3f1" stroke="#0b7a75" stroke-width="3"/><path class="cup" fill="#2563a8"/><rect class="hit" x="232" y="6" width="46" height="37" rx="6"/></g>
<g data-k="struct"><rect x="232" y="44" width="46" height="40" rx="4" fill="#1c2333" stroke="#8d99b3" stroke-width="2"/><circle class="lamp" cx="255" cy="64" r="12"/><rect class="hit" x="228" y="44" width="54" height="42" rx="6"/></g>
<g data-k="width"><path class="ink" d="M24 308H226M34 300l-10 8l10 8M216 300l10 8l-10 8" stroke-width="3"/><text class="cap c1" x="125" y="334" font-size="20" font-weight="700" text-anchor="middle"></text><rect class="hit" x="18" y="298" width="214" height="40" rx="6"/></g>
<g class="scale">${[[20,-1,"end"],[540,1,"start"]].map(([x,k,an])=>`<path class="ink" stroke-width="2" d="${Array.from({length:26},(_,i)=>`M${x} ${(290-i*7.6).toFixed(1)}h${k*(i%5?5:11)}`).join("")}"/>`+[0,.5,1,1.5,2,2.5].map(m=>`<text class="cap num" data-m="${m}" x="${x+k*15}" y="${290-m*76}" dy=".35em" text-anchor="${an}">${m}</text>`).join("")).join("")}<text class="cap num unit" x="-13" y="318" text-anchor="middle"></text><text class="cap num unit" x="573" y="318" text-anchor="middle"></text></g>
<g class="tag ta"><path d="M20 0L8 -13H-44V13H8Z"/><text class="num" x="-19" dy=".35em" text-anchor="middle"></text></g><g class="tag tb"><path d="M540 0L552 -13H604V13H552Z"/><text class="num" x="579" dy=".35em" text-anchor="middle"></text></g>
<text class="cap c2" x="410" y="334" font-size="20" font-weight="700" text-anchor="middle"></text></svg>`;
 const s=host.firstChild,q=c=>s.querySelector(c);
 if(o.pick)s.querySelectorAll('g[data-k]').forEach(g=>g.addEventListener('click',()=>o.pick(g.dataset.k)));else s.querySelectorAll('g[data-k]').forEach(g=>g.removeAttribute('data-k'));
 const dr=[...s.querySelectorAll('.drop')];
 return v=>{const a=Y(v.canal),b=Y(v.river),r=v.rain,A=(c,k,x)=>q(c).setAttribute(k,x);
  s.setAttribute('aria-label',ST.L(['ภาพตัดขวางสถานีสูบน้ำ คลองอยู่ซ้าย คันกั้นน้ำและประตูน้ำอยู่กลาง แม่น้ำอยู่ขวา','Cross-section of a pumping station: canal on the left, flood wall and gate in the middle, river on the right']));
  A('.w1','y',a);A('.w1','height',290-a);A('.w2','y',b);A('.w2','height',290-b);
  A('.ptr','d','M56 '+a+'l16 -9v18z');A('.beam','d','M112 104V'+Math.max(106,a-3));
  A('.lamp','fill',['#46b86b','#f0b030','#e2513f'][v.zone]);
  q('.pg').classList.toggle('pumping',v.pump);q('.jet').style.visibility=v.pump?'visible':'hidden';A('.fallw','d',b>130?'M318 126V'+b:'M318 126h1');
  q('.gatebox').style.transform=v.gate?'translateY(-72px)':'';q('.hole').style.visibility=q('.flowg').style.visibility=v.gate?'visible':'hidden';
  const hy=Math.max(214,a);A('.hole','y',hy);A('.hole','height',288-hy);q('.flowg').setAttribute('transform','translate(0,'+Math.max(0,hy-236)+')');
  const n=r<.1?0:Math.round(4+(ND-4)*Math.pow(Math.min(1,r/120),.85)),len=7+r*.13;q('.rain').style.setProperty('--d',(1.25-Math.min(r,120)*.0065).toFixed(2)+'s');q('.rain').setAttribute('stroke-width',(1.5+r/55).toFixed(2));
  dr.forEach((l,i)=>{l.style.display=i<n?'':'none';l.setAttribute('y2',len)});s.dataset.drops=n;
  A('.gloom','opacity',Math.min(.62,r*.0056).toFixed(3));A('.sun','opacity',r<.1?1:Math.max(0,1-r/25).toFixed(2));
  A('.cl1','opacity',r<.1?.25:Math.min(1,.5+r/40));A('.cl2','opacity',r<=10?0:Math.min(1,.4+r/60));A('.cl3','opacity',r<=35?0:Math.min(1,.4+r/120));
  const c=26*Math.min(1,r/120);A('.cup','d',c<.3?'':`M${246-c*.214} ${39-c}H${264+c*.214}L264 39H246Z`);
  [['.ta',a,v.canal,'end'],['.tb',b,v.river,'start']].forEach(([c,y,m,an])=>{q(c).setAttribute('transform','translate(0,'+y+')');q(c+' text').textContent=m.toFixed(2);s.querySelectorAll('.num[data-m][text-anchor='+an+']').forEach(t=>t.style.visibility=Math.abs(290-t.dataset.m*76-y)<24?'hidden':'')});s.querySelectorAll('.unit').forEach(t=>t.textContent=ST.L(['เมตร','m']));
  q('.c1').textContent=ST.L(o.cap1);q('.c2').textContent=ST.L(['แม่น้ำ','River']);
  s.querySelectorAll('g[data-k]').forEach(g=>g.classList.toggle('sel',g.dataset.k===v.sel))}};
ST.shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* เกม 10 ข้อ: วาดใหม่จากสถานะทุกครั้ง จึงสลับภาษากลางเกมได้โดยไม่เสียข้อ */
ST.game=function(host,o){host.innerHTML='<div class="note" style="margin-top:0"></div><p class="q"></p><div class="opts '+(o.cls||'')+'"></div><div class="say" role="status"></div><div class="row"><button class="p" type="button"></button></div>';
 const [st,qe,op,ms,rw]=host.children,nx=rw.firstChild;let S;
 const start=()=>{S={items:o.items(),i:0,pts:0,tried:[],done:false,fin:false,opened:false};draw()};
 function draw(){op.textContent='';if(S.fin){st.textContent=ST.L(['นับเฉพาะข้อที่ถูกตั้งแต่ครั้งแรก','Only first-try answers count']);qe.textContent=S.pts+' / '+S.items.length;
   const g=S.pts>=8;ST.say(ms,g?(S.opened?['ผ่านแล้ว และเปิดห้องถัดไปให้แล้ว','Passed. The next room is now open.']:['ผ่านแล้ว แม่นมาก','Passed. Well done.']):['ลองอีกรอบ แล้วถามตัวเองก่อนตอบทุกข้อ','Try again, and ask yourself the question first.'],g?'ok':'');nx.hidden=false;nx.textContent=ST.L(['เล่นใหม่','Play again']);return}
  const it=S.items[S.i];st.textContent=ST.L([`ข้อ ${S.i+1} จาก ${S.items.length} · ได้ ${S.pts} คะแนน`,`Question ${S.i+1} of ${S.items.length} · Score ${S.pts}`]);qe.textContent=ST.L(it.q);
  o.opts.forEach(x=>{const b=ST.el('button');b.type='button';b.dataset.id=x.id;b.append(ST.el('span','',x.l));if(x.s)b.append(ST.el('small','',x.s));const w=S.tried.includes(x.id);b.disabled=S.done||w;b.className=S.done&&x.id===it.a?'right':w?'wrong':'';b.addEventListener('click',()=>{if(x.id===it.a){if(!S.tried.length)S.pts++;S.done=true}else S.tried.push(x.id);draw();if(S.done)nx.focus({preventScroll:true})});op.append(b)});
  const e=ST.L(it.e),n=S.tried.length;if(S.done)ST.say(ms,[(n?'ถูกแล้ว ':'ถูกตั้งแต่ครั้งแรก ')+it.e[0],(n?'Correct. ':'Correct first time. ')+it.e[1]],'ok');else if(n)ST.say(ms,(o.hint&&o.hint(it,S.tried[n-1]))||(n===1?o.first:['ใบ้ให้ '+it.e[0],'Hint: '+it.e[1]]),'bad');else ST.say(ms,'');
  nx.hidden=!S.done;nx.textContent=ST.L(S.i<S.items.length-1?['ข้อต่อไป','Next']:['ดูคะแนน','See score'])}
 nx.addEventListener('click',()=>{if(S.fin)return start();if(++S.i>=S.items.length){S.fin=true;if(S.pts>=8&&window.LabCore)S.opened=!!LabCore.maybeUnlockNext(o.file,S.pts*10)}else{S.tried=[];S.done=false}draw()});
 ST.onLang(()=>S&&draw());start();return{state:()=>S,draw}};
ST.copy=(btn,src,msg)=>$(btn).addEventListener('click',()=>{const t=$(src).textContent,ok=()=>ST.say($(msg),['คัดลอกแล้ว นำไปวางใน OnlineGDB ได้เลย','Copied. Paste it into OnlineGDB.'],'ok'),no=()=>{const r=document.createRange();r.selectNodeContents($(src));const s=getSelection();s.removeAllRanges();s.addRange(r);ST.say($(msg),['เลือกโค้ดให้แล้ว กดคัดลอกเองได้เลย','Code selected. Copy it yourself.'])};navigator.clipboard?navigator.clipboard.writeText(t).then(ok,no):no()});
ST.press=(h,b)=>h.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
})();
