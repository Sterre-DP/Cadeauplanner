{
const APP_URL=location.origin+location.pathname;const CFG=window.CONFIG||{};let sb=null;
const app=document.getElementById('app'),navEl=document.getElementById('nav'),root=document.documentElement;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={gift:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8c-2-4-7-4-6-1 1 2 4 1 6 1zm0 0c2-4 7-4 6-1-1 2-4 1-6 1z"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',chev:'<path d="M6 9l6 6 6-6"/>',back:'<path d="M15 18l-6-6 6-6"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h11l2-8H6.5"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 0 1 0 6M21 20c0-2.6-1.6-4.8-4-5.6"/>',check:'<path d="M5 12l5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',hat:'<path d="M4 18h16"/><path d="M5 18c0-6 3-11 9-11 2 0 4 1 5 3l-3 1c-1-1-2-1-3-1"/><circle cx="19" cy="11" r="1.6"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>'};
const ic=(n,c)=>'<svg class="i'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>';
const BASEKINDS={kerst:'Kerst',sinterklaas:'Sinterklaas',nieuwjaar:'Nieuwjaar',valentijn:'Valentijn',pasen:'Pasen',moederdag:'Moederdag',vaderdag:'Vaderdag',verjaardag:'Verjaardag',andere:'Andere'};
let KINDS={...BASEKINDS};
const WD=['zo','ma','di','wo','do','vr','za'],MO=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const DEF_PREFS={layout:'warm',accent:'rood',size:'m',theme:'auto',tabs:{wens:true,agenda:true,advent:true,santa:true},kinds:[],soon:7,nopin:false,moederdag:'mei',pinHash:''};
const S={user:null,me:null,myName:'',loaded:false,failed:'',ro:false,occs:[],cals:{},cal:null,prefs:JSON.parse(JSON.stringify(DEF_PREFS)),wishes:{},reserv:{},reveals:{},react:{},names:{},santa:{ready:false,groups:[],members:[],pairs:[]},tab:'home',occ:null,sub:'personen',advSub:'dagen',unlocked:false,openG:new Set(),openD:new Set(),ask:null,idea:{},pending:false,refocus:null,search:[],inflight:0,wseq:0,pressing:false,busy:{}};
const queues={};let toastT,undoFn=null;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
function toast(m,undo){const t=document.getElementById('toast');t.textContent=m;undoFn=undo||null;if(undo){const b=document.createElement('button');b.textContent='Ongedaan maken';b.onclick=()=>{const f=undoFn;undoFn=null;t.classList.remove('on');f&&f()};t.appendChild(b)}t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>{t.classList.remove('on');undoFn=null},undo?6000:2600)}
function write(path,fn){S.inflight++;S.wseq++;queues[path]=(queues[path]||Promise.resolve()).then(fn).catch(e=>toast('Opslaan lukte niet. Controleer je internet en probeer opnieuw.')).finally(()=>{S.inflight--});return queues[path]}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const eur=v=>'€'+(Math.round((+v||0)*100)/100).toFixed(2).replace('.',',').replace(',00','');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const todayISO=()=>iso(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return iso(d)};
function daysTo(s){if(!s)return null;const t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(s+'T00:00:00')-t)/864e5)}
const dueTxt=n=>n<0?(-n)+' d te laat':n===0?'vandaag':n===1?'morgen':'over '+n+' d';
function fmt(s){const d=new Date(s+'T00:00:00');return WD[d.getDay()]+' '+d.getDate()+' '+MO[d.getMonth()]}
const frac=o=>{const l=[...(o.tasks||[]),...(o.shop||[])];return{d:l.filter(x=>x.done).length,n:l.length}};
const gp=g=>{if(g.done)return 1;const f=frac(g);return f.n?f.d/f.n:0};
const dp=d=>{if(d.given)return 1;const f=frac(d);return f.n?f.d/f.n:(d.ready?1:0)};
const avg=(a,f)=>a.length?a.reduce((s,x)=>s+f(x),0)/a.length:0;
const bar=(p,c)=>'<div class="bar'+(c?' '+c:'')+'"><i style="width:'+Math.max(0,Math.min(100,Math.round(p*100)))+'%"></i></div>';
const typing=()=>{const a=document.activeElement;return a&&app.contains(a)&&a.matches('input:not([type=checkbox]):not([type=date]),textarea')};
const name=id=>id===S.me?(S.myName||'Jij'):(S.names[id]||'Iemand');
const first=n=>String(n||'').split(' ')[0];
const occById=id=>S.occs.find(o=>o.id===id);
const giftsOf=o=>(o.people||[]).flatMap(p=>(p.gifts||[]).map(g=>({...g,pid:p.id,pname:p.name})));
const wishesOf=u=>u&&S.wishes[u]?(S.wishes[u].items||[]):[];

/* ---------- dates per kind ---------- */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da)}
function nthSunday(y,m,n){const d=new Date(y,m,1);d.setDate(1+((7-d.getDay())%7)+7*(n-1));return d}
function kindDate(kind,y){
  const c=(S.prefs.kinds||[]).find(x=>x.k===kind);
  if(c)return c.md?new Date(y,+c.md.slice(0,2)-1,+c.md.slice(3,5)):null;
  switch(kind){case'kerst':return new Date(y,11,25);case'sinterklaas':return new Date(y,11,6);case'nieuwjaar':return new Date(y,0,1);case'valentijn':return new Date(y,1,14);case'pasen':return easter(y);case'moederdag':return S.prefs.moederdag==='aug'?new Date(y,7,15):nthSunday(y,4,2);case'vaderdag':return nthSunday(y,5,2);default:return null}
}
function nextKindDate(kind){const t=new Date();t.setHours(0,0,0,0);for(const y of [t.getFullYear(),t.getFullYear()+1]){const d=kindDate(kind,y);if(!d)return '';if(d>=t)return iso(d)}return ''}
function syncKinds(){KINDS={...BASEKINDS};delete KINDS.andere;for(const c of S.prefs.kinds||[])KINDS[c.k]=c.label;KINDS.andere='Andere'}

/* ---------- preferences ---------- */
function applyPrefs(){const p=S.prefs;root.dataset.layout=p.layout||'warm';root.dataset.accent=p.accent||'rood';root.dataset.size=p.size||'m';if(p.theme==='light'||p.theme==='dark')root.dataset.theme=p.theme;else delete root.dataset.theme;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=p.layout==='minimal'?(matchMedia('(prefers-color-scheme: dark)').matches&&p.theme!=='light'||p.theme==='dark'?'#0d1712':'#fbfaf7'):'#1d4a33';syncKinds()}
function mergePrefs(x){const d=JSON.parse(JSON.stringify(DEF_PREFS));return {...d,...(x||{}),tabs:{...d.tabs,...((x||{}).tabs||{})}}}
function savePrefs(){ls.set('cp-prefs',S.prefs);applyPrefs();render(true);if(S.me)putMine('prefs',S.prefs)}
S.prefs=mergePrefs(ls.get('cp-prefs'));applyPrefs();

/* ---------- writes ---------- */
const ok=r=>{if(r&&r.error)throw r.error;return r};
function putMine(key,data){return write('i:'+key,async()=>ok(await sb.from('items').upsert({user_id:S.me,key,data,updated_at:new Date().toISOString()})))}
function delMine(key){return write('i:'+key,async()=>ok(await sb.from('items').delete().eq('user_id',S.me).eq('key',key)))}
function putShared(table,row){return write(table,async()=>ok(await sb.from(table).upsert({user_id:S.me,...row,updated_at:new Date().toISOString()})))}
function saveOcc(o){const {id,...body}=o;render(true);return putMine(id,body)}
const curCal=()=>S.cal&&S.cals[S.cal]?S.cals[S.cal]:null;
function saveCal(c){c=c||curCal();if(!c)return;render(true);const {id,...body}=c;return putMine('advent:'+id,body)}
function editPerson(oid,pid,fn){const o=occById(oid);if(!o)return;o.people=(o.people||[]).map(p=>p.id===pid?fn({...p}):p);saveOcc(o)}
function editGift(oid,pid,gid,fn){editPerson(oid,pid,p=>{p.gifts=(p.gifts||[]).map(g=>g.id===gid?fn({...g}):g);return p})}
function editDay(n,fn){const c=curCal();if(!c)return;c.days=c.days.map(d=>d.day===n?fn({...d}):d);saveCal(c)}
function editList(scope,id,list,fn){if(scope==='d')editDay(+id,d=>{d[list]=fn([...(d[list]||[])]);return d});else{const [o,p,g]=id.split('|');editGift(o,p,g,x=>{x[list]=fn([...(x[list]||[])]);return x})}}
function pubReveal(doc){S.reveals={...S.reveals,[S.me]:doc};return putShared('reveals',{for_user:doc.for||null,days:doc.days||[]})}
function setReveal(cal,day,fn){const c=S.cals[cal];const r={...(S.reveals[S.me]||{days:[]})};let l=(r.days||[]).slice();const i=l.findIndex(x=>x.day===day&&(x.cal||'')===cal);const nx=fn(i<0?null:{...l[i]});if(i>=0)l.splice(i,1);if(nx)l.push({...nx,cal,calName:c?c.name:''});l.sort((a,b)=>(a.cal||'')<(b.cal||'')?-1:(a.cal||'')>(b.cal||'')?1:a.day-b.day);pubReveal({for:c&&c.partner||r.for||'',days:l})}
function saveMine(col,doc){S[col]={...S[col],[S.me]:doc};render(true);putShared(col,{items:doc.items})}

/* ---------- calendars ---------- */
const calName=c=>{const o=occById(c.id);return o?o.name:(c.name||'Aftelkalender')};
const dayDate=(c,n)=>addDays(c.start,n-1);
const calToday=c=>{if(!c||!c.start)return 0;const n=-daysTo(c.start)+1;return n>=1&&n<=c.n?n:0};
function newCal(o){
  let start,n;const y=o.date?+o.date.slice(0,4):new Date().getFullYear();
  if(o.kind==='kerst'){start=y+'-12-01';n=24}
  else if(o.date){n=Math.min(24,Math.max(3,Math.max(daysTo(o.date),7)));start=addDays(o.date,-(n-1))}
  else{start=todayISO();n=7}
  if(o.kind==='kerst'&&o.date&&o.date<start){start=addDays(o.date,-23)}
  return {id:o.id,start,n,budget:0,partner:'',wishMarks:[],days:Array.from({length:n},(_,i)=>blankDay(i+1))};
}
const blankDay=n=>({day:n,title:'',label:'',how:'',cost:0,prep:'',ready:false,given:false,tasks:[],shop:[]});
function resizeCal(c,n){n=Math.max(1,Math.min(60,+n||c.n));const d=c.days.slice(0,n);for(let i=d.length+1;i<=n;i++)d.push(blankDay(i));c.days=d;c.n=n}

/* ---------- AI + slimme suggesties ---------- */
const CATALOG=[
['Koffiebonen van een lokale branderij + leuke mok',25,'koffie espresso ochtend'],['Pour-over koffieset',35,'koffie'],['Theeproeverij-doos met losse thee',22,'thee kruiden rustig'],['Zelfgemaakte theemix in een mooi potje',8,'thee zelfgemaakt'],
['Kookboek van een favoriete keuken',28,'koken eten keuken recept'],['Kookworkshop voor twee',60,'koken eten samen beleving'],['Bakpakket met vormpjes en recepten',20,'bakken koekjes taart zoet'],['Zelfgebakken koekjes in een blik',6,'bakken zelfgemaakt zoet'],
['Boek van een auteur die hij of zij leuk vindt + boekenlegger',20,'lezen boek roman verhalen'],['Leesbon voor de lokale boekhandel',25,'lezen boek'],['Leeslampje met klem',18,'lezen boek avond'],
['Vinylplaat van een favoriete artiest',30,'muziek vinyl plaat band'],['Concertticket',50,'muziek concert band beleving'],['Bluetooth-speakertje',35,'muziek tech'],['Zelfgemaakte playlist met QR-kaartje',0,'muziek zelfgemaakt'],
['Filmavond-pakket: popcorn, snoep, dekentje',18,'film serie avond knus'],['Bioscoopbon',25,'film beleving'],
['Sportbidon + energiereepjes',18,'sport lopen fitness fiets'],['Massagebal of foamroller',20,'sport fitness lopen ontspannen'],['Fietslampjes of fietstas',25,'fiets fietsen'],
['Wandelgids van de regio + thermos',30,'wandelen natuur buiten'],['Verrekijker voor vogels spotten',40,'natuur vogels buiten'],['Kamerplant in een mooie pot',20,'planten tuin groen interieur'],['Zaadjes en kweekpotjes',12,'tuin planten groen'],
['Gamekaart of digitaal tegoed',25,'gamen games console'],['Gezelschapsspel voor 2 tot 4 spelers',30,'spel spelletjes gezelschapsspel samen'],['Legpuzzel van 1000 stukjes',18,'puzzel rustig'],
['Fotoboek met mooie herinneringen',30,'foto herinnering zelfgemaakt'],['Instant camera-filmpjes',20,'foto camera'],['Ingelijste foto van een fijn moment',12,'foto herinnering'],
['Reisgids voor een droombestemming',22,'reizen reis vakantie'],['Paspoorthoesje of bagagelabel met naam',15,'reizen reis'],
['Warme sjaal of muts',25,'mode kleren winter warm'],['Gezellige sokken + slippers',20,'kleren warm knus'],['Sieraad met initiaal',30,'mode sieraad juwelen'],
['Verzorgingsset (badbruis, handcrème, kaars)',25,'beauty verzorging wellness ontspannen'],['Wellnessbon',50,'wellness ontspannen beleving'],['Geurkaars',15,'interieur knus ontspannen'],
['Schetsboek + goede potloden',18,'kunst tekenen creatief'],['Aquarelset',25,'kunst schilderen creatief'],['Knutselpakket (bv. borduren of haken)',22,'knutselen creatief handwerk'],
['Speelgoed of boekje voor de kinderen + iets lekkers',25,'kinderen gezin familie'],['Familiespel voor jong en oud',25,'gezin familie spel kinderen'],
['Fles wijn met persoonlijk etiket',15,'wijn drank aperitief'],['Speciaalbierpakket',20,'bier drank'],['Mate-set met kalebas en bombilla',30,'mate thee'],
['Draadloze oplader',25,'tech gsm'],['Slimme lamp',20,'tech interieur'],
['Speeltje en snoepjes voor de hond of kat',15,'dieren hond kat huisdier'],['Fotokussen met het huisdier',25,'dieren huisdier hond kat foto'],
['Bon voor een dagje samen op stap',0,'beleving samen tijd'],['Ontbijt op bed',10,'samen ontbijt verrassing'],['Potje met redenen waarom je iemand graag ziet',3,'zelfgemaakt liefde persoonlijk']
];
const SUPPLY=[
[/trui|patchwork|naai|kleding maken/,['Patroon of dier kiezen','Stof uitknippen','Naaien','Afwerken'],['Trui of basiskledingstuk','Stofresten','Naaigaren','Spelden']],
[/foto|fotoboek|album|puzzel|lijst/,['Foto\'s kiezen','Foto\'s afdrukken','In elkaar zetten'],['Fotopapier of afdrukken','Lijm of plakband']],
[/brief|kaart|kaartje|open when/,['Tekst schrijven','Kaart versieren'],['Mooie kaarten of papier','Enveloppen','Goede pen']],
[/koek|bak|taart|cake|brownie/,['Recept kiezen','Bakken','Laten afkoelen en verpakken'],['Bloem','Suiker','Boter','Eieren','Uitsteekvormpjes','Blik of zakjes']],
[/thee|krans/,['Theemix samenstellen','In zakjes of potjes verpakken'],['Losse thee of kruiden','Theezakjes of potjes','Lint']],
[/snoep|choco|chocola|letter|cacao|marshmallow/,['Kaartje schrijven'],['Snoep of chocolade']],
[/pot|potje|redenen|jar/,['Briefjes schrijven','Potje vullen en versieren'],['Glazen potje','Papier','Lint']],
[/ticket|bon|coupon|kraskaart/,['Ontwerpen','Afdrukken','Uitknippen'],['Stevig papier of karton']],
[/kerstbal|bal/,['Beschrijven of versieren','Laten drogen'],['Blanco kerstbal','Lakstift']],
[/sok|sjaal|muts|kleren|trui kopen/,[],['Juiste maat checken']],
[/drank|bier|wijn|etiket|fles/,['Etiket ontwerpen en printen','Etiket opkleven'],['Het drankje','Etiketpapier']],
[/ontbijt|brunch/,['Ontbijt klaarzetten'],['Croissants of brood','Beleg','Sap of koffie']],
[/elf/,['Elk dagje een nieuwe plek bedenken'],['Elf','Kleine attributen']],
[/mate/,[],['Kalebas','Bombilla','Yerba mate']],
[/kaars/,['Kaars gieten'],['Was','Lont','Potje','Geurolie']],
[/bingo|spel|quiz|vragen/,['Vragen of kaarten bedenken','Afdrukken en knippen'],['Papier','Stiften']],
[/film|popcorn|bioscoop/,['Film kiezen'],['Popcorn','Snoep']],
[/plant|bloem/,[],['Plant','Mooie pot']],
[/boek|book/,['Persoonlijk tekstje voorin schrijven'],['Boek']]
];
const AI={off:false,
  async call(task,data){if(AI.off||!sb)return null;try{const {data:r,error}=await sb.functions.invoke('cadeau-ai',{body:{task,...data}});if(error){if(/404|not found|FunctionsHttpError|FunctionsRelayError|FunctionsFetchError/i.test(String(error.name||error.message||'')))AI.off=true;return null}if(!r||r.error){if(r&&r.error==='no_key')AI.off=true;return null}return r}catch(e){AI.off=true;return null}},
  async ideas(d){const r=await AI.call('ideas',d);if(r&&Array.isArray(r.ideas)&&r.ideas.length)return {out:r.ideas.slice(0,6).map(x=>({t:String(x.t||''),why:String(x.why||''),cost:+x.cost||0})),src:'ai'};return {out:localIdeas(d),src:'local'}},
  async supplies(d){const r=await AI.call('supplies',d);if(r&&(Array.isArray(r.tasks)||Array.isArray(r.shop)))return {tasks:(r.tasks||[]).map(String),shop:(r.shop||[]).map(String)};return localSupplies(d.title)}
};
function localIdeas(d){
  const txt=((d.about||'')+' '+(d.wishes||[]).join(' ')+' '+(d.occ||'')).toLowerCase(),have=new Set((d.have||[]).map(x=>x.toLowerCase())),b=+d.budget||0,out=[];
  for(const w of (d.wishes||[]).slice(0,3))if(!have.has(w.toLowerCase()))out.push({t:w,why:'Staat op de verlanglijst van '+first(d.name)+'.',cost:0});
  const scored=CATALOG.map(([t,c,tags])=>{let s=0;for(const k of tags.split(' '))if(k.length>2&&txt.includes(k))s+=2;if(b&&c>b*1.25)s-=5;if(b&&c<=b)s+=1;return {t,cost:c,s:s+Math.random()}}).filter(x=>!have.has(x.t.toLowerCase())).sort((a,b)=>b.s-a.s);
  for(const x of scored){if(out.length>=6)break;out.push({t:x.t,cost:x.cost,why:x.s>=2?'Past bij wat je over '+first(d.name)+' vertelde.':'Een leuk idee dat bijna altijd in de smaak valt.'})}
  return out;
}
function localSupplies(title){const t=String(title||'').toLowerCase(),tasks=[],shop=[];for(const [re,ta,sh] of SUPPLY)if(re.test(t)){tasks.push(...ta);shop.push(...sh)}if(!tasks.length&&!shop.length){tasks.push('Kopen of maken');shop.push(title)}tasks.push('Inpakken + label');shop.push('Inpakpapier en cadeaulabel');return {tasks,shop}}
function mergeList(list,add){const have=new Set(list.map(x=>x.t.trim().toLowerCase()));const out=list.slice();for(const t of add){const k=String(t).trim();if(k&&!have.has(k.toLowerCase())){have.add(k.toLowerCase());out.push({id:uid(),t:k,done:false})}}return out}

/* ---------- nav ---------- */
function nextOcc(){const f=S.occs.filter(o=>o.date&&daysTo(o.date)>=0).sort((a,b)=>a.date<b.date?-1:1);return f[0]}
function renderNav(){
  if(!S.me){navEl.innerHTML='';document.getElementById('sub').textContent='Plan je cadeaus, rustig en op tijd.';return}
  const advDot=Object.values(S.cals).some(c=>{const t=calToday(c),d=t&&c.days.find(x=>x.day===t);return d&&!d.given&&d.title});
  const T=S.prefs.tabs,items=[['home','gift','Gelegenheden','Planner'],T.wens&&['wens','list','Verlanglijsten','Wensen'],T.agenda&&['agenda','cal','Agenda','Agenda'],T.advent&&['advent','star','Aftelkalender','Aftellen'],T.santa&&['santa','hat','Secret Santa','Santa'],['account','gear','Ik','Ik']].filter(Boolean);
  if(!items.some(x=>x[0]===S.tab))S.tab='home';
  navEl.innerHTML=items.map(([k,i,l,sl])=>'<button data-act="tab" data-v="'+k+'"'+(S.tab===k?' aria-current="page"':'')+' aria-label="'+l+'">'+ic(i)+'<span class="l">'+l+'</span><span class="s">'+sl+'</span>'+(k==='advent'&&advDot?'<span class="dot"></span>':'')+'</button>').join('');
  const n=nextOcc(),d=n?daysTo(n.date):null;
  document.getElementById('sub').textContent=(S.myName?'Hallo '+first(S.myName)+'. ':'')+(n?(d===0?n.name+' is vandaag!':'Nog '+d+' '+(d===1?'dag':'dagen')+' tot '+n.name+'.'):'Plan je cadeaus, rustig en op tijd.');
}
function render(force){
  if(!force&&(typing()||S.pressing)){S.pending=true;return}
  S.pending=false;renderNav();
  if(S.failed){app.innerHTML='<div class="card"><p class="empty">'+esc(S.failed)+'</p></div>';return}
  if(S.me&&!S.loaded){app.innerHTML='<p class="empty">Even laden…</p>';return}
  let h=S.ro?'<p class="note">Je kan deze planner bekijken maar nog niets bewaren.</p>':'';
  h+=!S.me?viewAuth():S.tab==='account'?viewAccount():S.tab==='home'?(S.occ&&occById(S.occ)?viewOcc(occById(S.occ)):viewHome()):S.tab==='wens'?viewWishes():S.tab==='agenda'?viewAgenda():S.tab==='santa'?viewSanta():viewAdvent();
  app.innerHTML=h;
  if(S.refocus){const el=app.querySelector(S.refocus);el&&el.focus();S.refocus=null}
}

/* ---------- partner view of calendars ---------- */
function forMe(){
  let h='';
  for(const [owner,r] of Object.entries(S.reveals)){
    if(owner===S.me||r.for!==S.me)continue;
    const groups={};for(const x of r.days||[])(groups[x.cal||'']=groups[x.cal||'']||{name:x.calName||'',days:[]}).days.push(x);
    if(!Object.keys(groups).length)groups['']={name:'',days:[]};
    const mine=(S.react[S.me]||{items:{}}).items||{};
    for(const [cal,g] of Object.entries(groups)){
      const nd=g.days,ds=nd.map(x=>x.day),waiting=nd.filter(x=>!x.given),max=Math.max(24,...ds);
      h+='<section class="forhim"><h3>'+(g.name?esc(g.name)+' · ':'')+'aftelkalender van '+esc(first(name(owner)))+'</h3><p>'+(waiting.length?'Dag '+Math.max(...waiting.map(x=>x.day))+' ligt voor je klaar. Kom het maar halen.':nd.length?'Alles wat klaarlag, heb je gekregen. Morgen meer.':'Hier verschijnen je pakjes zodra ze klaarliggen.')+'</p><div class="lights'+(max>24?' many':'')+'">';
      for(let n=1;n<=max;n++)h+='<div class="bulb'+(ds.includes(n)?' given':'')+'"><b></b><span>'+n+'</span></div>';
      h+='</div>';
      const op=nd.filter(x=>x.given).sort((a,b)=>b.day-a.day);
      if(op.length){h+='<div class="opened">';for(const x of op){const k=owner+'_'+(x.cal?x.cal+'_':'')+x.day,rr=mine[k]||{};h+='<div class="oday"><span class="small" style="color:#cfe2d6">Dag '+x.day+'</span>'+(x.label?'<q>'+esc(x.label)+'</q>':'')+'<div class="inline" style="flex-wrap:wrap"><button class="heart" data-act="heart" data-k="'+esc(k)+'" aria-pressed="'+!!rr.heart+'">'+ic('heart')+(rr.heart?'Hartje gestuurd':'Stuur een hartje')+'</button><form class="inline" data-form="react" data-k="'+esc(k)+'" style="flex:1;min-width:200px"><input class="field" id="r-'+esc(k)+'" placeholder="Stuur een berichtje" value="'+esc(rr.msg||'')+'" autocomplete="off"><button class="btn danger sm">Stuur</button></form></div></div>'}h+='</div>'}
      h+='</section>';
    }
  }
  return h;
}

/* ---------- home + occasion ---------- */
function kindOptions(sel){return Object.entries(KINDS).map(([k,v])=>'<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(v)+'</option>').join('')}
function viewHome(){
  let h=forMe();
  const soon=S.occs.flatMap(o=>giftsOf(o).filter(g=>!g.done&&g.due&&daysTo(g.due)<=(+S.prefs.soon||7)).map(g=>({...g,occ:o.name}))).sort((a,b)=>a.due<b.due?-1:1);
  if(soon.length)h+='<section class="banner"><h3>'+ic('bell')+'Binnenkort</h3><ul>'+soon.slice(0,6).map(g=>{const n=daysTo(g.due),f=frac(g);return '<li><span class="when'+(n<0?' late':'')+'">'+dueTxt(n)+'</span><span>'+esc(g.t)+' <span class="muted small">· '+esc(g.pname)+' · '+esc(g.occ)+(f.n?' · nog '+(f.n-f.d)+' te doen':'')+'</span></span></li>'}).join('')+'</ul></section>';
  h+='<div class="head"><div class="grow"><h2>Mijn gelegenheden</h2><p class="muted small" style="margin:4px 0 0">Alleen jij ziet je planner. Verlanglijsten deel je met iedereen die een account heeft.</p></div></div><div class="grid">';
  for(const o of [...S.occs].sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1)){
    const g=giftsOf(o),p=avg(g,gp),spent=g.reduce((s,x)=>s+(+x.spent||0),0),plan=g.reduce((s,x)=>s+(+x.cost||0),0),n=o.date?daysTo(o.date):null;
    h+='<button class="card ribbon occ" data-act="open" data-o="'+esc(o.id)+'"><div class="row"><h3>'+esc(o.name)+'</h3><span class="pill">'+esc(KINDS[o.kind]||'Andere')+'</span></div><div class="row muted small"><span>'+(o.date?fmt(o.date)+(n>=0?' · '+(n===0?'vandaag':'nog '+n+' d'):''):'Geen datum')+'</span><span>'+(o.people||[]).length+' personen · '+g.length+' cadeaus</span></div>'+bar(p)+'<div class="row small"><span><b>'+Math.round(p*100)+'%</b> klaar'+(S.cals[o.id]?' · '+ic('star')+' aftelkalender':'')+'</span><span class="muted">'+(o.budget?eur(Math.max(spent,plan))+' van '+eur(o.budget):plan?eur(plan)+' gepland':'')+'</span></div></button>';
  }
  if(!S.ro){const k0=Object.keys(KINDS)[0],d0=nextKindDate(k0);h+='<form class="card form" data-form="occ"><h3>Nieuwe gelegenheid</h3><div class="cols"><label class="l">Soort<select class="field" id="occ-kind" data-act="occkind">'+kindOptions(k0)+'</select></label><label class="l">Datum<input class="field" type="date" id="occ-date" value="'+d0+'"></label></div><label class="l">Naam<input class="field" id="occ-name" placeholder="'+esc(KINDS[k0]+(d0?' '+d0.slice(0,4):''))+'" autocomplete="off"></label><p class="muted small" style="margin:0">De datum vult zich in volgens de soort. Je kan ze nog aanpassen.</p><button class="btn">'+ic('plus')+'Aanmaken</button></form>'}
  return h+'</div>';
}
function sublist(scope,id,list,title,items){
  const d=items.filter(x=>x.done).length,ed=!S.ro;
  let h='<div class="sl"><h4><span>'+title+'</span><span>'+(items.length?d+'/'+items.length:'')+'</span></h4><ul>';
  for(const x of items)h+='<li><label class="chk"><input type="checkbox" data-act="sub" data-scope="'+scope+'" data-id="'+esc(id)+'" data-list="'+list+'" data-e="'+esc(x.id)+'"'+(x.done?' checked':'')+(ed?'':' disabled')+'><span>'+esc(x.t)+'</span></label>'+(ed?'<button class="icon del" aria-label="Verwijderen" data-act="subdel" data-scope="'+scope+'" data-id="'+esc(id)+'" data-list="'+list+'" data-e="'+esc(x.id)+'">'+ic('x')+'</button>':'')+'</li>';
  h+='</ul>';
  if(ed){const fid='f'+(scope+id+list).replace(/[^\w-]/g,'_');h+='<form class="add" data-form="sub" data-scope="'+scope+'" data-id="'+esc(id)+'" data-list="'+list+'"><input class="field" id="'+fid+'" placeholder="'+(list==='shop'?'Iets om te kopen':'Taak toevoegen')+'" autocomplete="off"><button class="btn sec" aria-label="Toevoegen">'+ic('plus')+'</button></form>'}
  return h+'</div>';
}
const suppliesBtn=(scope,id)=>'<button class="btn sec sm" data-act="supplies" data-scope="'+scope+'" data-id="'+esc(id)+'"'+(S.busy['sup'+id]?' disabled':'')+'>'+ic('spark')+(S.busy['sup'+id]?'Even denken…':'Vul benodigdheden aan')+'</button>';
function wishbox(u,key){
  const w=wishesOf(u);if(!u)return '';
  const res=Object.entries(S.reserv).flatMap(([by,r])=>((r&&r.items)||[]).map(x=>({...x,by})));
  return '<div class="wishbox"><h4>Verlanglijst van '+esc(first(name(u)))+'</h4>'+(w.length?'<ul>'+w.map(x=>{const r=res.find(z=>z.o===u&&z.w===x.id),mine=r&&r.by===S.me;return '<li><span>'+esc(x.t)+(r?' <span class="pill '+(mine?'':'gold')+'">'+(mine?'jij koopt dit':'gereserveerd')+'</span>':'')+'</span>'+(S.ro||r?'':'<button class="btn sm sec" data-act="takewish" data-k="'+esc(key)+'" data-u="'+esc(u)+'" data-w="'+esc(x.id)+'">'+ic('plus')+'Neem</button>')+'</li>'}).join('')+'</ul>':'<p class="empty small">Nog niets op de lijst.</p>')+'</div>';
}
function viewOcc(o){
  const g=giftsOf(o),p=avg(g,gp),plan=g.reduce((s,x)=>s+(+x.cost||0),0),spent=g.reduce((s,x)=>s+(+x.spent||0),0),n=o.date?daysTo(o.date):null;
  let h='<button class="btn ghost sm back" data-act="close">'+ic('back')+'Alle gelegenheden</button><div class="head"><div class="grow"><h2>'+esc(o.name)+'</h2><p class="muted small" style="margin:4px 0 0">'+esc(KINDS[o.kind]||'Andere')+(o.date?' · '+fmt(o.date)+(n>=0?' · nog '+n+' dagen':''):'')+'</p></div>';
  h+='<button class="btn sec sm" data-act="gocal" data-o="'+esc(o.id)+'">'+ic('star')+(S.cals[o.id]?'Aftelkalender':'Aftelkalender starten')+'</button>';
  if(!S.ro)h+=S.ask==='occ:'+o.id?'<button class="btn danger sm" data-act="delocc" data-o="'+esc(o.id)+'">'+ic('trash')+'Echt wissen</button>':'<button class="btn sec sm" data-act="ask" data-k="occ:'+esc(o.id)+'">'+ic('trash')+'Wissen</button>';
  h+='</div><div class="kpis"><div class="kpi"><span>Klaar</span><strong>'+Math.round(p*100)+'%</strong>'+bar(p,'thin')+'</div><div class="kpi"><span>Cadeaus</span><strong>'+g.filter(x=>x.done).length+' / '+g.length+'</strong></div><div class="kpi"><span>Gepland</span><strong>'+eur(plan)+'</strong></div><div class="kpi"><span>Uitgegeven'+(o.budget?' van '+eur(o.budget):'')+'</span><strong>'+eur(spent)+'</strong>'+(o.budget?bar(spent/o.budget,'thin money'+(spent>o.budget?' over':'')):'')+'</div></div>';
  h+='<div class="seg" style="margin-bottom:16px">'+[['personen','Personen'],['shop','Boodschappen'],['budget','Budget'],['info','Gegevens']].map(([k,l])=>'<button data-act="sub-tab" data-v="'+k+'" aria-pressed="'+(S.sub===k)+'">'+l+'</button>').join('')+'</div>';
  if(S.sub==='shop')return h+occShop(o);
  if(S.sub==='budget')return h+occBudget(o);
  if(S.sub==='info')return h+occInfo(o);
  h+='<div class="grid">';
  for(const pe of o.people||[]){
    const gs=pe.gifts||[],pp=avg(gs,gp),ps=gs.reduce((s,x)=>s+(+x.spent||0),0),pl=gs.reduce((s,x)=>s+(+x.cost||0),0),key=o.id+'|'+pe.id;
    h+='<article class="card ribbon">';
    if(S.ask==='ren:'+key)h+='<form class="inline" data-form="pname" data-k="'+esc(key)+'" style="margin:4px 0 10px"><input class="field" id="pname" value="'+esc(pe.name)+'" aria-label="Naam"><button class="btn sm">Bewaar</button></form>';
    else h+='<div class="ch"><h3>'+esc(pe.name)+'</h3><span class="muted small">'+eur(Math.max(ps,pl))+(pe.budget?' / '+eur(pe.budget):'')+'</span>'+(S.ro?'':'<button class="icon" title="Cadeau-ideeën" aria-label="Cadeau-ideeën" data-act="ideas" data-k="'+esc(key)+'">'+ic('spark')+'</button><button class="icon" title="Koppel aan account" aria-label="Koppel aan een account" data-act="ask" data-k="link:'+esc(key)+'">'+ic('link')+'</button><button class="icon" aria-label="Naam aanpassen" data-act="ask" data-k="ren:'+esc(key)+'">'+ic('pen')+'</button>'+(S.ask==='delp:'+key?'<button class="btn danger sm" data-act="delp" data-k="'+esc(key)+'">Wis</button>':'<button class="icon del" aria-label="Persoon verwijderen" data-act="ask" data-k="delp:'+esc(key)+'">'+ic('trash')+'</button>'))+'</div>';
    if(S.ask==='link:'+key)h+='<div class="form" style="margin-bottom:10px"><p class="muted small" style="margin:0">'+(pe.uid?'Gekoppeld aan <b>'+esc(name(pe.uid))+'</b>. ':'')+'Zoek iemand met een account om zijn of haar verlanglijst hier te zien.</p><input class="field" id="lsearch" placeholder="Naam" autocomplete="off" data-act="psearch" data-mode="link" data-k="'+esc(key)+'"><ul class="search"></ul>'+(pe.uid?'<button class="btn ghost sm" data-act="unlink" data-k="'+esc(key)+'">Ontkoppelen</button>':'')+'</div>';
    else if(pe.uid)h+='<p class="muted small" style="margin:-6px 0 8px">'+ic('link')+' '+esc(name(pe.uid))+'</p>';
    h+=bar(pp,'thin'+(pe.budget&&Math.max(ps,pl)>pe.budget?' over':''));
    if(pe.uid)h+=wishbox(pe.uid,key);
    h+='<ul style="margin-top:8px">';
    for(const g of gs){
      const k=key+'|'+g.id,op=S.openG.has(k),f=frac(g),dn=daysTo(g.due);
      h+='<li class="gift'+(op?' open':'')+'"><div class="grow2"><label class="chk" aria-label="Klaar"><input type="checkbox" data-act="gdone" data-k="'+esc(k)+'"'+(g.done?' checked':'')+(S.ro?' disabled':'')+'></label><button class="gopen" data-act="gopen" data-k="'+esc(k)+'" aria-expanded="'+op+'"><span class="gt'+(g.done?' done':'')+'">'+esc(g.t)+'</span><span class="meta">'+(f.n?'<span>'+f.d+'/'+f.n+' taken</span>':'')+(g.due?'<span class="'+(dn<0&&!g.done?'late':'')+'">'+fmt(g.due)+'</span>':'')+(+g.cost||+g.spent?'<span>'+eur(+g.spent||+g.cost)+'</span>':'')+'</span></button><span class="chev">'+ic('chev')+'</span></div>';
      if(op){
        h+='<div class="gbody">'+bar(gp(g),'thin')+sublist('g',k,'tasks','Te doen',g.tasks||[])+sublist('g',k,'shop','Boodschappen',g.shop||[]);
        if(!S.ro)h+='<div>'+suppliesBtn('g',k)+'</div><label class="l">Naam van het cadeau<input class="field" data-act="gf" data-f="t" data-k="'+esc(k)+'" value="'+esc(g.t)+'"></label><div class="cols"><label class="l">Gepland (€)<input class="field" type="number" inputmode="decimal" min="0" step="0.5" data-act="gf" data-f="cost" data-k="'+esc(k)+'" value="'+esc(g.cost||'')+'"></label><label class="l">Betaald (€)<input class="field" type="number" inputmode="decimal" min="0" step="0.5" data-act="gf" data-f="spent" data-k="'+esc(k)+'" value="'+esc(g.spent||'')+'"></label><label class="l">Deadline<input class="field" type="date" data-act="gf" data-f="due" data-k="'+esc(k)+'" value="'+esc(g.due||'')+'"></label></div><label class="l">Notities<textarea class="field" data-act="gf" data-f="note" data-k="'+esc(k)+'">'+esc(g.note||'')+'</textarea></label><div><button class="btn ghost sm" data-act="gdel" data-k="'+esc(k)+'">'+ic('trash')+'Cadeau verwijderen</button></div>';
        h+='</div>';
      }
      h+='</li>';
    }
    h+='</ul>';
    if(!gs.length)h+='<p class="empty">Nog geen cadeau.</p>';
    if(S.idea.k===key)h+=ideaPanel(key,pe.name,pe.budget);
    if(!S.ro)h+='<form class="add" data-form="gift" data-k="'+esc(key)+'"><input class="field" id="g-'+esc(pe.id)+'" placeholder="Cadeau toevoegen" autocomplete="off"><button class="btn" aria-label="Toevoegen">'+ic('plus')+'</button></form>';
    h+='</article>';
  }
  if(!S.ro)h+='<form class="card form" data-form="person" data-o="'+esc(o.id)+'"><h3>Persoon toevoegen</h3><label class="l">Naam<input class="field" id="p-name" placeholder="bv. Mama, Gezin Peeters" autocomplete="off"></label><label class="l">Budget (€, mag leeg)<input class="field" id="p-budget" type="number" inputmode="decimal" min="0"></label><button class="btn">'+ic('plus')+'Toevoegen</button></form>';
  return h+'</div>';
}
function occInfo(o){
  return '<form class="card form" data-form="occinfo" data-o="'+esc(o.id)+'" style="max-width:520px"><h3>Gegevens</h3><label class="l">Naam<input class="field" id="oi-name" value="'+esc(o.name)+'"></label><div class="cols"><label class="l">Soort<select class="field" id="oi-kind">'+kindOptions(o.kind)+'</select></label><label class="l">Datum<input class="field" type="date" id="oi-date" value="'+esc(o.date||'')+'"></label></div><label class="l">Budget (€)<input class="field" type="number" inputmode="decimal" min="0" id="oi-budget" value="'+esc(o.budget||'')+'"></label><label class="l">Notities<textarea class="field" id="oi-note">'+esc(o.note||'')+'</textarea></label><button class="btn">Bewaar</button></form>';
}
function occShop(o){
  let h='<article class="card">',n=0,d=0,any=0;
  for(const pe of o.people||[])for(const g of pe.gifts||[]){const l=g.shop||[];if(!l.length)continue;any=1;n+=l.length;d+=l.filter(x=>x.done).length;h+='<div class="sl" style="margin-bottom:12px"><h4><span>'+esc(pe.name)+' · '+esc(g.t)+'</span></h4><ul>'+l.map(x=>'<li><label class="chk"><input type="checkbox" data-act="sub" data-scope="g" data-id="'+esc(o.id+'|'+pe.id+'|'+g.id)+'" data-list="shop" data-e="'+esc(x.id)+'"'+(x.done?' checked':'')+(S.ro?' disabled':'')+'><span>'+esc(x.t)+'</span></label></li>').join('')+'</ul></div>'}
  if(!any)h+='<p class="empty">Nog geen boodschappen. Je voegt ze toe bij een cadeau, of laat ze aanvullen met "Vul benodigdheden aan".</p>';
  return '<div class="head"><div class="grow"><h3>'+d+' van '+n+' gekocht</h3></div></div>'+h+'</article>';
}
function occBudget(o){
  const g=giftsOf(o),plan=g.reduce((s,x)=>s+(+x.cost||0),0),spent=g.reduce((s,x)=>s+(+x.spent||0),0);
  let h='<div class="grid"><article class="card form"><h3>Totaal</h3>'+(S.ro?'':'<label class="l">Budget voor '+esc(o.name)+' (€)<input class="field" type="number" inputmode="decimal" min="0" data-act="obudget" data-o="'+esc(o.id)+'" value="'+esc(o.budget||'')+'"></label>')+'<div class="brow"><span>Uitgegeven</span><b>'+eur(spent)+'</b>'+bar(o.budget?spent/o.budget:0,'money'+(o.budget&&spent>o.budget?' over':''))+'</div><div class="brow"><span>Gepland</span><b>'+eur(plan)+'</b>'+bar(o.budget?plan/o.budget:0,'money'+(o.budget&&plan>o.budget?' over':''))+'</div>'+(o.budget?'<p class="small '+(Math.max(plan,spent)>o.budget?'late':'muted')+'">'+(Math.max(plan,spent)>o.budget?'Je zit '+eur(Math.max(plan,spent)-o.budget)+' boven je budget.':'Nog '+eur(o.budget-Math.max(plan,spent))+' over.')+'</p>':'')+'</article><article class="card"><h3 style="margin-bottom:10px">Per persoon</h3><div class="bud">';
  for(const pe of o.people||[]){const gs=pe.gifts||[],s=gs.reduce((a,x)=>a+(+x.spent||0),0),pl=gs.reduce((a,x)=>a+(+x.cost||0),0),m=Math.max(s,pl),b=+pe.budget||0;h+='<div class="brow"><span>'+esc(pe.name)+'</span><span class="small"><b>'+eur(m)+'</b>'+(b?' / '+eur(b):'')+'</span>'+bar(b?m/b:(m?1:0),'money'+(b&&m>b?' over':''))+(S.ro?'':'<label class="l" style="grid-column:1/-1">Budget (€)<input class="field" type="number" inputmode="decimal" min="0" data-act="pbudget" data-k="'+esc(o.id+'|'+pe.id)+'" value="'+esc(pe.budget||'')+'"></label>')+'</div>'}
  if(!(o.people||[]).length)h+='<p class="empty">Nog geen personen.</p>';
  return h+'</div></article></div>';
}
function ideaPanel(key,who,bud){
  const I=S.idea;let h='<div class="ideas"><form class="form" data-form="idea" data-k="'+esc(key)+'"><label class="l">Wat weet je over '+esc(first(who))+'?<input class="field" id="idea-about" placeholder="Hobby\'s, smaak, wat hij of zij al heeft…" value="'+esc(I.about||'')+'" autocomplete="off"></label><div class="inline"><input class="field" id="idea-budget" type="number" inputmode="decimal" min="0" placeholder="Budget €" value="'+esc(I.budget||bud||'')+'"><button class="btn"'+(I.busy?' disabled':'')+'>'+ic('spark')+(I.busy?'Even denken…':'Ideeën')+'</button></div></form>';
  if(I.err)h+='<p class="err">'+esc(I.err)+'</p>';
  (I.out||[]).forEach((x,i)=>{h+='<div class="idea"><div><strong>'+esc(x.t)+'</strong>'+(+x.cost?' <span class="muted small">± '+eur(x.cost)+'</span>':'')+'<small>'+esc(x.why)+'</small></div><button class="btn sec sm" data-act="ideaadd" data-i="'+i+'">'+ic('plus')+'Neem</button></div>'});
  if(I.out)h+='<p class="aiwho">'+(I.src==='ai'?'Bedacht door AI, op basis van wat je invulde'+(I.wl?' en de verlanglijst':'')+'.':'Slimme suggesties op basis van wat je invulde'+(I.wl?' en de verlanglijst':'')+'.')+'</p>';
  return h+'</div>';
}
function viewWishes(){
  const mine=(S.wishes[S.me]||{items:[]}).items||[];
  const res=Object.entries(S.reserv).flatMap(([by,r])=>((r&&r.items)||[]).map(x=>({...x,by})));
  let h='<div class="head"><div class="grow"><h2>Verlanglijsten</h2><p class="muted small" style="margin:4px 0 0">Iedereen die de app gebruikt, ziet deze lijsten. Wat anderen voor jou reserveren, zie jij niet.</p></div></div><div class="grid">';
  h+='<article class="card ribbon"><div class="ch"><h3>Mijn verlanglijst</h3><span class="pill">'+mine.length+'</span></div><ul class="wl">'+mine.map(x=>'<li><span class="t">'+esc(x.t)+(x.link&&/^https:\/\//.test(x.link)?' <a class="small" href="'+esc(x.link)+'" target="_blank" rel="noopener">link</a>':'')+'</span>'+(S.ro?'':'<button class="icon del" aria-label="Verwijderen" data-act="wdel" data-w="'+esc(x.id)+'">'+ic('x')+'</button>')+'</li>').join('')+'</ul>'+(mine.length?'':'<p class="empty">Nog niets. Zet hier wat je graag zou krijgen.</p>')+(S.ro?'':'<form class="form" data-form="wish" style="margin-top:10px"><input class="field" id="wish" placeholder="Wat wil je graag?" autocomplete="off"><div class="inline"><input class="field" id="wish-link" placeholder="Link (mag leeg)" autocomplete="off"><button class="btn">'+ic('plus')+'Toevoegen</button></div></form>')+'</article>';
  const others=Object.entries(S.wishes).filter(([id,w])=>id!==S.me&&(w.items||[]).length);
  for(const [id,w] of others){
    h+='<article class="card"><div class="ch"><h3>'+esc(name(id))+'</h3><span class="pill">'+w.items.length+'</span></div><ul class="wl">';
    for(const x of w.items){const r=res.find(z=>z.o===id&&z.w===x.id),me=r&&r.by===S.me;h+='<li><span class="t">'+esc(x.t)+(x.link&&/^https:\/\//.test(x.link)?' <a class="small" href="'+esc(x.link)+'" target="_blank" rel="noopener">link</a>':'')+'</span>'+(me?'<button class="btn sm sec" data-act="unres" data-o="'+esc(id)+'" data-w="'+esc(x.id)+'">'+ic('check')+'Ik koop dit</button>':r?'<span class="pill gold">Al gereserveerd</span>':S.ro?'':'<button class="btn sm" data-act="res" data-o="'+esc(id)+'" data-w="'+esc(x.id)+'">Reserveer</button>')+'</li>'}
    h+='</ul></article>';
  }
  if(!others.length)h+='<article class="card"><h3>Familie</h3><p class="empty">Zodra iemand anders een verlanglijst maakt, verschijnt die hier.</p></article>';
  return h+'</div>';
}
function agendaItems(){
  const it=[];
  for(const o of S.occs){if(o.date)it.push({d:o.date,t:'o',txt:o.name,sub:KINDS[o.kind]||''});for(const g of giftsOf(o))if(g.due&&!g.done)it.push({d:g.due,t:'d',txt:g.t,sub:g.pname+' · '+o.name})}
  if(advUnlocked())for(const c of Object.values(S.cals))for(const d of c.days){const k=dayDate(c,d.day),nm=calName(c);if(!d.given)it.push({d:k,t:'a',txt:'Geven: dag '+d.day+(d.title?' · '+d.title:''),sub:nm+' · '+(d.ready?'klaar':'nog niet klaar')});if(d.prep&&!d.ready&&!d.given)it.push({d:d.prep,t:'p',txt:'Voorbereiden: dag '+d.day+(d.title?' · '+d.title:''),sub:nm+' · '+(frac(d).n-frac(d).d)+' taken open'})}
  return it;
}
function viewAgenda(){
  const t=todayISO(),it=agendaItems(),late=it.filter(x=>x.d<t&&x.t!=='o'),up=it.filter(x=>x.d>=t).sort((a,b)=>a.d<b.d?-1:1);
  const tag={o:['o','Gelegenheid'],d:['d','Deadline'],a:['a','Aftelkalender'],p:['a','Voorbereiden']};
  const row=x=>'<div class="aitem"><span class="tag '+tag[x.t][0]+'">'+tag[x.t][1]+'</span><span><b>'+esc(x.txt)+'</b> <span class="muted small">'+esc(x.sub)+'</span></span></div>';
  const hasCal=Object.keys(S.cals).length;
  let h='<div class="head"><div class="grow"><h2>Agenda</h2><p class="muted small" style="margin:4px 0 0">Deadlines, gelegenheden'+(hasCal?(advUnlocked()?' en je aftelkalenders':'. Ontgrendel je aftelkalender om ook die dagen te zien'):'')+'.</p></div></div><div class="agenda">';
  if(late.length)h+='<div class="aday" style="border-color:var(--red)"><div class="adate"><b class="late">!</b><span>te laat</span></div><div>'+late.map(row).join('')+'</div></div>';
  const by={};for(const x of up)(by[x.d]=by[x.d]||[]).push(x);
  const keys=Object.keys(by).slice(0,40);
  for(const k of keys){const d=new Date(k+'T00:00:00'),n=daysTo(k);h+='<div class="aday"'+(n===0?' style="border-color:var(--red)"':'')+'><div class="adate"><b>'+d.getDate()+'</b><span>'+WD[d.getDay()]+' '+MO[d.getMonth()]+'</span></div><div>'+(n<=1?'<span class="small late">'+(n===0?'Vandaag':'Morgen')+'</span>':'')+by[k].map(row).join('')+'</div></div>'}
  if(!keys.length&&!late.length)h+='<div class="card"><p class="empty">Niets gepland. Geef je cadeaus een deadline of je gelegenheden een datum.</p></div>';
  return h+'</div>';
}

/* ---------- advent calendars (one per occasion) ---------- */
const advUnlocked=()=>S.prefs.nopin||S.unlocked;
function waLink(c,d){return 'https://wa.me/?text='+encodeURIComponent('🎁 Dag '+d.day+' van je aftelkalender'+(calName(c)?' ('+calName(c)+')':'')+' ligt klaar! Kom het maar halen.\n'+APP_URL)}
function viewAdvent(){
  const list=Object.values(S.cals).sort((a,b)=>(a.start||'')<(b.start||'')?-1:1);
  if(!advUnlocked()){const setup=!S.prefs.pinHash;return '<div class="card lock" id="lockbox"><div style="color:var(--soft)">'+ic('lock').replace('class="i"','class="i" style="width:36px;height:36px"')+'</div><h2 style="margin:8px 0 4px">'+(setup?'Kies een pincode':'Aftelkalender')+'</h2><p class="muted small">'+(setup?'4 tot 6 cijfers. Zo kan niemand meekijken op je gsm. Je geeft hem één keer in tot je de app sluit.':'Geef je pincode in. Daarna blijft hij open tot je de app sluit.')+'</p><form class="form" data-form="pin"><input class="field" id="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" aria-label="Pincode">'+(setup?'<input class="field" id="pin2" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" aria-label="Herhaal pincode" placeholder="herhaal">':'')+'<p class="err" id="pinerr"></p><button class="btn">'+(setup?'Pincode opslaan':'Openen')+'</button></form></div>'}
  const free=S.occs.filter(o=>!S.cals[o.id]);
  const startForm=free.length&&!S.ro?'<form class="card form" data-form="calstart" style="max-width:520px"><h3>Nieuwe aftelkalender</h3><p class="muted small" style="margin:0">Elke gelegenheid heeft zijn eigen aftelkalender. Een nieuwe begint leeg.</p><label class="l">Voor welke gelegenheid?<select class="field" id="cal-occ">'+free.map(o=>'<option value="'+esc(o.id)+'">'+esc(o.name)+(o.date?' · '+fmt(o.date):'')+'</option>').join('')+'</select></label><button class="btn">'+ic('plus')+'Start aftelkalender</button></form>':'';
  if(!list.length)return '<div class="head"><div class="grow"><h2>Aftelkalender</h2><p class="muted small" style="margin:4px 0 0">Plan elke dag een klein cadeautje voor iemand die je graag ziet. Jij ziet alles, de ander ziet alleen wat jij laat zien.</p></div></div>'+(startForm||'<div class="card"><p class="empty">Maak eerst een gelegenheid aan, dan kan je er een aftelkalender bij starten.</p></div>');
  if(!S.cal||!S.cals[S.cal])S.cal=(list.find(c=>calToday(c))||list[0]).id;
  const c=S.cals[S.cal],t=calToday(c),days=c.days;
  const given=days.filter(d=>d.given).length,ready=days.filter(d=>d.ready||d.given).length,cost=days.reduce((s,d)=>s+(+d.cost||0),0),pp=avg(days,dp);
  let h='<div class="calpick">'+list.map(x=>'<button data-act="calpick" data-v="'+esc(x.id)+'" aria-pressed="'+(x.id===c.id)+'">'+esc(calName(x))+'</button>').join('')+(free.length&&!S.ro?'<button data-act="adv" data-v="new">'+ic('plus')+'Nieuwe</button>':'')+'</div>';
  if(S.advSub==='new')return h+startForm;
  const td=days.find(d=>d.day===t),tm=days.find(d=>d.day===t+1);
  if(td||tm){h+='<section class="banner"><h3>'+ic('bell')+'Herinnering</h3><ul>';if(td)h+='<li><span class="when'+(td.ready||td.given?'':' late')+'">Vandaag</span><span>Dag '+td.day+(td.title?': '+esc(td.title):'')+' <span class="muted small">· '+(td.given?'gegeven':td.ready?'klaar om te geven':'nog '+(frac(td).n-frac(td).d)+' taken open')+'</span></span></li>';if(tm&&!tm.ready&&!tm.given)h+='<li><span class="when">Morgen</span><span>Dag '+tm.day+(tm.title?': '+esc(tm.title):'')+' <span class="muted small">· nog '+(frac(tm).n-frac(tm).d)+' te doen</span></span></li>';const sh=days.filter(d=>d.day>=t&&d.day<=t+3).flatMap(d=>(d.shop||[]).filter(x=>!x.done).map(x=>x.t));if(sh.length)h+='<li><span class="when">Kopen</span><span>'+sh.map(esc).join(' · ')+'</span></li>';h+='</ul></section>'}
  h+='<div class="card" style="margin-bottom:16px"><div class="lights'+(c.n>24?' many':'')+'" aria-label="'+given+' van '+c.n+' gegeven">';
  for(let n=1;n<=c.n;n++){const d=days.find(x=>x.day===n)||{};h+='<div class="bulb'+(d.given?' given':d.ready?' ready':'')+(n===t?' today':'')+'"><b></b><span>'+n+'</span></div>'}
  h+='</div></div><div class="kpis"><div class="kpi"><span>Voortgang</span><strong>'+Math.round(pp*100)+'%</strong>'+bar(pp,'thin')+'</div><div class="kpi"><span>Gegeven</span><strong>'+given+' / '+c.n+'</strong></div><div class="kpi"><span>Klaar</span><strong>'+ready+'</strong></div><div class="kpi"><span>Budget'+(c.budget?' van '+eur(c.budget):'')+'</span><strong>'+eur(cost)+'</strong>'+(c.budget?bar(cost/c.budget,'thin money'+(cost>c.budget?' over':'')):'')+'</div></div>';
  h+='<div class="head"><div class="seg">'+[['dagen','Dagen'],['plan','Planning'],['shop','Boodschappen'],['wens','Wensen'],['inst','Instellingen']].map(([k,l])=>'<button data-act="adv" data-v="'+k+'" aria-pressed="'+(S.advSub===k)+'">'+l+'</button>').join('')+'</div><span class="grow"></span>'+(S.prefs.nopin?'':'<button class="btn sec sm" data-act="lock">'+ic('lock')+'Vergrendel</button>')+'</div>';
  if(S.advSub==='plan')return h+advPlan(c);
  if(S.advSub==='shop')return h+advShop(c);
  if(S.advSub==='wens')return h+advWish(c);
  if(S.advSub==='inst')return h+advSettings(c);
  const rx=Object.values(S.react).reduce((m,r)=>{for(const [k,v] of Object.entries((r&&r.items)||{})){const pre=S.me+'_'+c.id+'_';if(k.startsWith(pre))m[+k.slice(pre.length)]=v}return m},{}),rv=((S.reveals[S.me]||{days:[]}).days||[]).filter(x=>(x.cal||'')===c.id);
  h+='<div class="days">';
  for(const d of days){
    const dd=dayDate(c,d.day),wd=fmt(dd),op=S.openD.has(c.id+d.day),f=frac(d),nt=rv.some(x=>x.day===d.day);
    h+='<div class="day'+(d.given?' given':d.ready?' ready':'')+(d.day===t?' today':'')+(op?' open':'')+'" id="day-'+d.day+'"><button class="dh" data-act="openday" data-d="'+d.day+'" aria-expanded="'+op+'"><span class="num">'+d.day+'</span><span><span class="gt">'+(d.title?esc(d.title):'<span class="muted">Nog in te vullen</span>')+'</span><br><span class="meta"><span>'+wd+'</span>'+(+d.cost?'<span>'+eur(d.cost)+'</span>':'')+(f.n?'<span>'+f.d+'/'+f.n+' taken</span>':'')+(d.day===t?'<span class="late">vandaag</span>':'')+'</span></span><span class="chev">'+ic('chev')+'</span></button><div class="dpad">'+bar(dp(d),'thin')+'</div>';
    h+='<div class="dact"><button class="tg r" data-act="flag" data-f="ready" data-d="'+d.day+'" aria-pressed="'+!!d.ready+'">'+ic('check')+'Klaar om te geven</button><button class="tg g" data-act="flag" data-f="given" data-d="'+d.day+'" aria-pressed="'+!!d.given+'">'+ic('gift')+'Gegeven</button>';
    if(d.ready&&!d.given)h+='<a class="btn wa sm" href="'+esc(waLink(c,d))+'" target="_blank" rel="noopener" data-act="notify" data-d="'+d.day+'">'+ic('bell')+(nt?'Nog eens laten weten':'Laat het weten')+'</a>';
    if(nt)h+='<span class="pill">Verstuurd</span>';
    h+='</div>';
    const rc=rx[d.day];if(rc&&(rc.heart||rc.msg))h+='<div class="react">'+(rc.heart?'<b>♥</b> ':'')+(rc.msg?'“'+esc(rc.msg)+'”':'Hartje gekregen')+'</div>';
    if(op)h+='<div class="det">'+sublist('d',String(d.day),'tasks','Te doen',d.tasks||[])+sublist('d',String(d.day),'shop','Boodschappen',d.shop||[])+(d.title?'<div>'+suppliesBtn('d',String(d.day))+'</div>':'')+'<label class="l">Cadeau<input class="field" data-act="df" data-f="title" data-d="'+d.day+'" value="'+esc(d.title)+'"></label><label class="l">Tekst op het label<input class="field" data-act="df" data-f="label" data-d="'+d.day+'" value="'+esc(d.label)+'"></label><label class="l">Notities<textarea class="field" data-act="df" data-f="how" data-d="'+d.day+'">'+esc(d.how)+'</textarea></label><div class="cols"><label class="l">Kost (€)<input class="field" type="number" inputmode="decimal" min="0" step="0.5" data-act="df" data-f="cost" data-d="'+d.day+'" value="'+esc(d.cost||'')+'"></label><label class="l">Voorbereiden op<input class="field" type="date" data-act="df" data-f="prep" data-d="'+d.day+'" value="'+esc(d.prep||'')+'"></label></div></div>';
    h+='</div>';
  }
  return h+'</div>';
}
function advPlan(c){
  const t=todayISO(),days=c.days,open=d=>!d.ready&&!d.given,end=dayDate(c,c.n);
  const li=(d,x)=>'<li><label class="chk"><input type="checkbox" data-act="sub" data-scope="d" data-id="'+d.day+'" data-list="'+x.l+'" data-e="'+esc(x.id)+'"'+(x.done?' checked':'')+'><span>'+esc(x.t)+(x.l==='shop'?' <span class="muted small">· kopen</span>':'')+'</span></label></li>';
  const block=d=>{const l=[...(d.tasks||[]).map(x=>({...x,l:'tasks'})),...(d.shop||[]).map(x=>({...x,l:'shop'}))].filter(x=>!x.done);return '<p class="small" style="margin:8px 0 0;font-weight:700">Dag '+d.day+(d.title?' · '+esc(d.title):'')+'</p>'+(l.length?'<ul class="sl">'+l.map(x=>li(d,x)).join('')+'</ul>':'<p class="empty small">Alles gedaan, nog op "klaar" zetten.</p>')};
  let h='<div class="agenda">';const late=days.filter(d=>open(d)&&d.prep&&d.prep<t);
  if(late.length)h+='<div class="card" style="border-color:var(--red)"><h3 class="late">Achterstand</h3>'+late.map(block).join('')+'</div>';
  for(let i=0;i<=90;i++){const k=addDays(t,i);if(k>end)break;const prep=days.filter(d=>open(d)&&d.prep===k),give=days.find(d=>dayDate(c,d.day)===k);if(!prep.length&&!(give&&!give.given))continue;h+='<div class="card"'+(i===0?' style="border-color:var(--red)"':'')+'><h3>'+(i===0?'Vandaag · ':i===1?'Morgen · ':'')+fmt(k)+'</h3>'+(give&&!give.given?'<p class="small muted" style="margin:4px 0 0">Geven: dag '+give.day+(give.title?' · '+esc(give.title):'')+(give.ready?' (klaar)':' (nog niet klaar)')+'</p>':'')+prep.map(block).join('')+'</div>'}
  return h+'</div><p class="empty small" style="margin-top:12px">De voorbereidingsdatum pas je aan bij de dag zelf.</p>';
}
function advShop(c){
  const rows=c.days.flatMap(d=>(d.shop||[]).map(x=>({d,x}))),todo=rows.filter(r=>!r.x.done),dn=rows.filter(r=>r.x.done);
  const li=r=>'<li><label class="chk"><input type="checkbox" data-act="sub" data-scope="d" data-id="'+r.d.day+'" data-list="shop" data-e="'+esc(r.x.id)+'"'+(r.x.done?' checked':'')+'><span>'+esc(r.x.t)+' <span class="muted small">· dag '+r.d.day+'</span></span></label></li>';
  return '<article class="card"><div class="ch"><h3>Boodschappen</h3><span class="pill">'+dn.length+'/'+rows.length+'</span></div>'+bar(rows.length?dn.length/rows.length:0,'thin')+'<div class="sl" style="margin-top:10px"><h4><span>Nog te kopen</span></h4><ul>'+todo.map(li).join('')+'</ul>'+(todo.length?'':'<p class="empty">Alles is gekocht.</p>')+'</div>'+(dn.length?'<div class="sl" style="margin-top:12px"><h4><span>Gekocht</span></h4><ul>'+dn.map(li).join('')+'</ul></div>':'')+'</article>';
}
function advWish(c){
  const p=c.partner,w=wishesOf(p),m=new Set(c.wishMarks||[]);
  if(!p)return '<article class="card"><p class="empty">Koppel eerst bij Instellingen voor wie deze aftelkalender is. Dan zie je hier zijn of haar verlanglijst.</p></article>';
  if(!w.length)return '<article class="card"><h3>Wensen van '+esc(name(p))+'</h3><p class="empty">Nog niets op de verlanglijst.</p></article>';
  return '<article class="card"><div class="ch"><h3>Wensen van '+esc(name(p))+'</h3><span class="pill">'+w.filter(x=>m.has(x.id)).length+'/'+w.length+'</span></div><p class="muted small" style="margin:0 0 6px">Wat je hier afvinkt, blijft privé.</p><ul class="sl">'+w.map(x=>'<li><label class="chk"><input type="checkbox" data-act="wmark" data-w="'+esc(x.id)+'"'+(m.has(x.id)?' checked':'')+'><span>'+esc(x.t)+'</span></label></li>').join('')+'</ul></article>';
}
function advSettings(c){
  const p=c.partner;
  let h='<div class="grid"><article class="card form"><h3>Voor wie is deze aftelkalender?</h3>';
  h+=p?'<p>Gekoppeld aan <b>'+esc(name(p))+'</b>. Die persoon ziet in de app welke dagen klaarliggen, het labeltekstje als je een dag op "gegeven" zet, en kan reageren.</p><button class="btn sec sm" data-act="unpartner">Ontkoppelen</button>':'<p class="muted small" style="margin:0">Zoek de persoon op naam. Die moet al een account hebben in de app.</p><input class="field" id="psearch" placeholder="Naam" autocomplete="off" data-act="psearch" data-mode="partner"><ul class="search"></ul>';
  h+='</article><form class="card form" data-form="calset"><h3>Dagen</h3><div class="cols"><label class="l">Eerste dag<input class="field" type="date" id="cs-start" value="'+esc(c.start)+'"></label><label class="l">Aantal dagen<input class="field" type="number" min="1" max="60" id="cs-n" value="'+c.n+'"></label></div><p class="muted small" style="margin:0">Laatste dag: '+fmt(dayDate(c,c.n))+'. Minder dagen kiezen wist de laatste dagen.</p><label class="l">Totaal budget (€)<input class="field" type="number" inputmode="decimal" min="0" id="cs-budget" value="'+esc(c.budget||'')+'"></label><button class="btn">Bewaar</button></form>';
  h+='<article class="card form"><h3>Pincode</h3><p class="muted small" style="margin:0">Eén pincode voor al je aftelkalenders. Aan- of uitzetten doe je bij Ik.</p><button class="btn sec sm" data-act="resetpin">Nieuwe pincode kiezen</button><h3 style="margin-top:8px">Wissen</h3>'+(S.ask==='delcal'?'<button class="btn danger sm" data-act="delcal">Echt wissen</button>':'<button class="btn sec sm" data-act="ask" data-k="delcal">'+ic('trash')+'Deze aftelkalender wissen</button>')+'</article></div>';
  return h;
}

/* ---------- secret santa ---------- */
function viewSanta(){
  const Z=S.santa;
  let h='<div class="head"><div class="grow"><h2>Secret Santa</h2><p class="muted small" style="margin:4px 0 0">Iedereen trekt in het geheim een naam. Je ziet alleen wie jij getrokken hebt, ook de maker van de groep ziet niet meer.</p></div></div>';
  if(!Z.ready)return h+'<div class="card"><p class="empty">Secret Santa is nog niet klaar op de server. Probeer het straks opnieuw.</p></div>';
  h+='<div class="grid">';
  for(const g of Z.groups){
    const mem=Z.members.filter(m=>m.group_id===g.id),own=g.owner===S.me,pair=Z.pairs.find(p=>p.group_id===g.id&&p.giver===S.me),key='santa|'+g.id;
    h+='<article class="card ribbon"><div class="ch"><h3>'+esc(g.name)+'</h3>'+(g.drawn?'<span class="pill gold">Getrokken</span>':'<span class="pill">'+mem.length+' deelnemers</span>')+'</div><p class="muted small" style="margin:0 0 8px">'+[g.event_date?fmt(g.event_date):'',+g.budget?'budget '+eur(g.budget):'',own?'jij bent de maker':'gemaakt door '+esc(first(name(g.owner)))].filter(Boolean).join(' · ')+'</p>';
    if(g.note)h+='<p class="small" style="margin:0 0 8px">'+esc(g.note)+'</p>';
    if(pair){h+='<div class="santa"><p class="small">Jij koopt een cadeau voor</p><span class="big">'+esc(name(pair.receiver))+'</span>'+(+g.budget?'<p class="small">Budget: '+eur(g.budget)+'</p>':'')+wishbox(pair.receiver,key)+'<div class="inline" style="flex-wrap:wrap;margin-top:8px"><button class="btn sec sm" data-act="ideas" data-k="'+esc(key)+'">'+ic('spark')+'Cadeau-ideeën</button><button class="btn sec sm" data-act="santaplan" data-g="'+esc(g.id)+'">'+ic('gift')+'Zet in mijn planner</button></div></div>';if(S.idea.k===key)h+=ideaPanel(key,name(pair.receiver),g.budget)}
    else if(g.drawn)h+='<p class="empty">De namen zijn getrokken, maar jij zat er niet bij.</p>';
    h+='<ul class="mem">'+mem.map(m=>{const others=mem.filter(x=>x.user_id!==m.user_id);return '<li><span class="t">'+esc(name(m.user_id))+(m.user_id===g.owner?' <span class="pill">maker</span>':'')+'</span>'+(own&&!g.drawn&&mem.length>2?'<label class="small muted">trekt niet<select class="field" data-act="avoid" data-g="'+esc(g.id)+'" data-u="'+esc(m.user_id)+'"><option value="">iedereen kan</option>'+others.map(o=>'<option value="'+esc(o.user_id)+'"'+(m.avoid===o.user_id?' selected':'')+'>'+esc(first(name(o.user_id)))+'</option>').join('')+'</select></label>':'')+(own&&!g.drawn&&m.user_id!==S.me?'<button class="icon del" aria-label="Verwijderen" data-act="santakick" data-g="'+esc(g.id)+'" data-u="'+esc(m.user_id)+'">'+ic('x')+'</button>':'')+'</li>'}).join('')+'</ul>';
    if(!g.drawn){h+='<div class="form" style="margin-top:10px"><p class="small muted" style="margin:0">Deelcode: anderen maken een account en vullen deze code in bij Secret Santa.</p><div class="inline" style="align-items:center;flex-wrap:wrap"><span class="code">'+esc(g.code)+'</span><a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('🎅 Doe je mee met Secret Santa "'+g.name+'"? Open '+APP_URL+' , maak een account en vul bij Santa deze code in: '+g.code)+'">'+ic('share')+'Deel via WhatsApp</a></div></div>'}
    if(own){h+='<div class="inline" style="flex-wrap:wrap;margin-top:12px">';if(!g.drawn)h+='<button class="btn" data-act="draw" data-g="'+esc(g.id)+'"'+(mem.length<3?' disabled':'')+'>'+ic('hat')+'Trek de namen</button>'+(mem.length<3?'<span class="muted small">Minstens 3 deelnemers nodig.</span>':'');else h+=S.ask==='undo:'+g.id?'<button class="btn danger sm" data-act="undodraw" data-g="'+esc(g.id)+'">Echt opnieuw trekken</button>':'<button class="btn sec sm" data-act="ask" data-k="undo:'+esc(g.id)+'">Trekking ongedaan maken</button>';h+=S.ask==='delg:'+g.id?'<button class="btn danger sm" data-act="delgroup" data-g="'+esc(g.id)+'">Echt wissen</button>':'<button class="btn ghost sm" data-act="ask" data-k="delg:'+esc(g.id)+'">'+ic('trash')+'Groep wissen</button>';h+='</div>'}
    else if(!g.drawn)h+='<button class="btn ghost sm" style="margin-top:10px" data-act="santaleave" data-g="'+esc(g.id)+'">Groep verlaten</button>';
    h+='</article>';
  }
  if(!S.ro){
    h+='<form class="card form" data-form="santanew"><h3>Nieuwe groep</h3><label class="l">Naam<input class="field" id="sn-name" placeholder="bv. Familie De Pooter" autocomplete="off"></label><div class="cols"><label class="l">Budget per cadeau (€)<input class="field" type="number" inputmode="decimal" min="0" id="sn-budget"></label><label class="l">Datum<input class="field" type="date" id="sn-date" value="'+nextKindDate('kerst')+'"></label></div><label class="l">Afspraken (mag leeg)<input class="field" id="sn-note" placeholder="bv. iets zelfgemaakts mag ook" autocomplete="off"></label><button class="btn">'+ic('plus')+'Groep maken</button></form>';
    h+='<form class="card form" data-form="santajoin"><h3>Meedoen met een code</h3><input class="field" id="sj-code" placeholder="bv. A1B2C3" autocomplete="off" style="text-transform:uppercase;letter-spacing:.15em"><button class="btn sec">Meedoen</button></form>';
  }
  return h+'</div>';
}

/* ---------- auth + account ---------- */
S.auth={mode:'login',msg:'',err:'',busy:false};
function viewAuth(){
  if(!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY)return '<div class="card lock"><h2>Bijna klaar</h2><p class="muted">Vul in <b>config.js</b> je Supabase-adres en sleutel in.</p></div>';
  const A=S.auth,m=A.mode;
  let h='<div class="card form auth"><h2>'+(m==='signup'?'Account maken':m==='forgot'?'Wachtwoord vergeten':m==='newpass'?'Nieuw wachtwoord':'Inloggen')+'</h2><p class="muted" style="margin:0">'+(m==='signup'?'Maak je eigen planner. Je naam zien anderen bij je verlanglijst.':m==='forgot'?'Je krijgt een mail om een nieuw wachtwoord te kiezen.':m==='newpass'?'Kies een nieuw wachtwoord.':'Log in om je eigen planner te openen.')+'</p><form class="form" data-form="auth">';
  if(m==='signup')h+='<label class="l">Je naam<input class="field" id="a-name" autocomplete="name" required></label>';
  if(m!=='newpass')h+='<label class="l">E-mail<input class="field" id="a-mail" type="email" autocomplete="email" value="'+esc(A.email||'')+'" required></label>';
  if(m!=='forgot')h+='<label class="l">Wachtwoord<input class="field" id="a-pass" type="password" minlength="6" autocomplete="'+(m==='login'?'current-password':'new-password')+'" required></label>';
  h+=(A.err?'<p class="err">'+esc(A.err)+'</p>':'')+(A.msg?'<p class="okmsg">'+esc(A.msg)+'</p>':'')+'<button class="btn"'+(A.busy?' disabled':'')+'>'+(A.busy?'Even geduld…':m==='signup'?'Account maken':m==='forgot'?'Stuur mail':m==='newpass'?'Bewaar':'Inloggen')+'</button></form><div class="inline" style="justify-content:space-between;flex-wrap:wrap">';
  if(m==='login')h+='<button class="btn ghost sm" data-act="amode" data-v="signup">Nieuw account</button><button class="btn ghost sm" data-act="amode" data-v="forgot">Wachtwoord vergeten?</button>';
  else if(m!=='newpass')h+='<button class="btn ghost sm" data-act="amode" data-v="login">'+ic('back')+'Terug naar inloggen</button>';
  return h+'</div></div>';
}
function viewAccount(){
  const p=S.prefs,seg=(k,opts)=>'<div class="seg">'+opts.map(([v,l])=>'<button type="button" data-act="pref" data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(p[k]===v)+'">'+l+'</button>').join('')+'</div>';
  const tgl=(k,l,sub)=>'<label class="tgl"><span>'+l+'</span><input type="checkbox" data-act="preftab" data-k="'+k+'"'+(p.tabs[k]?' checked':'')+'></label>';
  let h='<div class="head"><div class="grow"><h2>Ik</h2><p class="muted small" style="margin:4px 0 0">Je profiel en hoe de app eruitziet. Alles wat je hier kiest, onthoudt de app op al je toestellen.</p></div></div><div class="grid">';
  h+='<article class="card form"><h3>Layout</h3><div class="lays">'+[['warm','Kerst'],['minimal','Minimal'],['compact','Compact']].map(([v,l])=>'<button type="button" class="lay l-'+v+'" data-act="pref" data-k="layout" data-v="'+v+'" aria-pressed="'+(p.layout===v)+'"><i></i>'+l+'</button>').join('')+'</div><h3 style="margin-top:6px">Accentkleur</h3><div class="sw">'+[['rood','#b8203a'],['goud','#b7841c'],['groen','#2f7d52'],['blauw','#2f5fa8'],['paars','#7a3fa0'],['roze','#c2477a']].map(([v,c])=>'<button type="button" style="background:'+c+'" aria-label="'+v+'" data-act="pref" data-k="accent" data-v="'+v+'" aria-pressed="'+(p.accent===v)+'"></button>').join('')+'</div><h3 style="margin-top:6px">Tekstgrootte</h3>'+seg('size',[['s','Klein'],['m','Normaal'],['l','Groot']])+'<h3 style="margin-top:6px">Licht of donker</h3>'+seg('theme',[['auto','Automatisch'],['light','Licht'],['dark','Donker']])+'</article>';
  h+='<article class="card form"><h3>Tabbladen</h3><p class="muted small" style="margin:0">Zet uit wat je niet gebruikt.</p>'+tgl('wens','Verlanglijsten')+tgl('agenda','Agenda')+tgl('advent','Aftelkalender')+tgl('santa','Secret Santa')+'<h3 style="margin-top:8px">Aftelkalender</h3><label class="tgl"><span>Beveiligen met pincode</span><input type="checkbox" data-act="prefpin"'+(p.nopin?'':' checked')+'></label><h3 style="margin-top:8px">Herinneringen</h3><label class="l">Toon cadeaus met een deadline binnen<select class="field" data-act="prefsoon">'+[3,7,14,30].map(n=>'<option value="'+n+'"'+(+p.soon===n?' selected':'')+'>'+n+' dagen</option>').join('')+'</select></label><h3 style="margin-top:8px">Moederdag</h3>'+seg('moederdag',[['mei','2de zondag van mei'],['aug','15 augustus (Antwerpen)']])+'</article>';
  h+='<article class="card form"><h3>Eigen soorten gelegenheden</h3><p class="muted small" style="margin:0">bv. "Verjaardag mama" op 14 maart. De datum vult zich dan vanzelf in.</p><ul class="wl">'+(p.kinds||[]).map(c=>'<li><span class="t">'+esc(c.label)+(c.md?' <span class="muted small">· '+(+c.md.slice(3))+' '+MO[+c.md.slice(0,2)-1]+'</span>':'')+'</span><button class="icon del" aria-label="Verwijderen" data-act="kinddel" data-k="'+esc(c.k)+'">'+ic('x')+'</button></li>').join('')+'</ul><form class="form" data-form="kind"><input class="field" id="k-label" placeholder="Naam" autocomplete="off"><div class="inline"><input class="field" type="date" id="k-date" aria-label="Datum (jaar maakt niet uit)"><button class="btn sec">'+ic('plus')+'Toevoegen</button></div></form></article>';
  h+='<form class="card form" data-form="myname"><h3>Profiel</h3><label class="l">Naam<input class="field" id="my-name" value="'+esc(S.myName)+'" autocomplete="name"></label><p class="muted small" style="margin:0">'+esc(S.email||'')+'</p><button class="btn">Bewaar</button></form>';
  h+='<article class="card form"><h3>Op je gsm zetten</h3><p class="small muted" style="margin:0"><b>iPhone:</b> open de app in Safari, tik op Delen en kies "Zet op beginscherm".<br><b>Android:</b> open de app in Chrome, tik op ⋮ en kies "App installeren".</p></article>';
  h+='<article class="card form"><h3>Afmelden</h3><button class="btn sec" data-act="logout">Afmelden</button></article></div>';
  return h;
}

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
  else if(a==='ask'){S.ask=S.ask===k?null:k;if(k.startsWith('ren:'))S.refocus='#pname';if(k.startsWith('link:'))S.refocus='#lsearch';render(true);if(!/^(ren|link):/.test(k))setTimeout(()=>{if(S.ask===k){S.ask=null;render()}},4000)}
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
  else if(a==='linkto'){const {o,p}=key3(k);S.ask=null;S.search=[];editPerson(o,p,x=>{x.uid=b.dataset.id;return x});toast('Gekoppeld aan '+name(b.dataset.id)+'.')}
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
  const ids=[...new Set([...Object.keys(S.wishes),...Object.keys(S.reveals),...Object.values(S.reveals).map(x=>x.for),...Object.values(S.cals).map(c=>c.partner),...S.occs.flatMap(o=>(o.people||[]).map(p=>p.uid))].filter(x=>x&&x!==S.me&&!S.names[x]))];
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
(async()=>{
  if(!window.supabase||!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY){render(true);return}
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);
  sb.auth.onAuthStateChange((ev,session)=>{if(ev==='PASSWORD_RECOVERY'){S.me=null;S.auth={mode:'newpass',msg:'',err:'',busy:false};render(true);return}setTimeout(()=>start(session),0)});
  const {data}=await sb.auth.getSession();start(data.session);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
}
