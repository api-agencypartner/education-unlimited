/* site menu: works by hover, click, touch and keyboard */
(()=>{const n=document.getElementById('nav'),mi=[...n.querySelectorAll('.mi')],mt=n.querySelector('.mt'),wide=()=>getComputedStyle(mt).display==='none',fine=matchMedia('(hover:hover) and (pointer:fine)');let cur=null,t=0,y0=0;
const set=(m,on)=>{m.classList.toggle('on',on);m.firstElementChild.setAttribute('aria-expanded',on)};
const show=m=>{clearTimeout(t);if(cur===m)return;if(cur)set(cur,false);cur=m;if(m){if(m.classList.contains('nar')&&wide()){const w=m.lastElementChild.offsetWidth,l=m.getBoundingClientRect().left;m.style.setProperty('--mx',Math.min(0,document.documentElement.clientWidth-w-l)+'px')}set(m,true)}n.classList.toggle('mo',!!m&&wide());y0=scrollY};
const drawer=on=>{n.classList.toggle('dr',on);mt.setAttribute('aria-expanded',on);mt.textContent=on?'Close':'Menu';document.documentElement.classList.toggle('noscroll',on);on?window.__l?.stop():window.__l?.start();if(!on)show(null)};
mi.forEach(m=>{const b=m.firstElementChild;let by=0;m.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||!wide()||!fine.matches)return;clearTimeout(t);t=setTimeout(()=>{by=performance.now();show(m)},cur?60:110)});m.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse'||!wide())return;clearTimeout(t);t=setTimeout(()=>show(null),220)});
b.onclick=()=>{if(wide()&&cur===m&&performance.now()-by<500)return;show(cur===m?null:m)}});
mt.onclick=()=>drawer(!n.classList.contains('dr'));
n.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(cur&&wide()){const b=cur.firstElementChild;show(null);b.focus()}else if(n.classList.contains('dr')){drawer(false);mt.focus()}});
n.addEventListener('focusout',e=>{if(cur&&wide()&&e.relatedTarget&&!cur.contains(e.relatedTarget))show(null)});
document.addEventListener('pointerdown',e=>{if(cur&&wide()&&!n.contains(e.target))show(null)});
n.addEventListener('click',e=>{if(e.target.closest('a')){show(null);if(n.classList.contains('dr'))drawer(false)}},true);
addEventListener('scroll',()=>{if(cur&&wide()&&Math.abs(scrollY-y0)>40)show(null)},{passive:true});
let w=wide();addEventListener('resize',()=>{if(wide()!==w){w=wide();show(null);if(n.classList.contains('dr'))drawer(false)}})})();
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,seat=$('#seat'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if('scrollRestoration' in history)history.scrollRestoration='manual';
let W,H,C,R,tall,th;const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?8*t**4:1-(-2*t+2)**4/2,seg=(p,a,b)=>clamp((p-a)/(b-a));
function size(){W=root.clientWidth;H=calm||innerWidth>900?innerHeight:$('.stage').clientHeight||innerHeight;tall=innerWidth/innerHeight<=.8;C=tall?3:6;R=tall?6:3;root.style.setProperty('--W',W+'px');th=tall?W/1.6:Math.max(W/4.8,H/3);root.style.setProperty('--th',th+'px')}
if(innerWidth<=900){root.style.setProperty('--H',innerHeight+'px')}size();
/* place: on a portrait screen the six by three room turns on its side */
$$('[data-c]').forEach(e=>{const c=+e.dataset.c,r=+e.dataset.r;if(e.classList.contains('wk')){e._p=[r,c];return}e._p=[r,c]});
function place(){$$('.pane,.wk').forEach(e=>{if(!e._p)return;let[r,c]=e._p;if(tall){if(e.classList.contains('face')){const i=(r-1)*6+c-1;[r,c]=[(i/3|0)+1,i%3+1]}else if(e.classList.contains('pane')){const i=(r-2)*6+c-1;[r,c]=[(i/3|0)+3,i%3+1]}else r+=1}e.style.gridArea=`${r}/${c}`;e._g=[r,c]})}place();
/* sessions */
const S=EU_S,day=864e5,w0=Date.UTC(2027,5,6),weekOf=s=>Math.floor((Date.parse(s.s+'T00:00Z')-w0)/day/7),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'],sd=t=>{const x=new Date(t);return M[x.getUTCMonth()]+' '+x.getUTCDate()},fs=$('#fs'),fl=$('#fl'),fg=$('#fg'),rows=$('#rows'),wks=$$('.wk');let cur=-1,by=[],lastShow=0;
const hit=()=>S.filter(s=>(!fs.value||s.t===fs.value)&&(!fl.value||s.l===fl.value)&&(!fg.value||(s.g[0]<=+fg.value&&s.g[1]>=+fg.value)));
/* filter lists: our own design, full keyboard support, live counts */
const root2=document.documentElement,dds=$$('.dd').map((d,k)=>{const s=$('select',d),b=document.createElement('button'),u=document.createElement('ul');b.type='button';b.id='dd'+k;u.id='ddl'+k;b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',u.id);u.setAttribute('role','listbox');u.setAttribute('aria-label',d.dataset.l);u.tabIndex=-1;u.setAttribute('data-lenis-prevent','');u.innerHTML=[...s.options].map((o,i)=>`<li role="option" id="ddo${k}-${i}" data-i="${i}"><span>${o.textContent}</span><em></em></li>`).join('');d.append(b,u);const li=[...u.children];let at=0;
const mark=i=>{at=(i+li.length)%li.length;li.forEach((e,j)=>e.classList.toggle('at',j===at));u.setAttribute('aria-activedescendant',li[at].id);li[at].scrollIntoView({block:'nearest'})};
const shut=f=>{if(!d.classList.contains('open'))return;d.classList.remove('open');b.setAttribute('aria-expanded','false');root2.classList.remove('dd-on');if(f)b.focus({preventScroll:true})};
const open=()=>{dds.forEach(o=>o.shut());u.classList.remove('r');if(b.getBoundingClientRect().left+u.offsetWidth>innerWidth-8)u.classList.add('r');d.classList.add('open');b.setAttribute('aria-expanded','true');root2.classList.add('dd-on');mark(s.selectedIndex);u.focus({preventScroll:true})};
const pick=i=>{s.selectedIndex=i;shut(1);s.onchange&&s.onchange();toMatch()};
b.onclick=()=>d.classList.contains('open')?shut():open();b.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}};
u.onkeydown=e=>{const k=e.key;if(k==='ArrowDown')mark(at+1);else if(k==='ArrowUp')mark(at-1);else if(k==='Home')mark(0);else if(k==='End')mark(li.length-1);else if(k==='Enter'||k===' ')pick(at);else if(k==='Escape')shut(1);else if(k==='Tab'){shut();return}else if(k.length===1){const j=li.findIndex(x=>x.textContent.toLowerCase().startsWith(k.toLowerCase()));if(j>=0)mark(j)}else return;e.preventDefault()};
li.forEach((e,i)=>{e.onpointermove=()=>i!==at&&mark(i);e.onclick=()=>pick(i)});
return{d,shut,sync(){b.textContent=s.options[s.selectedIndex].textContent;b.setAttribute('aria-label',d.dataset.l+': '+b.textContent);d.classList.toggle('set',!!s.value);const v=s.value;li.forEach((e,i)=>{e.setAttribute('aria-selected',i===s.selectedIndex);s.selectedIndex=i;const n=hit().length;e.lastElementChild.textContent=n;e.classList.toggle('zero',!n)});s.value=v}}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.dd'))dds.forEach(o=>o.shut())});let ddy=0;addEventListener('scroll',()=>{if(!root2.classList.contains('dd-on')){ddy=scrollY;return}if(Math.abs(scrollY-ddy)>innerHeight*.12)dds.forEach(o=>o.shut())},{passive:true});
const plural=n=>n+(n===1?' session':' sessions');
function count(){dds.forEach(o=>o.sync());const h=hit();by=[...Array(9)].map((_,i)=>h.filter(s=>weekOf(s)===i));wks.forEach((e,i)=>{e.lastElementChild.innerHTML=`<em>${by[i].length}</em> ${by[i].length===1?'session':'sessions'}`;e.classList.toggle('no',!by[i].length)})}
function spread(L){const o=[],seen={};[...L].sort((a,b)=>(a.p[0]?0:1)-(b.p[0]?0:1)).forEach(s=>{(seen[s.t]??=[]).push(s)});const k=Object.values(seen);for(let i=0;o.length<L.length;i++)k.forEach(a=>a[i]&&o.push(a[i]));return o}
function show(i,force){if(i===cur&&!force)return;cur=i;const L=by[i],n=5;$('#sw').textContent=sd(w0+i*7*day);$('#sn').textContent=plural(L.length);wks.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));
rows.innerHTML=L.length?spread(L).slice(0,n).map(s=>`<li><a href="https://www.educationunlimited.com/camp-sessions"><b class="rn">${s.n}</b><span>${s.l}, grades ${s.g[0]} to ${s.g[1]}</span><span class="pr">From $${Math.min(...s.p.filter(Boolean)).toLocaleString('en-US')}</span></a></li>`).join(''):`<li class="none">Nothing matches in this week. Try another week, or widen the filters above.</li>`;
$('#all').firstChild.textContent=L.length>n?`See all ${L.length} sessions this week `:'See the full schedule ';
const now=performance.now();if(!calm&&now-lastShow>220)rows.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'});lastShow=now}
function toMatch(){if(by[cur].length)return;const j=by.map((l,i)=>[l.length,Math.abs(i-cur),i]).filter(a=>a[0]).sort((a,b)=>a[1]-b[1])[0];if(!j)return;calm?show(j[2],1):wks[j[2]].click()}
count();show(0,1);
/* the film plays only when asked */
const dlg=$('#player'),mov=$('video',dlg);const playFilm=()=>{dlg.showModal();mov.currentTime=0;mov.play().catch(()=>{});window.__l?.stop()};$('#hw').onclick=playFilm;$('#shut').onclick=()=>dlg.close();dlg.addEventListener('close',()=>{mov.pause();window.__l?.start()});mov.addEventListener('ended',()=>dlg.close());
/* subjects: one frame, the next photograph wipes across it */
const sfi=$$('.sf img'),sli=$$('.sl'),dbs=$$('.door');let sz=1;
function subject(n,from=-1){sfi[n].style.zIndex=++sz;sli.forEach((e,i)=>e.classList.toggle('on',i===n));dbs.forEach((e,i)=>e.classList.toggle('on',i===n));if(from>=0&&!calm)sfi[n].animate([{clipPath:n>from?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:620,easing:'cubic-bezier(.65,0,.2,1)'})}
/* calm version: no pinning, everything in its final place */
function label(k){$$('.l',seat).forEach(e=>e.classList.toggle('on',e.dataset.l===k))}
$('.shots img').classList.add('on');if(calm){$$('.st a[href="#weeks"]').length;root.classList.add('calm');subject(0);dbs.forEach((e,i)=>e.onclick=()=>subject(i));seat.style.cssText='visibility:visible;position:absolute';const put=()=>{size();place();gsap.set(seat,{x:(C-1)*W/C,y:(R-1)*innerHeight/R})};put();addEventListener('resize',put);[fs,fl,fg].forEach(e=>e.onchange=()=>{count();show(cur,1)});const mark=()=>wks.forEach((e,j)=>{e.style.background=j===cur?'var(--red)':'';e.style.color=j===cur?'#fff':''});mark();wks.forEach((e,i)=>e.onclick=()=>{show(i);mark()});$$('[data-campus]').forEach(a=>a.onclick=()=>{fl.value=a.dataset.campus;count();show(cur,1)});return}
const lenis=new Lenis({lerp:.17,wheelMultiplier:1,anchors:false});window.__l=lenis;gsap.ticker.add(t=>lenis.raf(t*1e3));gsap.ticker.lagSmoothing(0);
const room=$('#room'),weeks=$('#weeks'),enroll=$('#enroll'),days=$('#days'),subs=$('#subjects'),teach=$('#teachers'),voice=$('#voice'),ques=$('#questions'),close=$('#close'),camps=$('#campuses'),cards=$$('.cc');let A={},ready=0,dirty=1;
function measure(){size();const top=e=>e.getBoundingClientRect().top+scrollY;A={end:A.end,r:top(room),rl:room.offsetHeight-H,w:top(weeks),wl:weeks.offsetHeight-H,f:top(enroll),fl:enroll.offsetHeight-H,d:top(days),dl:days.offsetHeight-H,s:top(subs),sl:subs.offsetHeight-H,t:top(teach),tl:teach.offsetHeight-H,v:top(voice),vl:voice.offsetHeight-H,q:top(ques),ql:ques.offsetHeight-H,z:top(close),zl:close.offsetHeight-H,c:top(camps),cl:camps.offsetHeight-H,lr:cards[0].lastElementChild.offsetHeight};const g=$('#weeks .stage').getBoundingClientRect();A.wk=wks.map(e=>{const b=e.getBoundingClientRect();return[b.left,b.top-g.top,b.width,b.height]});
}
/* room: photograph, then the class as whole pictures, then the sentence */
let tl;function buildRoom(){tl&&tl.kill();A.end=tall?[3,6]:[4,3];const F=$$('.ph').filter(f=>f.offsetParent!==null||f.offsetHeight),wall=$('.wall'),O=[...F].sort((a,b)=>a.offsetTop-b.offsetTop||a.offsetLeft-b.offsetLeft),n=O.length;
gsap.set(wall,{y:0});gsap.set(F,{visibility:'hidden'});F.forEach(f=>{f._m=f.firstElementChild;f._i=f._m.firstElementChild;gsap.set(f._m,{yPercent:100});gsap.set(f._i,{yPercent:-88})});gsap.set('.say',{visibility:'hidden',yPercent:0,y:H});gsap.set('.ln>span',{yPercent:150});gsap.set('.say p',{autoAlpha:0});
const wh=wall.offsetHeight,pan=tall?wh-th:Math.max(0,wh-H);tl=gsap.timeline({paused:true});
O.forEach((f,i)=>{const t=.04+(tall?Math.min(i,4):i)*.032;tl.set(f,{visibility:'visible'},t).to(f._m,{yPercent:0,duration:.12,ease:'power2.inOut'},t).to(f._i,{yPercent:0,duration:.12,ease:'power2.inOut'},t)});
tl.to(wall,{y:-pan,duration:tall?.52:.36,ease:'none'},tall?.22:.38);if(tall)tl.set('.say',{visibility:'visible'},.22).fromTo('.say',{y:wh-th},{y:0,duration:.52,ease:'none'},.22);else tl.set('.say',{visibility:'visible'},.68).to('.say',{y:0,duration:.14,ease:'power2.inOut'},.68);tl.to('.ln>span',{yPercent:0,duration:.12,stagger:.03,ease:'power3.out'},tall?.6:.77).to('.say p',{autoAlpha:1,duration:.06},.87).to({},{duration:.02},.98)}
const cell=(c,r)=>[(c-1)*W/C,(r-1)*H/R,W/C,H/R],lerpR=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));let lab='',shown=1;
function rect(y){const pr=clamp((y-A.r)/A.rl),start=cell(C,R),end=cell(...A.end);
if(y<A.w-H*.72){const t=ease(seg(pr,.22,.42));setL(t>.5?'this':'find');return lerpR(start,end,t)}
if(y<A.w+A.wl){const t=ease(seg(y,A.w-H*.72,A.w));const wp=clamp((y-A.w)/A.wl)*9,i=Math.min(8,Math.floor(wp)),f=i<8?ease(seg(wp-i,.45,1)):0;setL(t>.55?'week':'this');if(ready)show(Math.min(8,f>.5?i+1:i));const at=lerpR(A.wk[i],A.wk[Math.min(8,i+1)],f);return lerpR(end,at,t)}
/* six hours, six columns */
const in_=(p,f)=>ease(seg(y,p-H*f,p)),HC=i=>tall?cell(i%3+1,5+(i/3|0)):cell(i+1,3);
if(y<A.d+A.dl){const t=in_(A.d,.72),p=clamp((y-A.d)/A.dl)*6,i=Math.min(5,Math.floor(p)),f=i<5?ease(seg(p-i,.5,1)):0;hour(f>.5?i+1:i);setL(t>.55?'hour':'week');if(ready)show(8);return lerpR(A.wk[8],lerpR(HC(i),HC(Math.min(5,i+1)),f),t)}
if(y<A.s+A.sl){const t=in_(A.s,.72);setL(t>.5?'subj':'hour');return lerpR(HC(5),SC(doorF(y)),t)}
const TC=tall?[0,H*5/6,W,H/6]:[0,H*2/3,W/3,H/3];if(y<A.t+A.tl){const t=in_(A.t,.72);setL(t>.5?'adult':'subj');return lerpR(SC(4),TC,t)}
if(y<A.c+A.cl){const t=in_(A.c,.72),o=campF(y);if(t>.5)campus(Math.round(o));setL(t>.6?'camp':t<.35?'adult':'');return lerpR(TC,CC(o),t)}
if(y<A.v+A.vl){const t=in_(A.v,.72);setL(t>.6?'survey':t<.3?'camp':'');return lerpR(CC(3),cell(C,R),t)}
if(y<A.q+A.ql){const t=in_(A.q,.72);if(y>A.q+A.ql*.86){setL('enroll');return cell(C,R)}setL(t<.3?'survey':'');return lerpR(cell(C,R),[0,0,W,H],t)}
/* the red fold scrolls away and leaves the seat behind in its corner */
if(y<A.f+A.fl){setL('enroll');return cell(C,R)}
/* the last scroll: it takes eight of the eighteen */
const BIG=tall?[0,0,W,H/2]:[0,0,W*4/6,H*2/3],t=ease2(clamp((y-(A.z-H*.55))/(H*.55+A.zl*.45)));setL(t>.86?'take':t>.12?'':'enroll');return lerpR(cell(C,R),BIG,t)}
const CC=o=>tall?[W-56,(o+1)*H/4-56,56,56]:[o*W/4,H-A.lr,W/4,A.lr];
const campF=y=>{const p=clamp((y-A.c)/A.cl)*4,i=Math.min(3,Math.floor(p));return i+(i<3?ease(seg(p-i,.5,1)):0)};
const SC=o=>tall?cell(3,6):[(o)*W/C,H*2/3,W/C,H/3];
const doorF=y=>{const p=clamp((y-A.s)/A.sl)*5,i=Math.min(4,Math.floor(p));return i+(i<4?ease(seg(p-i,.5,1)):0)};
let hc=-1;function hour(i){if(i===hc)return;hc=i;const h=hrs[i];$('#hb').textContent=h.firstElementChild.textContent;$('#hs').textContent=h.lastElementChild.textContent;shots.forEach((e,j)=>e.classList.toggle('on',j===i));$$('.way').forEach(e=>e.classList.toggle('off',i>=+e.dataset.end))}
const hrs=$$('.hr'),shots=$$('.shots img'),doors=$$('.door').map(e=>({e})),vf=$$('.vq figure').map(f=>({f,w:$$('blockquote span',f)})),vi=$$('.vp img'),vn=$$('.vn'),qas=$$('.qa'),qns=$$('.qn');let dc=-1,vc=-1,qc=-1;
/* the shown answer always leaves before another is let in, however fast the scroll */
let qs=-1,qt=0;function quizIn(){qt=0;qs=qc;qas.forEach((e,j)=>{if(j!==qs)e.classList.toggle('was',j<qs)});qas[qs].classList.add('on')}
function quiz(y){const i=Math.min(5,Math.floor(clamp((y-A.q)/A.ql)*6));if(i===qc)return;qc=i;qns.forEach((e,j)=>{e.classList.toggle('on',j===i);e.setAttribute('aria-pressed',j===i)});if(qs<0&&!qt){quizIn();return}if(qt)return;const o=qas[qs];o.classList.toggle('was',qs<i);o.classList.remove('on');qt=setTimeout(quizIn,270)}
const qY=i=>A.q+A.ql*((i+.35)/6);
function speak(y){const p=clamp((y-A.v)/A.vl)*4,i=Math.min(3,Math.floor(p)),q=p-i;if(i!==vc){vc=i;vf.forEach((o,j)=>o.f.classList.toggle('on',j===i));vi.forEach((e,j)=>e.classList.toggle('on',j===i));vn.forEach((e,j)=>e.classList.toggle('on',j===i))}vn.forEach((e,j)=>e.style.setProperty('--p',j<i?1:j===i?q.toFixed(3):0));const w=vf[i].w,n=i===0?Math.round(clamp((y-(A.v-H*.4))/(A.vl*.15+H*.4))*w.length):Math.round(clamp(q/.55+.15)*w.length);if(vf[i].n!==n){vf[i].n=n;w.forEach((e,k)=>e.classList.toggle('on',k<n))}}
function door(y){const n=Math.round(doorF(y));if(n!==dc){subject(n,dc);dc=n;const q=doors[n].e.dataset;$('#jb').textContent=q.n;$('#ji').innerHTML=doors[n].e.firstElementChild.outerHTML;$('#js').textContent=tall?q.q+' sessions':q.d+'. '+q.q+' sessions.';$('#sd').textContent=q.d}}
const ease2=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
function setL(k){if(k===lab)return;lab=k;label(k);seat.style.pointerEvents=k?'auto':'none';seat.tabIndex=k?0:-1;seat.toggleAttribute('aria-hidden',!k)}
/* campuses: all four on one screen, the seat steps along their links */
let cc=0;function campus(i){if(i===cc)return;cc=i;$('#cn').textContent='See '+cards[i].dataset.name+' dates'}
const hv=$('.hv'),hvv=$('.hv video'),hp=$('#hp');let hOff=0,hIn=1;const hPlay=()=>{if(!hOff&&hIn&&!document.hidden)hvv.play().catch(()=>{});else hvv.pause()};
if(!navigator.connection?.saveData){hvv.src=(tall?'v/hero-m.mp4':'v/hero.mp4');hvv.addEventListener('playing',()=>{hv.classList.add('on');hp.hidden=false},{once:true});const s=()=>setTimeout(hPlay,250);document.readyState==='complete'?s():addEventListener('load',s);document.addEventListener('visibilitychange',hPlay);hp.onclick=()=>{hOff^=1;hp.classList.toggle('off',!!hOff);hp.setAttribute('aria-label',(hOff?'Play':'Pause')+' the background film');hPlay()}}
const heroP=$('.photo picture');let last=0;const nav=$('#nav');
let sw0=-1,sh0=-1,ly=-1;function frame(){const y=lenis.scroll??scrollY;if(y===ly&&ready&&!dirty)return;ly=y;dirty=0;if(ready){const r=rect(y);seat.style.transform=`translate3d(${r[0]}px,${r[1]}px,0)`;const w=Math.round(r[2]),h=Math.round(r[3]);if(w!==sw0){seat.style.width=w+'px';sw0=w}if(h!==sh0){seat.style.height=h+'px';sh0=h}}tl.progress(clamp((y-A.r)/A.rl));heroP.style.transform=hv.style.transform=`translateY(${-clamp((y-A.r)/A.rl)*4}%)`;const hi=y<A.r+A.rl*(tall?.75:.45);if(hi!==!!hIn){hIn=hi;hPlay()}if(y>A.c-H*.5)camps.classList.add('seen');if(y>A.s-H*1.1&&y<A.t)door(y);if(y>A.v-H&&y<A.q)speak(y);if(y>A.q-H&&y<A.f)quiz(y);ques.classList.toggle('lit',y>A.q-H*.16);ques.classList.toggle('red',y>=A.q-.5);
const goingUp=y<last-2,down=y>last+2;if(y<H*.12){nav.classList.remove('up','solid')}else if(down||y>=A.c&&y<A.c+A.cl||y>=A.s-H*.1&&y<A.s+A.sl+H*.1||y>=A.v-H*.1&&y<A.f){nav.classList.add('up')}else if(goingUp&&(y>A.w+A.wl||y<A.r+A.rl*.2)){nav.classList.remove('up');nav.classList.add('solid')}if(Math.abs(y-last)>2)last=y}
const go=(y,d=1.3)=>lenis.scrollTo(y,{duration:d,easing:ease2,force:true}),weekY=i=>A.w+A.wl*((i+.3)/9);
const best=()=>by.reduce((m,x,i)=>x.length>by[m].length?i:m,0),doorY=i=>A.s+A.sl*((i+.25)/5),hourY=i=>A.d+A.dl*((i+.25)/6),bySubject=k=>{fl.value=fg.value='';fs.value=k;count();show(cur,1);go(weekY(best()),1.8)};hrs.forEach((e,i)=>{e.onclick=()=>go(hourY(i),.8);e.onfocus=()=>e.matches(':focus-visible')&&go(hourY(i),.5)});const voiceY=i=>A.v+A.vl*((i+.6)/4);vn.forEach((e,i)=>{e.onclick=()=>go(voiceY(i),.9);e.onfocus=()=>e.matches(':focus-visible')&&go(voiceY(i),.5)});doors.forEach((d,i)=>{d.e.onclick=()=>go(doorY(i),.9);d.e.onfocus=()=>d.e.matches(':focus-visible')&&go(doorY(i),.5)});
wks.forEach((e,i)=>e.onclick=()=>go(weekY(i),.9));qns.forEach((e,i)=>{e.onclick=()=>go(qY(i),.7);e.onfocus=()=>e.matches(':focus-visible')&&go(qY(i),.5)});[fs,fl,fg].forEach(e=>e.onchange=()=>{count();show(cur,1)});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute('href');const cp=a.dataset.campus||(a===seat&&lab==='camp'&&cards[cc].dataset.name);if(cp){fs.value=fg.value='';fl.value=cp;count();show(cur,1);go(weekY(best()),1.8);return}if(a===seat&&lab==='enroll'){location.href='https://portal.educationunlimited.com/users/login';return}if(a===seat&&lab==='ask'){location.href='tel:+15105486612';return}if(a===seat&&lab==='subj'){bySubject(doors[dc].e.dataset.s);return}if(a===seat&&lab==='week'){$('#rows a')?.focus({preventScroll:true});return}go(id==='#top'?0:id==='#weeks'?weekY(cur>0?cur:0):id==='#days'?hourY(0):id==='#subjects'?A.s+A.sl*.04:id==='#questions'?qY(0):A.c+A.cl*.12,1.6)});
/* keyboard focus must land where the thing is visible */
$$('.cc>a').forEach((a,i)=>a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))go(A.c+A.cl*((i+.25)/4),.6)}));wks.forEach((e,i)=>e.addEventListener('focus',()=>{if(e.matches(':focus-visible'))go(weekY(i),.5)}));
function layout(){dirty=1;measure();place();buildRoom();measure();dirty=1;frame()}
layout();gsap.ticker.add(frame);let rt,ow=innerWidth,oh=innerHeight;addEventListener('resize',()=>{if(innerWidth===ow&&innerWidth<900&&Math.abs(innerHeight-oh)<140)return;ow=innerWidth;oh=innerHeight;if(innerWidth<=900)root.style.setProperty('--H',innerHeight+'px');else root.style.removeProperty('--H');clearTimeout(rt);rt=setTimeout(layout,120)});document.fonts.ready.then(layout);
/* decode the big photographs before they are needed */
(window.requestIdleCallback||setTimeout)(()=>$$('.ei img,.tp img,.ci img,.vp img,.sf img,.shots img,.wall img').forEach(i=>i.decode&&i.decode().catch(()=>{})));
/* arrival: the light comes on pane by pane, the seat last */
const P=$$('.pane i'),far=e=>{const[r,c]=e.parentNode._g;return c+r};P.sort((a,b)=>far(a)-far(b));
const first=()=>{ready=1;dirty=1;frame();gsap.set(seat,{visibility:'visible'})};
if(scrollY>40){P.forEach(e=>e.remove());first()}else{gsap.from('h1 span',{yPercent:60,autoAlpha:0,duration:1.1,stagger:.09,ease:'power3.out'});gsap.from('.intro p',{autoAlpha:0,y:24,duration:.9,delay:.75,ease:'power3.out'});gsap.to(P,{scaleY:0,transformOrigin:'top',duration:.9,stagger:.06,delay:.15,ease:'power3.inOut'});first();gsap.from(seat,{clipPath:'inset(100% 0% 0% 0%)',duration:.8,delay:1,ease:'power3.inOut',clearProps:'clipPath'})}
})();
