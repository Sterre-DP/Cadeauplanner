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
const CUES={"1": [[0.0, 13.02], [13.36, 22.27], [22.6, 25.73], [26.07, 33.79], [34.12, 46.9], [47.23, 70.79], [71.12, 74.47], [74.8, 84.28], [84.61, 93.27], [93.6, 101.62], [101.96, 111.96], [112.29, 116.98], [117.31, 125.61], [125.94, 131.04], [131.38, 135.08]], "2": [[0.0, 6.08], [6.41, 17.13], [17.47, 24.14], [24.48, 33.81], [34.14, 45.32], [45.66, 55.81], [56.14, 66.9], [67.23, 77.28], [77.61, 88.52], [88.86, 97.04], [97.38, 103.2]], "3": [[0.0, 8.87], [9.2, 21.06], [21.39, 34.48], [34.81, 40.89], [41.22, 48.86], [49.19, 56.54], [56.88, 59.09], [59.42, 66.12], [66.46, 74.79], [75.12, 84.33], [84.67, 96.41], [96.74, 104.21], [104.54, 120.06], [120.39, 125.62]]};let AUD=null,NI=0,EPI=0;
function audInit(id){EPI=id;NI=0;AUD=null;if(!CUES[id])return;AUD=new Audio(ST+'n23-a'+id+'.mp3?v=2');AUD.preload='auto';AUD.onerror=()=>{AUD=null}}
function playCue(i){return new Promise(res=>{if(!AUD||MUTE||!CUES[EPI]||!CUES[EPI][i])return res(false);const[a,b]=CUES[EPI][i];try{AUD.currentTime=a;const p=AUD.play();if(p&&p.catch)p.catch(()=>res(false))}catch(e){return res(false)}
 const t=setInterval(()=>{if(!AUD||AUD.paused||AUD.currentTime>=b-.02){clearInterval(t);if(AUD&&!AUD.paused)AUD.pause();res(true)}},50);SKIP&&SKIP.push(()=>{clearInterval(t);try{AUD.pause()}catch(e){}res(true)})})}
async function narr(t){const i=NI++;$('subs').innerHTML=t?'<span>'+t+'</span>':'';const t0=Date.now();const ok=await playCue(i);const min=ok?600:Math.max(2200,t.split(' ').length*330);const el=Date.now()-t0;if(el<min)await sleep(min-el);await sleep(300)}
function say2(id,txt,ms){bubble(id,txt,ms);if(id==='s'||id==='n')talk(id,Math.min(ms-300,txt.length*60+300))}
async function speak(id,txt,e,ms){ms=ms||Math.max(1800,txt.length*70+900);if(e)emo(id,e);say2(id,txt,ms);await sleep(ms)}

// ================= AFLEVERINGEN =================
const EPS=[
{id:1,t:'De nieuwe elf',d:'Nander krijgt een brief van de Noordpool: hij is aangenomen als elf. Sterre gaat natuurlijk mee. Onderweg: een koe die niet geaaid wil worden. In de stal: iemand die nóg verlegener is dan Nander.',col:'linear-gradient(135deg,#2c6b4a,#0b1f15)',len:'± 4 min',
 run:async()=>{
  card('NANDERFLIX PRESENTEERT','HET GESTOLEN RENDIER','Aflevering 1 · De nieuwe elf');intro();await narr('Ho ho ho. Kom maar dichterbij zitten. Ik ben de kerstman, en ik ga je een verhaal vertellen.');card();
  paint('living',3);place('s',{x:30,h:68});place('n',{x:60,h:70,flip:true});dateTag('DECEMBER · THUIS');cam(1.04,0,0,18);
  await narr('Dit zijn Sterre en Nander. Buiten vriest het. Binnen is het warm, gezellig en een beetje saai.');
  await speak('s','Zeg… wat is jouw favoriete kleur?','grin');await speak('n','Dat heb IK jou toch ooit gevraagd?','wow');emo('n','neutral');await speak('s','Ja. Om 13:27. Ik weet het nog.','laugh');emo('n','shy');
  await narr('Sommige vragen worden nooit oud.');emo('s','neutral');emo('n','neutral');
  place('letter',{x:110,h:14,y:60,z:4});cls('letter','fly');walk('letter',46,1.6);chime(988,.2);await sleep(1700);emo('s','wow');emo('n','wow');
  await narr('Plots vloog er een brief door de schoorsteen naar binnen. Met een gouden ster erop.');place('letter',{hide:true,x:46});
  await speak('n','"Beste Nander. Je bent aangenomen als elf."','wow',3000);
  await speak('s','Wacht. Jij hebt GESOLLICITEERD?!','angry');await speak('n','…misschien. Er was een casino.','shy');emo('s','laugh',2500);
  await narr('Hij had een inpaktest, een persoonlijkheidstest en een rendierexamen gedaan. En daarna al zijn elfendollars vergokt.');emo('n','neutral');
  // onderweg + koe
  clearStage();paint('snowpath',5);place('s',{x:-10,h:58});place('n',{x:-22,h:60});place('cow',{x:80,h:28});dateTag('ONDERWEG NAAR DE NOORDPOOL');
  walk('s',36,4.5);walk('n',24,4.5);await narr('Dus vertrokken ze samen naar de Noordpool. Te voet. Want Nander vond dat gezellig.');
  await speak('s','Is het nog ver?','sad');await speak('n','Nog maar drieduizend kilometer.','proud');emo('s','angry',1800);await sleep(1600);
  await narr('Onderweg zagen ze een koe.');emo('n','love');walk('n',62,2.2);await sleep(2300);await speak('n','Mag ik je aaien?','happy');
  walk('cow',112,2.4,{flip:false});emo('n','sad');await narr('De koe mocht dat niet. De koe liep weg. Dat was niet de eerste keer.');emo('s','laugh');await sleep(1800);emo('s','neutral');emo('n','neutral');
  // werkplaats
  clearStage();paint('workshop',8);place('santa',{x:74,h:72,flip:true});place('elf1',{x:10,h:34});place('elf2',{x:90,h:32,flip:true});place('s',{x:26,h:66});place('n',{x:43,h:68});dateTag('DE NOORDPOOL');cls('elf1','jump');cam(1.05,0,0,16);
  await narr('In de werkplaats was het een gekkenhuis. Duizenden pakjes, honderden elfen en één heel drukke kerstman.');cls('elf1','jump',false);
  bubble('santa','Ho ho ho! Welkom, elf Nander!',2600);emo('n','shy');await sleep(2600);bubble('santa','Je inpaktest was de snelste ooit!',2400);emo('n','proud');await sleep(2400);emo('s','love',2400);hearts(30,30,4);await sleep(1200);
  bubble('santa','Wat eet je graag, jongen?',2200);await sleep(2200);await speak('n','Tofu.','happy');
  emo('n','neutral');cls('elf1','shake');cls('elf2','shake');bubble('elf2','Wat is… TOFU?!',2200);await sleep(1400);
  await narr('Op de Noordpool hadden ze nog nooit van tofu gehoord. Er brak bijna paniek uit.');cls('elf1','shake',false);cls('elf2','shake',false);
  // stal
  clearStage();paint('stable',11);place('s',{x:20,h:66});place('n',{x:36,h:68});place('baby',{x:82,h:24,flip:true});cls('baby','shy');dateTag('DE STAL');cam(1.05,4,0,16);
  await narr('Daarna mochten ze de rendieren zien. In het laatste hokje zat iemand heel klein. En heel verlegen.');
  walk('s',56,2.5);walk('n',64,2.5);await sleep(2600);await speak('s','Oooh… hoi kleintje…','love');
  cls('baby','shy',false);walk('baby',74,1.2,{flip:true});await sleep(1300);await speak('n','Hij kijkt naar mij.','wow');
  walk('baby',71,.6,{flip:true});hearts(70,55,6);emo('n','happy');await narr('Het rendiertje kroop tegen Nander aan en wilde niet meer weg.');
  place('santa',{x:112,h:72,flip:true});walk('santa',88,2,{flip:true});await sleep(2000);bubble('santa','Dat is de kleinste. Hij kan nog niet vliegen. En hij is wat verlegen.',3400);await sleep(3400);
  await speak('s','Net als Nander vroeger.','grin');await speak('n','Hé!','angry',1600);emo('s','laugh',2000);emo('n','shy');await sleep(1600);
  // nacht
  clearStage();paint('stableNight',12);place('baby',{x:60,h:22});dateTag('DIEZELFDE NACHT');cam(1.15,0,4,10);
  await narr('Iedereen sliep. Maar die nacht keek er iemand door het raam van de stal naar binnen.');chime(196,.6);await sleep(800);
  stamp('STATUS:<br>VERDACHTE ACTIVITEIT');await narr('Twee groene ogen. En een héél gemene grijns.');
  clearStage();card('WORDT VERVOLGD','AFLEVERING 2','De Grinch slaat toe');await narr('Wordt vervolgd. Ho ho ho.');await sleep(600)}},
{id:2,t:'De Grinch slaat toe',d:'Het rendiertje is weg. Er ligt een groen briefje dat naar oude sokken ruikt. Sterre en Nander lenen de reserveslee van de kerstman. Nander heeft nog nooit met een slee gereden.',col:'linear-gradient(135deg,#1f3a24,#06120a)',len:'± 3 min',
 run:async()=>{
  card('NANDERFLIX PRESENTEERT','HET GESTOLEN RENDIER','Aflevering 2 · De Grinch slaat toe');intro();await narr('Ho ho ho. Waar waren we gebleven?');card();
  paint('stable',11);place('s',{x:28,h:66});place('n',{x:44,h:68});dateTag('DE VOLGENDE OCHTEND');
  await narr('De volgende ochtend ging Nander als eerste goeiemorgen zeggen tegen het rendiertje. Maar het hokje was leeg.');
  await speak('n','Euhm… waar is hij?','panic');cls('s','shake');await speak('s','Daar ligt iets!','wow',1800);cls('s','shake',false);
  place('note',{x:76,h:26,y:30,z:4});cls('note','jump');chime(330,.3);await narr('Een groen briefje. Het rook naar oude sokken.');await sleep(3000);place('note',{hide:true,x:76});
  place('santa',{x:115,h:72,flip:true});walk('santa',82,2,{flip:true});await sleep(2000);cls('santa','shake');bubble('santa','De Grinch?! Zonder de kleine kan ik op kerstavond niet vertrekken!',3400);await sleep(3400);cls('santa','shake',false);
  await narr('Want volgens een heel oude kerstregel moet het jongste rendier altijd mee. Zonder hem: geen kerst.');
  await speak('s','Wij halen hem terug.','angry');await speak('n','Wij?','wow',1600);await speak('s','Wij.','proud',1600);emo('n','proud');
  bubble('santa','Neem mijn reserveslee!',2000);await sleep(2000);await speak('n','Ik heb nog nooit met een slee gereden.','panic');await speak('s','Hoe moeilijk kan het zijn?','grin');
  // vlucht
  clearStage();paint('sky',4);place('sled',{x:-20,h:30,y:30});place('s',{x:-24,h:30,y:42});place('n',{x:-14,h:31,y:42});['sled','s','n'].forEach(i=>cls(i,'fly'));emo('n','panic');emo('s','laugh');dateTag('BOVEN DE WOLKEN');
  walk('sled',55,6);walk('s',51,6);walk('n',61,6);await narr('Heel moeilijk, bleek. Nanders rijstijl was… creatief.');
  await speak('n','Waar is de rem?!','panic',2200);await speak('s','Er is geen rem! LINKS!','laugh',2200);
  $('cam').style.transition='transform .8s ease-in-out';$('cam').style.transform='rotate(-8deg) scale(1.08)';await sleep(900);$('cam').style.transform='rotate(6deg) scale(1.06)';await sleep(900);camReset();
  walk('sled',125,4);walk('s',121,4);walk('n',131,4);await narr('Na drie loopings, twee bijna-botsingen met een vliegtuig en één heel verbaasde uil, vonden ze het spoor van groene sneeuw.');
  // lair
  clearStage();paint('lair',6);place('grinch',{x:80,h:60,flip:true});place('cage',{x:58,h:30});place('baby',{x:58,h:18});place('s',{x:-10,h:64});place('n',{x:-20,h:66});dateTag('DE GRINCH-BERG');cam(1.05,0,0,14);
  await narr('Het spoor leidde naar een donkere berg. Binnen zoemden computers. Op alle schermen stond: kerst is geannuleerd.');
  walk('s',18,2.5);walk('n',30,2.5);await sleep(2600);emo('s','wow');emo('n','wow');
  await narr('De Grinch had al eens geprobeerd om de kerstbelasting te hacken. Maar iemand had hem toen tegengehouden.');await speak('n','Dat was ik.','proud');
  cls('baby','jump');await narr('Daar zat het rendiertje. In een kooi. Het begon blij te springen toen het Nander zag.');cls('baby','jump',false);
  cls('grinch','shake');bubble('grinch','WIE ZIJN JULLIE?!',2400);chime(150,.6);await sleep(2400);cls('grinch','shake',false);
  await speak('s','Wij komen ons rendier halen!','angry');bubble('grinch','Haha! Kom het maar halen!',2400);await sleep(2000);
  walk('grinch',125,1.4,{flip:false});walk('cage',112,1.4);walk('baby',112,1.4);emo('n','panic');emo('s','angry');await narr('En de Grinch sprong met de kooi op zijn eigen slee. De achtervolging was begonnen.');
  clearStage();card('WORDT VERVOLGD','AFLEVERING 3','De grote achtervolging');await narr('Wordt vervolgd. Ho ho ho.');await sleep(600)}},
{id:3,t:'De grote achtervolging',d:'Een race door de nacht, een sneeuwballengevecht op een bergtop en een Grinch die voor het eerst tofu proeft. Daarna stelt de kerstman Nander een heel belangrijke vraag.',col:'linear-gradient(135deg,#b8203a,#3a0f18)',len:'± 4 min',
 run:async()=>{
  card('NANDERFLIX PRESENTEERT','HET GESTOLEN RENDIER','Aflevering 3 · De grote achtervolging');intro();await narr('Ho ho ho. Dit is de laatste aflevering. Hou je vast.');card();
  paint('sky',9);place('gsled',{x:60,h:26,y:46});place('grinch',{x:64,h:34,y:52,flip:true});place('cage',{x:54,h:16,y:56});place('baby',{x:54,h:10,y:57});
  place('sled',{x:-30,h:30,y:24});place('s',{x:-34,h:30,y:36});place('n',{x:-24,h:31,y:36});['gsled','grinch','cage','baby','sled','s','n'].forEach(i=>cls(i,'fly'));emo('s','angry');emo('n','panic');dateTag('ERGENS BOVEN LAPLAND');
  walk('sled',28,3);walk('s',24,3);walk('n',34,3);await narr('Door de nacht raasden twee sleeën. Vooraan de Grinch. Daarachter Sterre en Nander, die nog altijd de rem zocht.');
  bubble('grinch','Jullie krijgen me nooit!',2200);await sleep(1200);throwBall('grinch','n',true);await sleep(700);await speak('n','Hij gooit met sneeuwballen!','panic',2000);
  throwBall('grinch','s',false);await sleep(600);await speak('s','Ik ook.','grin',1600);throwBall('s','grinch',true);await sleep(800);
  $('cam').style.transition='transform .5s';$('cam').style.transform='scale(1.1) translate(-4%,2%)';await narr('De Grinch dook naar beneden, recht naar een besneeuwde bergtop. En daar landden ze allemaal. Nogal hard.');camReset();
  // bergtop - sneeuwballengevecht
  clearStage();paint('peak',4);place('s',{x:18,h:62});place('n',{x:32,h:64});place('grinch',{x:80,h:58,flip:true});place('cage',{x:94,h:26});place('baby',{x:94,h:16});emo('s','angry');emo('n','angry');dateTag('DE BERGTOP');cam(1.03,0,0,20);
  await narr('Toen begon het grootste sneeuwballengevecht dat de Noordpool ooit gezien had.');
  throwBall('grinch','n',true);await sleep(500);emo('n','sad',900);throwBall('s','grinch',true);await sleep(450);throwBall('n','grinch',false);await sleep(450);throwBall('grinch','s',true);emo('s','wow',800);await sleep(450);throwBall('s','grinch',true);await sleep(450);throwBall('n','grinch',true);await sleep(600);
  bubble('grinch','Oneerlijk! Jullie zijn met twee!',2600);await sleep(2600);await speak('s','Ja. Dat is het hele punt van samen zijn.','proud');
  await speak('n','Sterre, afleiden!','grin',1800);emo('s','laugh');cls('s','jump');bubble('s','Héé Grinch! Wat is jouw favoriete kleur?',2600);await sleep(1400);cls('grinch','shy');bubble('grinch','…groen?',1800);
  actor('n').style.zIndex=6;walk('n',88,1.8);await sleep(1900);place('cage',{hide:true,x:94});cls('baby','jump');walk('baby',80,.8);hearts(84,40,6);chime(784,.3);cls('s','jump',false);emo('n','happy');
  await narr('Terwijl de Grinch nadacht over zijn favoriete kleur, opende Nander stilletjes de kooi.');cls('baby','jump',false);
  cls('grinch','shy',false);cls('grinch','shake');bubble('grinch','NEEE! Dat was een TRUC!',2400);await sleep(2400);cls('grinch','shake',false);
  await narr('De Grinch zakte neer in de sneeuw. Hij was verslagen. En hij had honger.');
  await speak('n','Wil je wat tofu?','happy');bubble('grinch','…wat is tofu?',2000);await sleep(2000);await narr('De Grinch proefde.');await sleep(500);bubble('grinch','…dit is eigenlijk best lekker.',2600);await sleep(2600);emo('s','laugh');emo('n','proud');
  await narr('En zo werd de Grinch, voor het eerst in driehonderd jaar, een klein beetje minder gemeen.');
  // noordpool
  clearStage();paint('workshop',8);place('santa',{x:74,h:72,flip:true});place('elf1',{x:92,h:34,flip:true});place('s',{x:20,h:66});place('n',{x:36,h:68});place('baby',{x:50,h:22});cls('elf1','jump');emo('s','happy');emo('n','happy');dateTag('TERUG OP DE NOORDPOOL');
  await narr('Toen ze terugkwamen op de Noordpool, juichten alle elfen. Er was zelfs taart. Gelukkig geen tofutaart.');cls('elf1','jump',false);
  bubble('santa','Jullie hebben kerst gered!',2600);await sleep(2600);bubble('santa','Maar de kleine is nog te zwak om te vliegen…',3000);emo('n','sad');await sleep(3000);
  await narr('Het rendiertje moest nog groeien. Het had iemand nodig die er elke dag voor zorgt. Tot kerstavond.');
  cam(1.12,8,0,4);bubble('santa','Nander… jij bent zijn favoriet. Wil jij voor hem zorgen?',3400);emo('n','wow');await sleep(3400);await speak('n','Ik?','wow',1600);await speak('s','Natuurlijk jij.','love');emo('n','proud');hearts(34,30,5);await sleep(800);
  // thuis
  clearStage();camReset();paint('homeXmas',3);place('s',{x:24,h:66});place('n',{x:42,h:68});place('baby',{x:60,h:22,flip:true});place('grinch',{x:88,h:50,flip:true});emo('s','happy');emo('n','happy');dateTag('THUIS');cam(1.04,0,0,16);
  await narr('En zo kwam het rendiertje bij Sterre en Nander wonen. Tot kerstavond. De Grinch komt af en toe tofu eten.');
  bubble('grinch','Deze kersttrui kriebelt.',2200);await sleep(2400);emo('s','laugh',2000);
  await narr('Het rendiertje heeft nog geen naam. Die mag Nander kiezen.');
  stamp('NIEUWE MISSIE:<br>ZORG VOOR HET RENDIER');await narr('Zorg goed voor hem, Nander. Geef hem eten, knuffels en slaap. Want als je hem vergeet… dan… ho… nee. Daar praten we niet over.');
  clearStage();card('EINDE VAN SEIZOEN 1','JOUW BEURT','Zorg voor je rendier tot kerstavond');await narr('Ho ho ho. Vrolijk kerstfeest.');await sleep(800);P.pet=P.pet||{born:Date.now()};saveP()}}
];


$('home').innerHTML='<div class="logo">NANDERFLIX</div><p class="desc">Laden…</p>';loadSheets().then(home);
