const C=Object.assign({name:"Varshaa",date:"",from:"rollnumber 64-1",photos:[]},window.CFG),
$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],S=$$('.s'),fl=$('#fl');
$$('[data-n]').forEach(e=>e.textContent=C.name);$$('[data-f]').forEach(e=>e.textContent=C.from);
document.title='Happy Birthday, '+C.name+' 🎂';
if(C.date)$('#dtx').textContent=C.date;else $('#dt').hidden=true;
$$('.paper p').forEach((p,i)=>p.style.setProperty('--k',i));
for(let i=0;i<70;i++){const e=document.createElement('i'),z=1+Math.random()*2;e.className='star';e.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*80}%;width:${z}px;height:${z}px;animation-delay:${Math.random()*3}s`;$('#s2').prepend(e)}
const P=[["nuv send chesina 1st photo  15-01-26","linear-gradient(#bfe6ff,#c9f0b5)","🍓","#c9b5ff","❤️"],["Most beautiful 29-03-26","linear-gradient(#1d1b4f,#4a3b8f)","🌠","#ffb3c7","✨"],["close friends lo story 10-06-26","linear-gradient(#ffe2b8,#ffc98a)","🧁","#9fe3d0","⭐⭐⭐⭐"],["top of the world 10-06-26","linear-gradient(#ffb48a,#d96aa8)","🎡","#d6c2ff","✨"]],ph=C.photos||[];
$('#pol').innerHTML=P.map((p,i)=>`<div class="po" style="--r:${[-5,4,3,-4][i]}deg;--i:${i};--t:${p[3]}"><b></b><div class="ph" style="background:${p[1]}">${ph[i]?`<img src="${ph[i]}" alt="">`:`<span class="em">${p[2]}</span><svg viewBox="0 0 100 120"><use href="#bearg"/></svg><svg viewBox="0 0 100 120"><use href="#bung"/></svg>`}</div><span class="cp">${p[0]}</span><span class="st">${p[4]}</span></div>`).join('');
/* sound: soft music box, starts on first tap */
let ac=null,on=false,tm;const N=[392,392,440,392,523,494,392,392,440,392,587,523,392,392,784,659,523,494,440,698,698,659,523,587,523];
function tone(f,t,d,v){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}
function loop(){if(!ac)return;const t=ac.currentTime+.05;N.forEach((f,i)=>tone(f,t+i*.5,.9,.05));tm=setTimeout(loop,N.length*500+2000)}
function play(){try{ac=new(window.AudioContext||window.webkitAudioContext)();on=true;loop();$('#mu').hidden=false;$('#mu').textContent='♪ Playing'}catch(e){}}
function ping(f){if(ac)tone(f||1318,ac.currentTime,.6,.07)}
$('#mu').onclick=()=>{if(on){on=false;clearTimeout(tm);ac.close();ac=null;$('#mu').textContent='♪ Muted'}else play()};
function conf(n,x,y){const c=['#ff7a9c','#ffd36b','#9ad0ff','#c9a7ff','#7be0c0'];for(let i=0;i<n;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${x==null?Math.random()*100:x}%;top:${y==null?-5:y}%;background:${c[i%5]};--dx:${(Math.random()-.5)*60}vw;--r:${Math.random()*720}deg;animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.5}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),5000)}}
function go(n){fl.classList.add('f');setTimeout(()=>{S.forEach((s,i)=>{s.classList.toggle('on',i===n);if(i===n){s.classList.remove('open','lit','cut','wish','listen');s.scrollTop=0}});if(n==2)conf(45);if(n==8){conf(60);fireworks()}resetExtras();buildCake();setTimeout(()=>fl.classList.remove('f'),120)},380)}
const has=(id,c)=>$(id).classList.contains(c);
$('#b1').onclick=()=>{if(has('#s1','open'))return;if(!ac&&!on)play();ping();$('#s1').classList.add('open');conf(30,50,30);setTimeout(()=>go(1),2800)};
$('#b2').onclick=()=>{if(has('#s2','lit'))return;ping(988);$('#s2').classList.add('lit');setTimeout(()=>go(2),1800)};
$('#b3').onclick=()=>{ping();go(3)};
$('#b4').onclick=()=>{ping();go(4)};
$('#b6').onclick=()=>{ping();go(6)};
$('#bj').onclick=()=>{ping();go(7)};
$('#b7').onclick=()=>{ping();go(8)};
$('#b8').onclick=()=>{ping();go(0)};

/* floating hearts */
for(let i=0;i<16;i++){const e=document.createElement('i');e.textContent=['💗','✨','🌸','💜'][i%4];e.style.cssText=`left:${Math.random()*96}%;font-size:${.7+Math.random()}rem;--dx:${(Math.random()-.5)*20}vw;--r:${(Math.random()-.5)*180}deg;animation-duration:${9+Math.random()*9}s;animation-delay:${Math.random()*9}s`;$('#bg').appendChild(e)}
/* sparkles wherever she taps */
addEventListener('pointerdown',v=>{for(let i=0;i<6;i++){const e=document.createElement('i'),a=i*Math.PI/3;e.className='spark';e.textContent=i%2?'✨':'💖';e.style.cssText=`left:${v.clientX-8}px;top:${v.clientY-8}px;--dx:${Math.cos(a)*55}px;--dy:${Math.sin(a)*55}px`;document.body.appendChild(e);setTimeout(()=>e.remove(),850)}});
/* envelope is tappable too; reset it on replay */
const env=$('.envw');
env.onclick=()=>$('#b1').click();
env.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();env.click()}};
/* real swipe-to-cut (tap still works) */
let sy=null;
$('#ck').addEventListener('pointerdown',v=>{sy=v.clientY;$('#ck').setPointerCapture(v.pointerId)});
$('#ck').addEventListener('pointerup',v=>{if(sy!==null&&v.clientY-sy>30)cut();sy=null});

/* blow out candles (mic, with tap fallback) + voice note */
const vn=$('#vn');vn.src=C.voice||'';let mic,mx,raf,run=0;
function stopMic(){run++;cancelAnimationFrame(raf);if(mic)mic.getTracks().forEach(t=>t.stop());if(mx)mx.close();mic=mx=null}
function music(go){if(ac)go?ac.resume():ac.suspend()}
function voice(){music(false);vn.muted=false;vn.currentTime=0;vn.play().catch(()=>{music(true);$('#b5').hidden=false;$('#b5').textContent='▶ Play my message';$('#b5').onclick=()=>{$('#b5').hidden=true;voice()}})}
vn.onended=()=>music(true);
function blown(){if(has('#s5','wish'))return;stopMic();$('#s5').classList.remove('listen');$('#s5').classList.add('wish');$('#b5').hidden=true;$('#nx').hidden=false;conf(70,50,40);setTimeout(voice,500)}
async function listen(){
if(has('#s5','listen'))return blown();
$('#s5').classList.add('listen');$('#b5').textContent='Blow now 🌬️ (or tap here)';
vn.muted=true;vn.play().then(()=>{if(vn.muted)vn.pause()}).catch(()=>{});
const id=++run;
try{const st=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,echoCancellation:false,autoGainControl:false}});
if(id!==run){st.getTracks().forEach(t=>t.stop());return}
mic=st;mx=new(window.AudioContext||window.webkitAudioContext)();mx.resume();
const an=mx.createAnalyser();mx.createMediaStreamSource(st).connect(an);const d=new Uint8Array(an.fftSize);let hit=0;
(function f(){an.getByteTimeDomainData(d);const v=Math.sqrt(d.reduce((t,x)=>t+(x-128)**2,0)/d.length)/128;hit=v>.16?hit+1:0;if(hit>8)blown();else raf=requestAnimationFrame(f)})();
}catch(e){if(id===run)$('#b5').textContent='Tap to blow 🌬️'}}
$('#nx').onclick=()=>{ping();go(5)};
/* flip photos */
$$('.po').forEach((p,i)=>{const b=document.createElement('div');b.className='back';b.textContent=(C.notes||[])[i]||'💗';p.appendChild(b);p.tabIndex=0;p.onclick=()=>{ping(880+i*110);p.classList.toggle('flip')};p.onkeydown=v=>{if(v.key==='Enter')p.click()}});
/* reasons jar */
let ri=0;const R=C.reasons||[];
$('#jar').onclick=()=>{if(!R.length)return;const n=$('#note');n.textContent=R[ri%R.length];ri++;n.classList.remove('pop');void n.offsetWidth;n.classList.add('pop');ping(660+ri%5*120);conf(10,50,60)};
function resetExtras(){stopMic();vn.pause();music(true);$('#b5').hidden=false;$('#b5').textContent='Blow out the candles 🎤';$('#b5').onclick=listen;$('#nx').hidden=true;$$('.po').forEach(p=>p.classList.remove('flip'));ri=0;$('#note').textContent='';$('#note').classList.remove('pop')}
resetExtras();
/* fireworks that spell her name */
let fw;
function fireworks(){cancelAnimationFrame(fw);const c=$('#sky'),x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,
o=document.createElement('canvas'),q=o.getContext('2d');o.width=W;o.height=120;let f=70;q.font=`800 ${f}px sans-serif`;f=Math.min(f,f*W*.86/q.measureText(C.name).width);q.font=`800 ${f}px sans-serif`;q.textAlign='center';q.textBaseline='middle';q.fillText(C.name,W/2,60);
const d=q.getImageData(0,0,W,120).data,P=[],B=[],col=['#ff7a9c','#ffd36b','#9ad0ff','#c9a7ff','#7be0c0'];
for(let y=0;y<120;y+=4)for(let X=0;X<W;X+=4)if(d[(y*W+X)*4+3]>128)P.push({x:W/2,y:H*.6,tx:X,ty:y+H*.05,c:col[Math.floor(X/40)%5]});
let t=0;(function step(){if(!has('#s8','on'))return;x.clearRect(0,0,W,H);t++;
if(t%35==1){const bx=Math.random()*W,by=H*(.15+Math.random()*.5),k=col[t%5];for(let i=0;i<40;i++){const a=i/40*6.283,v=1+Math.random()*3;B.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:60,c:k})}}
for(let i=B.length-1;i>=0;i--){const p=B[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.04;x.globalAlpha=Math.max(p.l--/60,0);x.fillStyle=p.c;x.fillRect(p.x,p.y,3,3);if(p.l<=0)B.splice(i,1)}
if(t>40)for(const p of P){p.x+=(p.tx-p.x)*.06;p.y+=(p.ty-p.y)*.06;x.globalAlpha=.7+Math.random()*.3;x.fillStyle=p.c;x.fillRect(p.x,p.y,3,3)}
x.globalAlpha=1;fw=requestAnimationFrame(step)})()}
/* countdown lock */
(function(){const end=new Date(C.unlock||0).getTime();if(!(end>Date.now())||location.search.includes('preview'))return;const L=$('#lock');L.hidden=false;$('main').inert=true;
(function tick(){const s=Math.ceil((end-Date.now())/1000);if(s<=0){L.hidden=true;$('main').inert=false;conf(80);return}
$('#cd').innerHTML=[[s/86400,'days'],[s/3600%24,'hours'],[s/60%60,'mins'],[s%60,'secs']].map(a=>`<div><b>${Math.floor(a[0])}</b>${a[1]}</div>`).join('');setTimeout(tick,500)})()})();

/* real cake cutting: knife saws down, slice is lifted onto a plate */
const SL=[[174,200],[20,46],[148,174],[46,72]],PX=[190,30,140,80];let done=0,busy=false,round=0;
const rc=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
/* sponge and cream seen on a cut side */
function face(x){return [[20,200,132,182],[44,176,92,134],[68,152,56,94]].filter(t=>x>t[0]&&x<t[1]).map(([,,a,b])=>{const h=b-a-6;return rc(x-3.5,a+3,7,h,'#f6cf7e')+rc(x-3.5,a+3+h*.3,7,4,'#fff6e8')+rc(x-3.5,a+3+h*.65,7,4,'#e5506f')}).join('')}
function buildCake(){round++;done=0;busy=false;const k=$('#ck'),clip=(id,x,w,y,h)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`,
edges=[0,20,46,72,148,174,200,220];
let d=clip('base',-10,240,181,40),g='<g clip-path="url(#base)"><use href="#cakeg"/></g>',pl='';
for(let i=0;i<edges.length-1;i++){const a=edges[i],b=edges[i+1],n=SL.findIndex(s=>s[0]===a);d+=clip('c'+i,a,b-a+.4,0,182);g+=`<g class="pc"${n<0?'':` id="p${n}"`}><g clip-path="url(#c${i})"><use href="#cakeg"/><use href="#flg" class="fu"/></g></g>`}
PX.forEach((x,i)=>pl+=`<ellipse class="plate" id="pt${i}" cx="${x}" cy="278" rx="24" ry="7" fill="#fff" stroke="#e8b64c" stroke-width="2"/>`);
k.innerHTML=`<defs>${d}</defs>${pl}${g}<g id="kf" opacity="0"><path d="M-3-70H5V0Q-3-6-3-20Z" fill="#e8eef5" stroke="#8a98a8"/><rect x="-5" y="-102" width="12" height="34" rx="5" fill="#7a3b2e"/></g>`}
function cut(){if(busy||done>=SL.length)return;busy=true;const i=done,[a,b]=SL[i],r=round,inner=a<110?b:a,outer=a<110?a:b,kf=$('#kf');
const at=(y,dx=0)=>({transform:`translate(${inner+dx}px,${y}px)`,opacity:1});
kf.parentNode.appendChild(kf);kf.animate([at(50),at(95,3),at(120,-3),at(145,3),at(170,-3),at(182)],{duration:900,easing:'ease-in'});
[300,550,800].forEach((t,j)=>setTimeout(()=>ping(300+j*60),t));
setTimeout(()=>{if(r!==round)return;const p=$('#p'+i);p.insertAdjacentHTML('beforeend',face(inner-(a<110?3:-3)));
p.parentNode.insertAdjacentHTML('beforeend',face(inner+(a<110?3:-3)));p.parentNode.appendChild(p);$('#pt'+i).classList.add('show');
p.style.transform=`translate(${PX[i]}px,275px) scale(.7) translate(${-(a+b)/2}px,-182px)`;
ping(1568);done++;busy=false;$('#s4').classList.add('cut');conf(done==1?40:15,50,40)},950)}
$('#ck').onclick=cut;
$('#ck').onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();cut()}};
buildCake();
