
/* ---------- helpers for actions ---------- */
async function hash(p){const s='kerst2026|'+p;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return 'f'+h}}
function key3(k){const [o,p,g]=k.split('|');return{o,p,g}}
function ideaCtx(key){
  if(key.startsWith('santa|')){const g=S.santa.groups.find(x=>x.id===key.slice(6)),pr=g&&S.santa.pairs.find(p=>p.group_id===g.id&&p.giver===S.me);if(!pr)return null;return {name:name(pr.receiver),occ:'Secret Santa: '+g.name,wishes:wishesOf(pr.receiver).map(x=>x.t),have:[],budget:g.budget}}
  const {o:oid,p:pid}=key3(key),o=occById(oid),pe=o&&(o.people||[]).find(x=>x.id===pid);if(!pe)return null;
  return {name:pe.name,occ:o.name+' ('+(KINDS[o.kind]||'')+')',wishes:wishesOf(pe.uid).map(x=>x.t),have:(pe.gifts||[]).map(g=>g.t),budget:pe.budget};
}
async function askIdeas(key,about,budget){
  const c=ideaCtx(key);if(!c)return;
  S.idea={k:key,about,budget,busy:true};render(true);
  const r=await AI.ideas({...c,about,budget:budget||c.budget});
  S.idea={k:key,about,budget,out:r.out,src:r.src,wl:c.wishes.length>0,err:r.out.length?'':'Geen ideeën gevonden. Vertel iets meer en probeer opnieuw.'};
  render(true);
}
function ensureSantaPerson(gid){
  const g=S.santa.groups.find(x=>x.id===gid),pr=g&&S.santa.pairs.find(p=>p.group_id===gid&&p.giver===S.me);if(!pr)return null;
  let o=S.occs.find(x=>x.santa===gid);
  if(!o){o={id:'o-'+uid(),type:'occ',name:'Secret Santa: '+g.name,kind:'andere',date:g.event_date||'',budget:+g.budget||0,santa:gid,people:[],created:Date.now()};S.occs.push(o)}
  let pe=(o.people||[]).find(p=>p.uid===pr.receiver);
  if(!pe){pe={id:'p-'+uid(),name:name(pr.receiver),uid:pr.receiver,budget:+g.budget||0,gifts:[]};o.people=[...(o.people||[]),pe];saveOcc(o)}
  return {oid:o.id,pid:pe.id};
}
const newGift=(t,cost)=>({id:'g-'+uid(),t,done:false,due:'',cost:+cost||0,spent:0,tasks:[],shop:[]});
function addGiftTo(key,t,cost){let oid,pid;if(key.startsWith('santa|')){const r=ensureSantaPerson(key.slice(6));if(!r)return;oid=r.oid;pid=r.pid}else({o:oid,p:pid}=key3(key));editPerson(oid,pid,p=>{p.gifts=[...(p.gifts||[]),newGift(t,cost)];return p})}
function unlock(h){S.unlocked=true;ss.set('cp-unl',h)}
async function rpc(fn,args){const {data,error}=await sb.rpc(fn,args);if(error)throw error;return data}
const santaErr=e=>{const m=String(e&&e.message||'');return /unknown code/.test(m)?'Die code bestaat niet.':/already drawn/.test(m)?'Bij deze groep zijn de namen al getrokken.':/need 3/.test(m)?'Er zijn minstens 3 deelnemers nodig.':/no valid draw/.test(m)?'Met deze "trekt niet"-keuzes lukt geen trekking. Pas ze aan.':'Dat lukte niet. Probeer het opnieuw.'};

let searchT;
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.act!=='psearch')return;clearTimeout(searchT);const q=t.value.trim(),mode=t.dataset.mode,k=t.dataset.k||'';searchT=setTimeout(async()=>{try{if(q.length<2)return;const {data:r}=await sb.from('profiles').select('id,display_name').ilike('display_name','%'+q.replace(/[%_]/g,'')+'%').limit(8);S.search=(r||[]).filter(x=>x.id!==S.me).map(x=>({id:x.id,name:x.display_name})).slice(0,6);for(const x of S.search)S.names[x.id]=x.name||S.names[x.id];const el=t.parentElement.querySelector('.search');if(el)el.innerHTML=S.search.map(x=>'<li><button data-act="'+(mode==='link'?'linkto':'partner')+'" data-k="'+esc(k)+'" data-id="'+esc(x.id)+'">'+esc(x.name||'Onbekend')+'</button></li>').join('')||'<li class="empty small">Niemand gevonden.</li>'}catch(err){}},300)});

/* ---------- clicks ---------- */
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act]');if(!b||b.matches('input,select,textarea'))return;const a=b.dataset.act,k=b.dataset.k;
  if(a==='tab'){S.tab=b.dataset.v;if(S.tab==='home')S.occ=null;S.ask=null;S.idea={};render(true);window.scrollTo(0,0);if(S.tab==='advent'){const p=document.getElementById('pin');p&&p.focus()}}
  else if(a==='open'){S.occ=b.dataset.o;S.sub='personen';S.idea={};render(true);window.scrollTo(0,0)}
  else if(a==='close'){S.occ=null;render(true)}
  else if(a==='ask'){S.ask=S.ask===k?null:k;if(k.startsWith('ren:'))S.refocus='#pname';if(k.startsWith('bud:'))S.refocus='#pbud';render(true);if(!/^(ren|link|bud|share):/.test(k))setTimeout(()=>{if(S.ask===k){S.ask=null;render()}},4000)}
  else if(a==='delocc'){const o=occById(b.dataset.o);if(!o)return;const copy=JSON.parse(JSON.stringify(o));S.occs=S.occs.filter(x=>x.id!==o.id);S.occ=null;S.ask=null;render(true);delMine(o.id);toast('Gelegenheid gewist.',()=>{S.occs.push(copy);saveOcc(copy)})}
  else if(a==='delp'){const {o:oid,p:pid}=key3(k),o=occById(oid);if(!o)return;const before=(o.people||[]).slice();o.people=before.filter(x=>x.id!==pid);S.ask=null;saveOcc(o);toast('Persoon verwijderd.',()=>{const o2=occById(oid);if(o2){o2.people=before;saveOcc(o2)}})}
  else if(a==='sub-tab'){S.sub=b.dataset.v;render(true)}
  else if(a==='gopen'){S.openG.has(k)?S.openG.delete(k):S.openG.add(k);render(true)}
  else if(a==='gdel'){const {o:oid,p:pid,g:gid}=key3(k),o=occById(oid),pe=o&&(o.people||[]).find(x=>x.id===pid);if(!pe)return;const before=(pe.gifts||[]).slice();editPerson(oid,pid,p=>{p.gifts=before.filter(g=>g.id!==gid);return p});toast('Cadeau verwijderd.',()=>editPerson(oid,pid,p=>{p.gifts=before;return p}))}
  else if(a==='subdel'){const sc=b.dataset.scope,id=b.dataset.id,li=b.dataset.list,eid=b.dataset.e;let gone=null,idx=-1;editList(sc,id,li,l=>{idx=l.findIndex(x=>x.id===eid);gone=l[idx];return l.filter(x=>x.id!==eid)});gone&&toast('Verwijderd.',()=>editList(sc,id,li,l=>{const c=l.slice();c.splice(Math.min(idx,c.length),0,gone);return c}))}
  else if(a==='ideas'){S.idea=S.idea.k===k?{}:{k};S.refocus='#idea-about';render(true)}
  else if(a==='ideaadd'){const it=(S.idea.out||[])[+b.dataset.i];if(it){addGiftTo(S.idea.k||'',it.t,it.cost);toast('Toegevoegd aan je planner.')}}
  else if(a==='takewish'){const u=b.dataset.u,w=wishesOf(u).find(x=>x.id===b.dataset.w);if(!w)return;addGiftTo(k,w.t,0);const items=[...((S.reserv[S.me]||{}).items||[]),{o:u,w:w.id,at:new Date().toISOString()}];saveMine('reserv',{items});toast('Toegevoegd en gereserveerd.')}
  else if(a==='supplies'){const sc=b.dataset.scope,id=b.dataset.id;let title='',who='';if(sc==='d'){const d=curCal()&&curCal().days.find(x=>x.day===+id);title=d&&d.title;who=curCal()&&curCal().partner?name(curCal().partner):''}else{const {o,p,g}=key3(id),pe=occById(o)&&(occById(o).people||[]).find(x=>x.id===p),gg=pe&&(pe.gifts||[]).find(x=>x.id===g);title=gg&&gg.t;who=pe&&pe.name}if(!title)return;S.busy['sup'+id]=1;render(true);const r=await AI.supplies({title,name:who});delete S.busy['sup'+id];const f=x=>{x.tasks=mergeList(x.tasks||[],r.tasks);x.shop=mergeList(x.shop||[],r.shop);return x};if(sc==='d')editDay(+id,f);else{const {o,p,g}=key3(id);editGift(o,p,g,f)}toast('Benodigdheden aangevuld. Wis gerust wat je niet nodig hebt.')}
  else if(a==='linkto'){const {o,p}=key3(k);S.ask=null;S.search=[];if(!friendIds().includes(b.dataset.id))return;editPerson(o,p,x=>{x.uid=b.dataset.id;return x});toast('Gekoppeld aan '+name(b.dataset.id)+'.')}
  else if(a==='unlink'){const {o,p}=key3(k);S.ask=null;editPerson(o,p,x=>{delete x.uid;return x})}
  else if(a==='gocal'){const o=occById(b.dataset.o);if(!o)return;if(!S.cals[o.id]&&!S.ro){const c=newCal(o);S.cals[o.id]=c;saveCal(c)}S.cal=o.id;S.tab='advent';S.advSub='dagen';render(true);window.scrollTo(0,0)}
  else if(a==='calpick'){S.cal=b.dataset.v;S.advSub='dagen';render(true)}
  else if(a==='wdel'){const items=((S.wishes[S.me]||{}).items||[]).filter(x=>x.id!==b.dataset.w);saveMine('wishes',{items})}
  else if(a==='res'){const items=[...((S.reserv[S.me]||{}).items||[]),{o:b.dataset.o,w:b.dataset.w,at:new Date().toISOString()}];saveMine('reserv',{items})}
  else if(a==='unres'){const items=((S.reserv[S.me]||{}).items||[]).filter(x=>!(x.o===b.dataset.o&&x.w===b.dataset.w));saveMine('reserv',{items})}
  else if(a==='heart'){const r={items:{...((S.react[S.me]||{}).items||{})}};const c=r.items[k]||{};r.items[k]={...c,heart:!c.heart,at:new Date().toISOString()};saveMine('react',r)}
  else if(a==='lock'){S.unlocked=false;ss.set('cp-unl',null);render(true)}
  else if(a==='adv'){S.advSub=b.dataset.v;render(true)}
  else if(a==='openday'){const id=S.cal+b.dataset.d;S.openD.has(id)?S.openD.delete(id):S.openD.add(id);render(true)}
  else if(a==='flag'){const c=curCal(),n=+b.dataset.d,f=b.dataset.f,d=c&&c.days.find(x=>x.day===n);if(!d)return;const v=!d[f],p={[f]:v};if(f==='given'&&v)p.ready=true;if(f==='ready'&&!v)p.given=false;editDay(n,x=>Object.assign(x,p));if('given' in p&&c.partner)setReveal(c.id,n,cur=>p.given?{...(cur||{day:n,at:new Date().toISOString()}),given:true,label:d.label||''}:(cur?{day:cur.day,at:cur.at}:null))}
  else if(a==='notify'){const c=curCal(),n=+b.dataset.d;if(c&&c.partner)setReveal(c.id,n,cur=>({...(cur||{}),day:n,at:new Date().toISOString()}));else if(c){c.notified=[...new Set([...(c.notified||[]),n])];saveCal(c)}setTimeout(()=>render(true),300)}
  else if(a==='partner'){const c=curCal();if(!c)return;c.partner=b.dataset.id;S.search=[];saveCal(c);const r=S.reveals[S.me];if(r)pubReveal({...r,for:b.dataset.id});toast('Gekoppeld aan '+name(b.dataset.id)+'.')}
  else if(a==='unpartner'){const c=curCal();if(!c)return;c.partner='';saveCal(c)}
  else if(a==='resetpin'){S.prefs.pinHash='';S.unlocked=false;ss.set('cp-unl',null);savePrefs()}
  else if(a==='delcal'){const c=curCal();if(!c)return;const copy=JSON.parse(JSON.stringify(c));delete S.cals[c.id];S.cal=null;S.ask=null;render(true);delMine('advent:'+c.id);toast('Aftelkalender gewist.',()=>{S.cals[copy.id]=copy;S.cal=copy.id;saveCal(copy)})}
  else if(a==='pref'){S.prefs[k]=b.dataset.v;savePrefs()}
  else if(a==='kinddel'){S.prefs.kinds=(S.prefs.kinds||[]).filter(x=>x.k!==k);savePrefs()}
  else if(a==='amode'){S.auth={mode:b.dataset.v,msg:'',err:'',busy:false,email:S.auth.email};render(true)}
  else if(a==='logout'){ss.set('cp-unl',null);await sb.auth.signOut()}
  else if(a==='draw'){b.disabled=true;try{await rpc('draw_santa',{gid:b.dataset.g});toast('De namen zijn getrokken! 🎅');await loadSanta();render(true)}catch(err){toast(santaErr(err));render(true)}}
  else if(a==='undodraw'){S.ask=null;try{await rpc('undo_santa',{gid:b.dataset.g});await loadSanta();render(true)}catch(err){toast(santaErr(err))}}
  else if(a==='delgroup'){S.ask=null;try{ok(await sb.from('santa_groups').delete().eq('id',b.dataset.g));await loadSanta();render(true);toast('Groep gewist.')}catch(err){toast(santaErr(err))}}
  else if(a==='santakick'||a==='santaleave'){try{ok(await sb.from('santa_members').delete().eq('group_id',b.dataset.g).eq('user_id',a==='santaleave'?S.me:b.dataset.u));await loadSanta();render(true)}catch(err){toast(santaErr(err))}}
  else if(a==='santaplan'){const r=ensureSantaPerson(b.dataset.g);if(r){S.tab='home';S.occ=r.oid;S.sub='personen';render(true);window.scrollTo(0,0)}}
});
document.addEventListener('change',async e=>{
  const t=e.target,a=t.dataset.act,k=t.dataset.k;
  if(a==='occkind'){const d=nextKindDate(t.value),di=document.getElementById('occ-date'),ni=document.getElementById('occ-name');if(di)di.value=d;if(ni)ni.placeholder=KINDS[t.value]+(d?' '+d.slice(0,4):'');return}
  if(a==='preftab'){S.prefs.tabs={...S.prefs.tabs,[k]:t.checked};savePrefs();return}
  if(a==='prefpin'){S.prefs.nopin=!t.checked;if(!S.prefs.nopin){S.unlocked=!!S.prefs.pinHash}savePrefs();return}
  if(a==='prefsnow'){S.prefs.snow=t.checked;savePrefs();return}
  if(a==='prefsoon'){S.prefs.soon=+t.value;savePrefs();return}
  if(a==='avoid'){try{ok(await sb.from('santa_members').update({avoid:t.value||null}).eq('group_id',t.dataset.g).eq('user_id',t.dataset.u));const m=S.santa.members.find(x=>x.group_id===t.dataset.g&&x.user_id===t.dataset.u);if(m)m.avoid=t.value||null}catch(err){toast('Dat lukte niet.')}return}
  if(S.ro)return;
  if(a==='gdone'){const {o,p,g}=key3(k);editGift(o,p,g,x=>{x.done=t.checked;return x})}
  else if(a==='gf'){const {o,p,g}=key3(k),f=t.dataset.f;let v=t.value.trim();if(f==='cost'||f==='spent')v=Math.max(0,+v||0);if(f==='t'&&!v)return;editGift(o,p,g,x=>{x[f]=v;return x})}
  else if(a==='sub')editList(t.dataset.scope,t.dataset.id,t.dataset.list,l=>l.map(x=>x.id===t.dataset.e?{...x,done:t.checked}:x));
  else if(a==='obudget'){const o=occById(t.dataset.o);if(o){o.budget=Math.max(0,+t.value||0);saveOcc(o)}}
  else if(a==='pbudget'){const {o,p}=key3(k);editPerson(o,p,x=>{x.budget=Math.max(0,+t.value||0);return x})}
  else if(a==='wmark'){const c=curCal();if(!c)return;const m=new Set(c.wishMarks||[]);t.checked?m.add(t.dataset.w):m.delete(t.dataset.w);c.wishMarks=[...m];saveCal(c)}
  else if(a==='df'){const c=curCal(),n=+t.dataset.d,f=t.dataset.f;let v=t.value.trim();if(f==='cost')v=Math.max(0,+v||0);const d=c&&c.days.find(x=>x.day===n);if(!d||d[f]===v)return;editDay(n,x=>{x[f]=v;return x});if(f==='label'&&d.given&&c.partner)setReveal(c.id,n,cur=>cur?{...cur,label:v}:cur)}
});
/* Re-render that was postponed while typing waits until a tap or click has finished, so the button you tapped still exists. */
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.pending&&!typing()&&!S.pressing)render()},60));
document.addEventListener('pointerdown',e=>{if(app.contains(e.target))S.pressing=true},true);
const unpress=()=>setTimeout(()=>{S.pressing=false;if(S.pending&&!typing())render()},300);
document.addEventListener('pointerup',unpress,true);document.addEventListener('pointercancel',unpress,true);

/* ---------- forms ---------- */
document.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,k=f.dataset.form,inp=f.querySelector('input'),v=inp?inp.value.trim():'';const val=id=>{const el=document.getElementById(id);return el?el.value.trim():''};
  if(k==='auth')return doAuth();
  if(k==='myname'){const nv=val('my-name');if(!nv)return;S.myName=nv;render(true);write('profile',async()=>ok(await sb.from('profiles').update({display_name:nv}).eq('id',S.me))).then(()=>toast('Bewaard.'));return}
  if(k==='pin'){
    const p=val('pin'),p2=document.getElementById('pin2'),err=document.getElementById('pinerr'),box=document.getElementById('lockbox');
    const bad=m=>{err.textContent=m;box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake')};
    if(!/^\d{4,6}$/.test(p))return bad('Gebruik 4 tot 6 cijfers.');
    const h=await hash(p);
    if(p2){if(p2.value.trim()!==p)return bad('De twee codes zijn niet gelijk.');S.prefs.pinHash=h;unlock(h);savePrefs()}
    else if(h===S.prefs.pinHash){unlock(h);render(true);const c=curCal(),t=calToday(c);const td=t&&document.getElementById('day-'+t);td&&td.scrollIntoView({block:'center'})}
    else{document.getElementById('pin').value='';bad('Verkeerde code.')}
    return;
  }
  if(k==='kind'){const lb=val('k-label'),dt=val('k-date');if(!lb)return;S.prefs.kinds=[...(S.prefs.kinds||[]),{k:'c-'+uid(),label:lb,md:dt?dt.slice(5):''}];savePrefs();toast('Toegevoegd. Je vindt het terug bij "Soort".');return}
  if(k==='santanew'){const nm=val('sn-name');if(!nm)return toast('Geef de groep een naam.');try{const {data,error}=await sb.from('santa_groups').insert({owner:S.me,name:nm,budget:+val('sn-budget')||0,event_date:val('sn-date')||null,note:val('sn-note')}).select().single();if(error)throw error;ok(await sb.from('santa_members').insert({group_id:data.id,user_id:S.me}));await loadSanta();render(true);toast('Groep gemaakt. Deel de code met de anderen.')}catch(err){toast(santaErr(err))}return}
  if(k==='santajoin'){const c=val('sj-code');if(!c)return;try{await rpc('join_santa',{join_code:c});await loadSanta();render(true);toast('Je doet mee! 🎅')}catch(err){toast(santaErr(err))}return}
  if(S.ro)return;
  if(k==='occ'){const kind=val('occ-kind'),date=val('occ-date'),nm=val('occ-name')||KINDS[kind]+(date?' '+date.slice(0,4):'');const o={id:'o-'+uid(),type:'occ',name:nm,kind,date,budget:0,people:[],created:Date.now()};S.occs.push(o);S.occ=o.id;S.sub='personen';S.refocus='#p-name';saveOcc(o)}
  else if(k==='occinfo'){const o=occById(f.dataset.o);if(!o)return;o.name=val('oi-name')||o.name;o.kind=val('oi-kind');o.date=val('oi-date');o.budget=Math.max(0,+val('oi-budget')||0);o.note=val('oi-note');saveOcc(o);toast('Bewaard.')}
  else if(k==='person'){const o=occById(f.dataset.o),nm=val('p-name');if(!o||!nm)return;o.people=[...(o.people||[]),{id:'p-'+uid(),name:nm,budget:Math.max(0,+val('p-budget')||0),gifts:[]}];S.refocus='#p-name';saveOcc(o);toast(nm+' toegevoegd.')}
  else if(k==='pbud'){const {o,p}=key3(f.dataset.k);S.ask=null;editPerson(o,p,x=>{x.budget=Math.max(0,+val('pbud')||0);return x});toast('Budget bewaard.')}
  else if(k==='pname'){const {o,p}=key3(f.dataset.k);S.ask=null;if(!v){render(true);return}editPerson(o,p,x=>{x.name=v;return x})}
  else if(k==='gift'){if(!v)return;S.refocus='#'+CSS.escape(inp.id);addGiftTo(f.dataset.k,v,0)}
  else if(k==='sub'){if(!v)return;S.refocus='#'+CSS.escape(inp.id);editList(f.dataset.scope,f.dataset.id,f.dataset.list,l=>l.concat([{id:uid(),t:v,done:false}]))}
  else if(k==='idea'){if(!S.idea.busy)askIdeas(f.dataset.k,v,val('idea-budget'))}
  else if(k==='wish'){if(!v)return;const link=val('wish-link');S.refocus='#wish';const items=[...((S.wishes[S.me]||{}).items||[]),{id:uid(),t:v,link:/^https:\/\//.test(link)?link:'',at:new Date().toISOString()}];saveMine('wishes',{items})}
  else if(k==='react'){const r={items:{...((S.react[S.me]||{}).items||{})}};const c=r.items[f.dataset.k]||{};if((c.msg||'')===v)return;r.items[f.dataset.k]={...c,msg:v,at:new Date().toISOString()};saveMine('react',r);toast('Verstuurd.')}
  else if(k==='calstart'){const o=occById(val('cal-occ'));if(!o)return;const c=newCal(o);S.cals[o.id]=c;S.cal=o.id;S.advSub='dagen';saveCal(c);toast('Aftelkalender gestart voor '+o.name+'.')}
  else if(k==='calset'){const c=curCal();if(!c)return;const st=val('cs-start');if(st)c.start=st;resizeCal(c,val('cs-n'));c.budget=Math.max(0,+val('cs-budget')||0);saveCal(c);toast('Bewaard.')}
});
async function doAuth(){
  const A=S.auth,g=id=>{const el=document.getElementById(id);return el?el.value.trim():''};
  const email=g('a-mail'),pass=(document.getElementById('a-pass')||{}).value||'',nm=g('a-name');
  A.busy=true;A.err='';A.msg='';A.email=email;render(true);
  try{
    if(A.mode==='login'){const {error}=await sb.auth.signInWithPassword({email,password:pass});if(error)throw error}
    else if(A.mode==='signup'){const {data,error}=await sb.auth.signUp({email,password:pass,options:{data:{display_name:nm},emailRedirectTo:APP_URL}});if(error)throw error;if(!data.session){S.auth={mode:'login',msg:'Bijna klaar: klik op de link in de mail die we je stuurden, en log daarna hier in.',err:'',busy:false,email};render(true);return}}
    else if(A.mode==='forgot'){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:APP_URL});if(error)throw error;S.auth={mode:'login',msg:'Check je mail voor de link.',err:'',busy:false,email};render(true);return}
    else if(A.mode==='newpass'){const {error}=await sb.auth.updateUser({password:pass});if(error)throw error;S.auth={mode:'login',msg:'',err:'',busy:false};toast('Nieuw wachtwoord bewaard.')}
    A.busy=false;render(true);
  }catch(err){A.busy=false;const m=String(err&&err.message||'');A.err=/Invalid login/i.test(m)?'E-mail of wachtwoord klopt niet.':/not confirmed/i.test(m)?'Bevestig eerst je e-mailadres via de mail.':/already registered/i.test(m)?'Er bestaat al een account met dit e-mailadres.':/Password/i.test(m)?'Je wachtwoord moet minstens 6 tekens hebben.':/rate limit/i.test(m)?'Even te veel pogingen. Wacht een paar minuten.':'Dat lukte niet. Probeer het opnieuw.';render(true)}
}

/* ---------- data ---------- */
let loadT=null,chan=null;
async function loadSanta(){
  const [g,m,p]=await Promise.all([sb.from('santa_groups').select('*').order('created_at'),sb.from('santa_members').select('group_id,user_id,avoid'),sb.from('santa_pairs').select('group_id,giver,receiver')]);
  if(g.error){S.santa={ready:false,groups:[],members:[],pairs:[]};return}
  S.santa={ready:true,groups:g.data||[],members:m.data||[],pairs:p.data||[]};
  const ids=[...new Set([...S.santa.members.map(x=>x.user_id),...S.santa.groups.map(x=>x.owner),...S.santa.pairs.map(x=>x.receiver)])].filter(x=>x&&x!==S.me&&!S.names[x]);
  if(ids.length){const {data}=await sb.from('profiles').select('id,display_name').in('id',ids);for(const x of data||[])S.names[x.id]=x.display_name}
}
async function migrateLegacy(legacy){
  const y=legacy.year||new Date().getFullYear();
  let o=S.occs.find(x=>x.kind==='kerst'&&(x.date||'').startsWith(String(y)))||S.occs.find(x=>x.kind==='kerst');
  if(!o){o={id:'o-'+uid(),type:'occ',name:'Kerst '+y,kind:'kerst',date:y+'-12-25',budget:0,people:[],created:Date.now()};S.occs.push(o);const {id,...body}=o;await putMine(id,body)}
  const days=Array.isArray(legacy.days)?legacy.days:[];
  const c={id:o.id,start:y+'-12-01',n:days.length||24,budget:+legacy.budget||0,partner:legacy.partner||'',wishMarks:legacy.wishMarks||[],notified:legacy.notified||[],days};
  S.cals[o.id]=c;
  if(legacy.pinHash&&!S.prefs.pinHash){S.prefs.pinHash=legacy.pinHash;ls.set('cp-prefs',S.prefs);putMine('prefs',S.prefs)}
  const {id,...body}=c;await putMine('advent:'+id,body);await delMine('advent');
}
async function loadAll(){
  const seq=S.wseq;
  const [it,w,r,rv,rc]=await Promise.all([sb.from('items').select('key,data').eq('user_id',S.me),sb.from('wishes').select('user_id,items'),sb.from('reserv').select('user_id,items'),sb.from('reveals').select('user_id,for_user,days'),sb.from('react').select('user_id,items')]);
  if(it.error)throw it.error;
  if(S.loaded&&(S.inflight>0||S.wseq!==seq)){refresh();return}
  const occs=[],cals={};let legacy=null,prefs=null;
  for(const x of it.data||[]){if(x.key==='advent')legacy=x.data;else if(x.key==='prefs')prefs=x.data;else if(x.key.startsWith('advent:'))cals[x.key.slice(7)]={id:x.key.slice(7),...x.data};else if(x.data&&x.data.type==='occ')occs.push({id:x.key,...x.data})}
  const map=(res,f)=>{const m={};for(const x of (res.data||[]))m[x.user_id]=f(x);return m};
  S.occs=occs;S.cals=cals;
  if(prefs){S.prefs=mergePrefs(prefs);ls.set('cp-prefs',S.prefs);applyPrefs()}
  S.wishes=map(w,x=>({items:x.items||[]}));S.reserv=map(r,x=>({items:x.items||[]}));S.react=map(rc,x=>({items:x.items||{}}));
  S.reveals=map(rv,x=>({for:x.for_user||'',days:x.days||[]}));
  if(legacy&&!Object.keys(cals).length)await migrateLegacy(legacy);
  if(!S.prefs.nopin&&S.prefs.pinHash&&ss.get('cp-unl')===S.prefs.pinHash)S.unlocked=true;
  try{await loadSanta()}catch(e){}
  try{await loadFriends()}catch(e){}
  hydrateShared();
  const ids=[...new Set([...Object.keys(S.wishes),...Object.keys(S.reveals),...Object.values(S.reveals).map(x=>x.for),...Object.values(S.cals).map(c=>c.partner),...S.occs.flatMap(o=>(o.people||[]).map(p=>p.uid)),...S.vocc.map(o=>o.owner),...friendIds(),...S.friends.flatMap(f=>[f.requester,f.addressee]),...Object.values(S.shared).flatMap(r=>r.viewers||[])].filter(x=>x&&x!==S.me&&!S.names[x]))];
  if(ids.length){const {data}=await sb.from('profiles').select('id,display_name').in('id',ids);for(const p of data||[])S.names[p.id]=p.display_name}
  S.loaded=true;render();
}
function refresh(){clearTimeout(loadT);loadT=setTimeout(()=>loadAll().catch(()=>{}),500)}
async function start(session){
  if(!session){S.me=null;S.loaded=false;S.occs=[];S.cals={};S.unlocked=false;if(chan){sb.removeChannel(chan);chan=null}render(true);return}
  if(S.me===session.user.id)return;
  S.me=session.user.id;S.email=session.user.email;S.tab='home';S.occ=null;render(true);
  try{const {data}=await sb.from('profiles').select('display_name').eq('id',S.me).maybeSingle();S.myName=(data&&data.display_name)||(session.user.user_metadata||{}).display_name||'';if(!data)await sb.from('profiles').upsert({id:S.me,display_name:S.myName})}catch(e){}
  try{await loadAll()}catch(e){S.failed='Je planner kan niet geladen worden. Controleer je internet en herlaad de pagina.';render(true);return}
  chan=sb.channel('planner').on('postgres_changes',{event:'*',schema:'public'},refresh).subscribe();
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
}
