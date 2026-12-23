// ================= POPPETJES MET EMOTIES =================
const META={"s": {"W0": 381, "H0": 1129, "fw": 148, "pw": 124, "ph": 74, "box": [40, 110, 360, 300], "eyes": [[170, 209, 55, 35, -12], [288, 171, 50, 36, -18]], "mouth": [237, 229, 15, 8, -8]}, "n": {"W0": 388, "H0": 1256, "fw": 136, "pw": 112, "ph": 66, "box": [40, 110, 360, 300], "eyes": [[132, 212, 54, 37, -6], [256, 229, 48, 35, 4]], "mouth": [204, 265, 16, 8, 0]}};
const ST='https://ahnryswdmddjdynydsbv.supabase.co/storage/v1/object/public/nflix/';const SHEET={s:ST+'n23-s.webp?v=1',n:ST+'n23-n.webp?v=2'};const PUP={};
function loadSheets(){return Promise.all(Object.keys(SHEET).map(k=>new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{const m=META[k],cut=(x,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,x,0,w,h,0,0,w,h);return c.toDataURL('image/png')};PUP[k]={full:cut(0,m.fw,im.height),blank:cut(m.fw,m.pw,m.ph),nomouth:cut(m.fw+m.pw,m.pw,m.ph)};res(true)};im.onerror=()=>res(false);im.src=SHEET[k]})))}
const OLc='#2a1a12';
function fEyes(c,kind){return c.eyes.map(([x,y,rx,ry,r],i)=>{const t='transform="rotate('+r+' '+x+' '+y+')"',mir=i?'scale(-1 1) translate('+(-2*x)+' 0)':'';
 if(kind=='blink')return `<path ${t} d="M${x-rx*.8} ${y+2} Q${x} ${y+ry*.5} ${x+rx*.8} ${y+2}" fill="none" stroke="${OLc}" stroke-width="7" stroke-linecap="round"/>`;
 if(kind=='happy')return `<path ${t} d="M${x-rx*.7} ${y+8} Q${x} ${y-ry*.9} ${x+rx*.7} ${y+8}" fill="none" stroke="${OLc}" stroke-width="9" stroke-linecap="round"/>`;
 if(kind=='love')return `<path transform="translate(${x} ${y}) rotate(${r}) scale(${rx/32})" d="M0 14 C-34 -10 -20 -38 0 -18 C20 -38 34 -10 0 14Z" fill="#e5304a" stroke="${OLc}" stroke-width="5"/>`;
 if(kind=='wow')return `<g ${t}><ellipse cx="${x}" cy="${y}" rx="${rx*.72}" ry="${ry*.95}" fill="#fff" stroke="${OLc}" stroke-width="7"/><circle cx="${x}" cy="${y+2}" r="${ry*.36}" fill="#161616"/><circle cx="${x+5}" cy="${y-5}" r="4" fill="#fff"/></g>`;
 if(kind=='sad')return `<g ${t}><path d="M${x-rx*.75} ${y-6} Q${x} ${y+ry*.95} ${x+rx*.75} ${y-6}Z" fill="#fff" stroke="${OLc}" stroke-width="7" stroke-linejoin="round"/><circle cx="${x}" cy="${y+6}" r="${ry*.36}" fill="#161616"/></g>`;
 if(kind=='laugh')return `<path ${t} d="M${x-rx*.6} ${y-6} L${x+rx*.1} ${y+4} L${x-rx*.6} ${y+14}" fill="none" stroke="${OLc}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" transform="${mir}"/>`;
 if(kind=='angry')return `<g ${t}><path d="M${x-rx*.75} ${y-ry*.35} L${x+rx*.75} ${y-ry*.05} Q${x+rx*.5} ${y+ry*.8} ${x} ${y+ry*.7} Q${x-rx*.6} ${y+ry*.6} ${x-rx*.75} ${y-ry*.35}Z" fill="#fff" stroke="${OLc}" stroke-width="7" stroke-linejoin="round" transform="${mir}"/><circle cx="${x}" cy="${y+8}" r="${ry*.32}" fill="#161616"/></g>`;
 if(kind=='shy')return `<g ${t}><ellipse cx="${x}" cy="${y+4}" rx="${rx*.7}" ry="${ry*.55}" fill="#fff" stroke="${OLc}" stroke-width="7"/><circle cx="${x-rx*.25}" cy="${y+8}" r="${ry*.33}" fill="#161616"/><path d="M${x-rx*.8} ${y-ry*.2} L${x+rx*.8} ${y-ry*.2}" stroke="${OLc}" stroke-width="8" stroke-linecap="round"/></g>`;
 return ''}).join('')}
function fMouth(c,t,open){const[x,y]=c.mouth;return{flat:`<path d="M${x-10} ${y} Q${x} ${y-4} ${x+10} ${y}" fill="none" stroke="${OLc}" stroke-width="5" stroke-linecap="round"/>`,smile:`<path d="M${x-16} ${y-5} Q${x} ${y+13} ${x+16} ${y-5}" fill="none" stroke="${OLc}" stroke-width="6" stroke-linecap="round"/>`,o:`<ellipse cx="${x}" cy="${y+3}" rx="8" ry="11" fill="#5a1a1a" stroke="${OLc}" stroke-width="5"/>`,frown:`<path d="M${x-13} ${y+7} Q${x} ${y-6} ${x+13} ${y+7}" fill="none" stroke="${OLc}" stroke-width="6" stroke-linecap="round"/>`,open:`<path d="M${x-18} ${y-5} Q${x} ${y-7} ${x+18} ${y-5} Q${x} ${y+22} ${x-18} ${y-5}Z" fill="#5a1a1a" stroke="${OLc}" stroke-width="5" stroke-linejoin="round"/>`,talk:`<ellipse cx="${x}" cy="${y+2}" rx="${open?11:9}" ry="${open?9:3}" fill="#5a1a1a" stroke="${OLc}" stroke-width="5"/>`,wavy:`<path d="M${x-14} ${y+2} q4 -6 7 0 q4 6 7 0 q4 -6 7 0 q4 6 7 0" fill="none" stroke="${OLc}" stroke-width="5" stroke-linecap="round"/>`,smile2:`<path d="M${x-21} ${y-6} Q${x} ${y+4} ${x+21} ${y-6} Q${x} ${y+20} ${x-21} ${y-6}Z" fill="#fff" stroke="${OLc}" stroke-width="5" stroke-linejoin="round"/>`,grin:`<path d="M${x-18} ${y-6} Q${x} ${y+16} ${x+18} ${y-6}Z" fill="#fff" stroke="${OLc}" stroke-width="5" stroke-linejoin="round"/>`}[t]||''}
function fBlush(c,a){return c.eyes.map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y+ry+12}" rx="${rx*.55}" ry="11" fill="#e5607a" opacity="${a}"/>`).join('')}
function fTear(c){const[x,y]=c.eyes[0];return `<path class="tear" d="M${x-14} ${y+20} q-9 20 0 28 q9 -8 0 -28z" fill="#8fd0ff" stroke="${OLc}" stroke-width="3"/>`}
function fSweat(c){const[x,y,rx,ry]=c.eyes[1];return `<path d="M${x+rx*.9} ${y-ry*1.6} q-8 18 0 24 q8 -6 0 -24z" fill="#bfe6ff" stroke="${OLc}" stroke-width="3"/>`}
// emotie = [ogen, mond, blos, extra]
const EMO={neutral:null,happy:['happy','smile',.45],love:['love','smile',.65],wow:['wow','o'],sad:['sad','frown',0,'tear'],laugh:['laugh','open',.45],angry:['angry','wavy'],shy:['shy','wavy',.75],panic:['wow','wavy',0,'sweat'],grin:['happy','grin',.3],proud:['happy','smile',.2]};
function pupHTML(k){const m=META[k];return '<div class="pup" data-k="'+k+'"><img class="pf" src="'+PUP[k].full+'"><img class="pp" src="" style="left:'+(m.box[0]/m.W0*100)+'%;top:'+(m.box[1]/m.H0*100)+'%;width:'+((m.box[2]-m.box[0])/m.W0*100)+'%;height:'+((m.box[3]-m.box[1])/m.H0*100)+'%"><svg class="pfx" viewBox="0 0 '+m.W0+' '+m.H0+'" preserveAspectRatio="none"></svg></div>'}
const FACE={};// id -> {emo,talk,blink}
function renderFace(id){const a=$('ac_'+id);if(!a)return;const p=a.querySelector('.pup');if(!p)return;const k=p.dataset.k,c=META[k],st=FACE[id]||{emo:'neutral'};const e=EMO[st.emo];const pp=p.querySelector('.pp'),fx=p.querySelector('.pfx');
 let patch='',svg='';
 if(e){patch=PUP[k].blank;svg=fEyes(c,e[0])+fMouth(c,st.talk?'talk':e[1],st.mo)+(e[2]?fBlush(c,e[2]):'')+(e[3]=='tear'?fTear(c):'')+(e[3]=='sweat'?fSweat(c):'')}
 else if(st.blink){patch=PUP[k].blank;svg=fEyes(c,'blink')+fMouth(c,st.talk?'talk':'smile2',st.mo)+fBlush(c,.3)}
 else{patch=PUP[k].nomouth;svg=fMouth(c,st.talk?'talk':'smile2',st.mo)+fBlush(c,.3)}
 pp.style.display=patch?'block':'none';if(patch&&pp.getAttribute('src')!==patch)pp.src=patch;fx.innerHTML=svg}
function emo(id,e,ms){FACE[id]=Object.assign(FACE[id]||{},{emo:e});renderFace(id);if(ms)setTimeout(()=>{if(FACE[id]&&FACE[id].emo===e){FACE[id].emo='neutral';renderFace(id)}},ms)}
function talk(id,ms){const f=FACE[id]=FACE[id]||{emo:'neutral'};f.talk=true;let n=0;clearInterval(f.ti);f.ti=setInterval(()=>{f.mo=!f.mo;renderFace(id);if(++n*130>ms){clearInterval(f.ti);f.talk=false;f.mo=false;renderFace(id)}},130)}
setInterval(()=>{for(const id of['s','n']){const f=FACE[id];if(!$('ac_'+id)||(f&&f.emo!=='neutral'))continue;if(Math.random()<.35){FACE[id]=Object.assign(f||{emo:'neutral'},{blink:true});renderFace(id);setTimeout(()=>{FACE[id].blink=false;renderFace(id)},140)}}},900);

// ================= EXTRA FIGUREN =================
SVG.cow=`<svg viewBox="0 0 260 200"><g stroke="#2a1a12" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="40" y="150" width="20" height="44" rx="6" fill="#fff"/><rect x="80" y="150" width="20" height="44" rx="6" fill="#fff"/><rect x="150" y="150" width="20" height="44" rx="6" fill="#fff"/><rect x="190" y="150" width="20" height="44" rx="6" fill="#fff"/><path d="M222 90 q30 10 26 40" fill="none"/><ellipse cx="130" cy="120" rx="100" ry="50" fill="#fff"/><path d="M70 90 q30 -10 40 20 q-20 30 -50 10z M150 140 q20 -30 50 -10 q0 30 -40 30z" fill="#2a1a12"/><ellipse cx="38" cy="88" rx="40" ry="34" fill="#fff"/><ellipse cx="24" cy="104" rx="26" ry="18" fill="#f2b8b8"/><path d="M10 60 l-10 -14 M60 58 l10 -14" fill="none"/></g><circle cx="26" cy="80" r="5" fill="#1a1a1a"/><circle cx="52" cy="78" r="5" fill="#1a1a1a"/><circle cx="16" cy="104" r="3" fill="#2a1a12"/><circle cx="32" cy="104" r="3" fill="#2a1a12"/></svg>`;
SVG.gsled=SVG.sled.replace('fill="#c62a36"','fill="#2f5a3c"').replace(/#f2c14e/g,'#7CFC00');
SVG.ball=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#fff" stroke="#9ab" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="#e8f4ff"/></svg>`;
Object.assign(BG,{
 peak(){paper('#9fc3e8','#dfeefa');g.fillStyle='#fff';g.beginPath();g.moveTo(0,620);g.lineTo(380,300);g.lineTo(640,520);g.lineTo(980,240);g.lineTo(1300,500);g.lineTo(1600,380);g.lineTo(1600,900);g.lineTo(0,900);g.closePath();g.fill();g.strokeStyle='#2a1a12';g.lineWidth=5;g.stroke();
  for(let i=0;i<7;i++)pine(100+i*240+rnd()*60,700+rnd()*20,.45+rnd()*.25);wash(0,700,W,200,'#f4f9ff',1);line([[0,700],[W,700]],4,'rgba(42,26,18,.35)');snowfall(90,.9);
  for(let i=0;i<5;i++){g.fillStyle='#eef6ff';g.beginPath();g.ellipse(200+i*320,720,90,30,0,0,7);g.fill();g.strokeStyle='#2a1a12';g.lineWidth=3;g.stroke()}}
});
function throwBall(fromId,toId,hit=true){const st=$('stage').getBoundingClientRect();const a=$('ac_'+fromId).getBoundingClientRect(),b=$('ac_'+toId).getBoundingClientRect();
 const x0=(a.left+a.width/2-st.left)/st.width*100,y0=(a.top+a.height*.35-st.top)/st.height*100,x1=(b.left+b.width/2-st.left)/st.width*100+(hit?0:(Math.random()<.5?-12:12)),y1=(b.top+b.height*.3-st.top)/st.height*100;
 const el=document.createElement('div');el.className='sball';el.innerHTML=SVG.ball;el.style.left=x0+'%';el.style.top=y0+'%';$('stage').appendChild(el);
 requestAnimationFrame(()=>{el.style.transition='left .55s linear, top .55s cubic-bezier(.3,-.6,.7,1)';el.style.left=x1+'%';el.style.top=y1+'%'});
 setTimeout(()=>{el.classList.add('poof');if(hit){cls(toId,'shake');setTimeout(()=>cls(toId,'shake',false),400);chime(180,.12)}setTimeout(()=>el.remove(),300)},560)}

// ================= VERTELLING (stem) =================
// cues per aflevering: [start,eind] in seconden, in volgorde van narr()
const CUES={"1": [[0, 7.36], [7.71, 16.21], [16.56, 19.26], [19.61, 24.73], [25.08, 32.97], [33.32, 40.58], [40.93, 43.61], [43.96, 49.75], [50.1, 58.11], [58.46, 64.24], [64.59, 75.17], [75.52, 79.69], [80.04, 85.85], [86.2, 91.52], [91.87, 96.41]], "2": [[0, 4.04], [4.38, 11.62], [11.97, 16.45], [16.8, 25.4], [25.75, 30.43], [30.78, 40.69], [41.04, 49.18], [49.53, 55.64], [55.99, 62.62], [62.97, 69.1], [69.45, 72.71]], "3": [[0, 5.4], [5.75, 13.19], [13.54, 21.43], [21.78, 26.8], [27.15, 33.01], [33.36, 38.77], [39.12, 40.54], [40.89, 48.83], [49.18, 56.94], [57.29, 65.27], [65.62, 74.43], [74.78, 79.68], [80.03, 90.03], [90.38, 93.79]]};let AUD=null,NI=0,EPI=0;
function audInit(id){EPI=id;NI=0;AUD=null;if(!CUES[id])return;AUD=new Audio(ST+'n23-a'+id+'.mp3?v=6');AUD.preload='auto';AUD.onerror=()=>{AUD=null}}
function playCue(i){return new Promise(res=>{if(!AUD||MUTE||!CUES[EPI]||!CUES[EPI][i])return res(false);const[a,b]=CUES[EPI][i];try{AUD.currentTime=a;const p=AUD.play();if(p&&p.catch)p.catch(()=>res(false))}catch(e){return res(false)}
 const t=setInterval(()=>{if(!AUD||AUD.paused||AUD.currentTime>=b-.02){clearInterval(t);if(AUD&&!AUD.paused)AUD.pause();res(true)}},50);SKIP&&SKIP.push(()=>{clearInterval(t);try{AUD.pause()}catch(e){}res(true)})})}
async function narr(t){const i=NI++;$('subs').innerHTML=t?'<span>'+t+'</span>':'';const t0=Date.now();const ok=await playCue(i);const min=ok?600:Math.max(2200,t.split(' ').length*330);const el=Date.now()-t0;if(el<min)await sleep(min-el);await sleep(300)}
function say2(id,txt,ms){bubble(id,txt,ms);if(id==='s'||id==='n')talk(id,Math.min(ms-300,txt.length*60+300))}
async function speak(id,txt,e,ms){ms=ms||Math.max(1800,txt.length*70+900);if(e)emo(id,e);say2(id,txt,ms);await sleep(ms)}

// ================= AFLEVERINGEN =================
const EPS=[
{id:1,t:'The New Elf',d:'Nander gets a letter from the North Pole: he has been hired as an elf. Sterre comes along, of course. On the way: a cow that does not want to be petted. In the stable: someone who is even shyer than Nander.',col:'linear-gradient(135deg,#2c6b4a,#0b1f15)',len:'± 4 min',
 run:async()=>{
  card('NANDERFLIX PRESENTS','THE STOLEN REINDEER','Episode 1 · The New Elf');intro();await narr('Ho ho ho! Come a little closer. I am Santa Claus, and I have a story to tell you.');card();
  paint('living',3);place('s',{x:30,h:68});place('n',{x:60,h:70,flip:true});dateTag('DECEMBER · HOME');cam(1.04,0,0,18);
  await narr('This is Sterre, and this is Nander. Outside, it is freezing. Inside, it is warm, cosy, and just a little bit boring.');
  await speak('s','So… what is your favourite colour?','grin');await speak('n','Wait, didn\'t I ask YOU that once?','wow');emo('n','neutral');await speak('s','Yes. At 13:27. I remember.','laugh');emo('n','shy');
  await narr('Some questions never get old.');emo('s','neutral');emo('n','neutral');
  place('letter',{x:110,h:14,y:60,z:4});cls('letter','fly');walk('letter',46,1.6);chime(988,.2);await sleep(1700);emo('s','wow');emo('n','wow');
  await narr('Suddenly, a letter came flying down the chimney. It had a golden star on it.');place('letter',{hide:true,x:46});
  await speak('n','"Dear Nander. You have been hired as an elf."','wow',3000);
  await speak('s','Wait. You APPLIED?!','angry');await speak('n','…maybe. There was a casino.','shy');emo('s','laugh',2500);
  await narr('He had passed a wrapping test, a personality test and a reindeer exam. And then he gambled away all his elf dollars.');emo('n','neutral');
  // onderweg + koe
  clearStage();paint('snowpath',5);place('s',{x:-10,h:58});place('n',{x:-22,h:60});place('cow',{x:80,h:28});dateTag('ON THE WAY TO THE NORTH POLE');
  walk('s',36,4.5);walk('n',24,4.5);await narr('So off they went to the North Pole together. On foot. Because Nander thought that would be cosy.');
  await speak('s','Is it much further?','sad');await speak('n','Only three thousand kilometres.','proud');emo('s','angry',1800);await sleep(1600);
  await narr('Along the way, they saw a cow.');emo('n','love');walk('n',62,2.2);await sleep(2300);await speak('n','Can I pet you?','happy');
  walk('cow',112,2.4,{flip:false});emo('n','sad');await narr('The cow said no. The cow walked away. It was not the first time.');emo('s','laugh');await sleep(1800);emo('s','neutral');emo('n','neutral');
  // werkplaats
  clearStage();paint('workshop',8);place('santa',{x:74,h:72,flip:true});place('elf1',{x:10,h:34});place('elf2',{x:90,h:32,flip:true});place('s',{x:26,h:66});place('n',{x:43,h:68});dateTag('THE NORTH POLE');cls('elf1','jump');cam(1.05,0,0,16);
  await narr('The workshop was a madhouse. Thousands of presents, hundreds of elves, and one very busy Santa.');cls('elf1','jump',false);
  bubble('santa','Ho ho ho! Welcome, Elf Nander!',2600);emo('n','shy');await sleep(2600);bubble('santa','Your wrapping test was the fastest ever!',2400);emo('n','proud');await sleep(2400);emo('s','love',2400);hearts(30,30,4);await sleep(1200);
  bubble('santa','What do you like to eat, my boy?',2200);await sleep(2200);await speak('n','Tofu.','happy');
  emo('n','neutral');cls('elf1','shake');cls('elf2','shake');bubble('elf2','What is… TOFU?!',2200);await sleep(1400);
  await narr('Nobody at the North Pole had ever heard of tofu. There was very nearly a panic.');cls('elf1','shake',false);cls('elf2','shake',false);
  // stal
  clearStage();paint('stable',11);place('s',{x:20,h:66});place('n',{x:36,h:68});place('baby',{x:82,h:24,flip:true});cls('baby','shy');dateTag('THE STABLE');cam(1.05,4,0,16);
  await narr('Then they got to meet the reindeer. In the very last stall sat someone very small. And very shy.');
  walk('s',56,2.5);walk('n',64,2.5);await sleep(2600);await speak('s','Aww… hi, little one…','love');
  cls('baby','shy',false);walk('baby',74,1.2,{flip:true});await sleep(1300);await speak('n','He\'s looking at me.','wow');
  walk('baby',71,.6,{flip:true});hearts(70,55,6);emo('n','happy');await narr('The little reindeer snuggled up to Nander and would not let go.');
  place('santa',{x:112,h:72,flip:true});walk('santa',88,2,{flip:true});await sleep(2000);bubble('santa','That is the smallest one. He cannot fly yet. And he is a bit shy.',3400);await sleep(3400);
  await speak('s','Just like Nander used to be.','grin');await speak('n','Hey!','angry',1600);emo('s','laugh',2000);emo('n','shy');await sleep(1600);
  // nacht
  clearStage();paint('stableNight',12);place('baby',{x:60,h:22});dateTag('THAT SAME NIGHT');cam(1.15,0,4,10);
  await narr('Everyone was asleep. But that night, someone was peeking through the stable window.');chime(196,.6);await sleep(800);
  stamp('STATUS:<br>SUSPICIOUS ACTIVITY');await narr('Two green eyes. And a very, very wicked grin.');
  clearStage();card('TO BE CONTINUED','EPISODE 2','The Grinch Strikes');await narr('To be continued. Ho ho ho.');await sleep(600)}},
{id:2,t:'The Grinch Strikes',d:'The little reindeer is gone. All that is left is a green note that smells like old socks. Sterre and Nander borrow Santa\'s spare sleigh. Nander has never driven a sleigh before.',col:'linear-gradient(135deg,#1f3a24,#06120a)',len:'± 3 min',
 run:async()=>{
  card('NANDERFLIX PRESENTS','THE STOLEN REINDEER','Episode 2 · The Grinch Strikes');intro();await narr('Ho ho ho! Now, where were we?');card();
  paint('stable',11);place('s',{x:28,h:66});place('n',{x:44,h:68});dateTag('THE NEXT MORNING');
  await narr('The next morning, Nander was the first to go and say good morning to the little reindeer. But the stall was empty.');
  await speak('n','Umm… where is he?','panic');cls('s','shake');await speak('s','There\'s something there!','wow',1800);cls('s','shake',false);
  place('note',{x:76,h:26,y:30,z:4});cls('note','jump');chime(330,.3);await narr('A green note. It smelled like old socks.');await sleep(3000);place('note',{hide:true,x:76});
  place('santa',{x:115,h:72,flip:true});walk('santa',82,2,{flip:true});await sleep(2000);cls('santa','shake');bubble('santa','The Grinch?! Without the little one, I cannot leave on Christmas Eve!',3400);await sleep(3400);cls('santa','shake',false);
  await narr('Because according to a very old Christmas rule, the youngest reindeer must always come along. Without him: no Christmas.');
  await speak('s','We\'ll get him back.','angry');await speak('n','We?','wow',1600);await speak('s','We.','proud',1600);emo('n','proud');
  bubble('santa','Take my spare sleigh!',2000);await sleep(2000);await speak('n','I\'ve never driven a sleigh.','panic');await speak('s','How hard can it be?','grin');
  // vlucht
  clearStage();paint('sky',4);place('sled',{x:-20,h:30,y:30});place('s',{x:-24,h:30,y:42});place('n',{x:-14,h:31,y:42});['sled','s','n'].forEach(i=>cls(i,'fly'));emo('n','panic');emo('s','laugh');dateTag('ABOVE THE CLOUDS');
  walk('sled',55,6);walk('s',51,6);walk('n',61,6);await narr('Very hard, as it turned out. Nander\'s driving was… creative.');
  await speak('n','Where are the brakes?!','panic',2200);await speak('s','There ARE no brakes! LEFT!','laugh',2200);
  $('cam').style.transition='transform .8s ease-in-out';$('cam').style.transform='rotate(-8deg) scale(1.08)';await sleep(900);$('cam').style.transform='rotate(6deg) scale(1.06)';await sleep(900);camReset();
  walk('sled',125,4);walk('s',121,4);walk('n',131,4);await narr('After three loop-the-loops, two near misses with an aeroplane and one very surprised owl, they found a trail of green snow.');
  // lair
  clearStage();paint('lair',6);place('grinch',{x:80,h:60,flip:true});place('cage',{x:58,h:30});place('baby',{x:58,h:18});place('s',{x:-10,h:64});place('n',{x:-20,h:66});dateTag('MOUNT GRINCH');cam(1.05,0,0,14);
  await narr('The trail led to a dark mountain. Inside, computers were humming. Every screen said: Christmas is cancelled.');
  walk('s',18,2.5);walk('n',30,2.5);await sleep(2600);emo('s','wow');emo('n','wow');
  await narr('The Grinch had once tried to hack the Christmas tax office. But someone had stopped him.');await speak('n','That was me.','proud');
  cls('baby','jump');await narr('There sat the little reindeer. In a cage. He started hopping with joy when he saw Nander.');cls('baby','jump',false);
  cls('grinch','shake');bubble('grinch','WHO ARE YOU?!',2400);chime(150,.6);await sleep(2400);cls('grinch','shake',false);
  await speak('s','We\'ve come for our reindeer!','angry');bubble('grinch','Haha! Come and get him!',2400);await sleep(2000);
  walk('grinch',125,1.4,{flip:false});walk('cage',112,1.4);walk('baby',112,1.4);emo('n','panic');emo('s','angry');await narr('And the Grinch leapt onto his own sleigh, cage and all. The chase was on.');
  clearStage();card('TO BE CONTINUED','EPISODE 3','The Great Chase');await narr('To be continued. Ho ho ho.');await sleep(600)}},
{id:3,t:'The Great Chase',d:'A race through the night, a snowball fight on a mountaintop, and a Grinch who tastes tofu for the very first time. Then Santa asks Nander a very important question.',col:'linear-gradient(135deg,#b8203a,#3a0f18)',len:'± 4 min',
 run:async()=>{
  card('NANDERFLIX PRESENTS','THE STOLEN REINDEER','Episode 3 · The Great Chase');intro();await narr('Ho ho ho! This is the final episode. Hold on tight.');card();
  paint('sky',9);place('gsled',{x:60,h:26,y:46});place('grinch',{x:64,h:34,y:52,flip:true});place('cage',{x:54,h:16,y:56});place('baby',{x:54,h:10,y:57});
  place('sled',{x:-30,h:30,y:24});place('s',{x:-34,h:30,y:36});place('n',{x:-24,h:31,y:36});['gsled','grinch','cage','baby','sled','s','n'].forEach(i=>cls(i,'fly'));emo('s','angry');emo('n','panic');dateTag('SOMEWHERE OVER LAPLAND');
  walk('sled',28,3);walk('s',24,3);walk('n',34,3);await narr('Two sleighs raced through the night. The Grinch in front. Behind him, Sterre and Nander, who was still looking for the brakes.');
  bubble('grinch','You\'ll never catch me!',2200);await sleep(1200);throwBall('grinch','n',true);await sleep(700);await speak('n','He\'s throwing snowballs!','panic',2000);
  throwBall('grinch','s',false);await sleep(600);await speak('s','So am I.','grin',1600);throwBall('s','grinch',true);await sleep(800);
  $('cam').style.transition='transform .5s';$('cam').style.transform='scale(1.1) translate(-4%,2%)';await narr('The Grinch dived down, straight towards a snowy mountaintop. And there they all landed. Rather hard.');camReset();
  // bergtop - sneeuwballengevecht
  clearStage();paint('peak',4);place('s',{x:18,h:62});place('n',{x:32,h:64});place('grinch',{x:80,h:58,flip:true});place('cage',{x:94,h:26});place('baby',{x:94,h:16});emo('s','angry');emo('n','angry');dateTag('THE MOUNTAINTOP');cam(1.03,0,0,20);
  await narr('And then began the biggest snowball fight the North Pole had ever seen.');
  throwBall('grinch','n',true);await sleep(500);emo('n','sad',900);throwBall('s','grinch',true);await sleep(450);throwBall('n','grinch',false);await sleep(450);throwBall('grinch','s',true);emo('s','wow',800);await sleep(450);throwBall('s','grinch',true);await sleep(450);throwBall('n','grinch',true);await sleep(600);
  bubble('grinch','Not fair! There are two of you!',2600);await sleep(2600);await speak('s','Yes. That\'s the whole point of being together.','proud');
  await speak('n','Sterre, distract him!','grin',1800);emo('s','laugh');cls('s','jump');bubble('s','Hey Grinch! What\'s your favourite colour?',2600);await sleep(1400);cls('grinch','shy');bubble('grinch','…green?',1800);
  actor('n').style.zIndex=6;walk('n',88,1.8);await sleep(1900);place('cage',{hide:true,x:94});cls('baby','jump');walk('baby',80,.8);hearts(84,40,6);chime(784,.3);cls('s','jump',false);emo('n','happy');
  await narr('While the Grinch was busy thinking about his favourite colour, Nander quietly opened the cage.');cls('baby','jump',false);
  cls('grinch','shy',false);cls('grinch','shake');bubble('grinch','NOOO! That was a TRICK!',2400);await sleep(2400);cls('grinch','shake',false);
  await narr('The Grinch slumped down in the snow. He was beaten. And he was hungry.');
  await speak('n','Would you like some tofu?','happy');bubble('grinch','…what is tofu?',2000);await sleep(2000);await narr('The Grinch took a bite.');await sleep(500);bubble('grinch','…this is actually quite nice.',2600);await sleep(2600);emo('s','laugh');emo('n','proud');
  await narr('And so, for the first time in three hundred years, the Grinch became a tiny bit less mean.');
  // noordpool
  clearStage();paint('workshop',8);place('santa',{x:74,h:72,flip:true});place('elf1',{x:92,h:34,flip:true});place('s',{x:20,h:66});place('n',{x:36,h:68});place('baby',{x:50,h:22});cls('elf1','jump');emo('s','happy');emo('n','happy');dateTag('BACK AT THE NORTH POLE');
  await narr('When they got back to the North Pole, all the elves cheered. There was even cake. Luckily, not tofu cake.');cls('elf1','jump',false);
  bubble('santa','You have saved Christmas!',2600);await sleep(2600);bubble('santa','But the little one is still too weak to fly…',3000);emo('n','sad');await sleep(3000);
  await narr('The little reindeer still had some growing to do. He needed someone to look after him every single day. Until Christmas Eve.');
  cam(1.12,8,0,4);bubble('santa','Nander… you are his favourite. Will you take care of him?',3400);emo('n','wow');await sleep(3400);await speak('n','Me?','wow',1600);await speak('s','Of course you.','love');emo('n','proud');hearts(34,30,5);await sleep(800);
  // thuis
  clearStage();camReset();paint('homeXmas',3);place('s',{x:24,h:66});place('n',{x:42,h:68});place('baby',{x:60,h:22,flip:true});place('grinch',{x:88,h:50,flip:true});emo('s','happy');emo('n','happy');dateTag('HOME');cam(1.04,0,0,16);
  await narr('And so the little reindeer came to live with Sterre and Nander. Until Christmas Eve. The Grinch pops round for tofu now and then.');
  bubble('grinch','This Christmas jumper is itchy.',2200);await sleep(2400);emo('s','laugh',2000);
  await narr('The little reindeer does not have a name yet. Nander gets to choose one.');
  stamp('NEW MISSION:<br>LOOK AFTER THE REINDEER');await narr('Take good care of him, Nander. Give him food, cuddles and sleep. Because if you forget about him… then… ho… no. We don\'t talk about that.');
  clearStage();card('END OF SEASON 1','YOUR TURN','Look after your reindeer until Christmas Eve');await narr('Ho ho ho! Merry Christmas.');await sleep(800);P.pet=P.pet||{born:Date.now()};saveP()}}
];


$('home').innerHTML='<div class="logo">NANDERFLIX</div><p class="desc">Loading…</p>';loadSheets().then(home);
