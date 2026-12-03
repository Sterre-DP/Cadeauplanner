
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
  if(!S.me){const fb=document.getElementById('friendsBtn');if(fb)fb.hidden=true;navEl.innerHTML='';document.getElementById('sub').textContent='Plan je cadeaus, rustig en op tijd.';return}
  const advDot=Object.values(S.cals).some(c=>{const t=calToday(c),d=t&&c.days.find(x=>x.day===t);return d&&!d.given&&d.title});
  const T=S.prefs.tabs,items=[['home','gift','Gelegenheden','Planner'],T.wens&&['wens','list','Verlanglijsten','Wensen'],T.agenda&&['agenda','cal','Agenda','Agenda'],T.advent&&['advent','star','Aftelkalender','Aftellen'],T.santa&&['santa','hat','Secret Santa','Santa'],['account','gear','Ik','Ik']].filter(Boolean);
  if(!items.some(x=>x[0]===S.tab)&&!['friends','import'].includes(S.tab))S.tab='home';
  const fb=document.getElementById('friendsBtn');if(fb){fb.hidden=false;const n=incoming().length;fb.innerHTML=ic('users')+'<span>Vrienden</span>'+(n?'<b class="badge">'+n+'</b>':'');fb.setAttribute('aria-current',S.tab==='friends'?'page':'false')}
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
  h+=!S.me?viewAuth():S.tab==='account'?viewAccount():S.tab==='home'?(S.occ&&occById(S.occ)?viewOcc(occById(S.occ)):viewHome()):S.tab==='wens'?viewWishes():S.tab==='agenda'?viewAgenda():S.tab==='santa'?viewSanta():S.tab==='friends'?viewFriends():S.tab==='import'?viewImport():viewAdvent();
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
      if(op.length){h+='<div class="opened">';for(const x of op){const k=owner+'_'+(x.cal?x.cal+'_':'')+x.day,rr=mine[k]||{};h+='<div class="oday"><span class="small" style="color:var(--onpine)">Dag '+x.day+'</span>'+(x.label?'<q>'+esc(x.label)+'</q>':'')+'<div class="inline" style="flex-wrap:wrap"><button class="heart" data-act="heart" data-k="'+esc(k)+'" aria-pressed="'+!!rr.heart+'">'+ic('heart')+(rr.heart?'Hartje gestuurd':'Stuur een hartje')+'</button><form class="inline" data-form="react" data-k="'+esc(k)+'" style="flex:1;min-width:200px"><input class="field" id="r-'+esc(k)+'" placeholder="Stuur een berichtje" value="'+esc(rr.msg||'')+'" autocomplete="off"><button class="btn danger sm">Stuur</button></form></div></div>'}h+='</div>'}
      h+='</section>';
    }
  }
  return h;
}

/* ---------- home + occasion ---------- */
function kindOptions(sel){return Object.entries(KINDS).map(([k,v])=>'<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(v)+'</option>').join('')}
function viewHome(){
  let h=forMe();
  const soon=[...S.occs,...S.vocc].flatMap(o=>giftsOf(o).filter(g=>!g.done&&g.due&&daysTo(g.due)<=(+S.prefs.soon||7)).map(g=>({...g,occ:o.name}))).sort((a,b)=>a.due<b.due?-1:1);
  if(soon.length)h+='<section class="banner"><h3>'+ic('bell')+'Binnenkort</h3><ul>'+soon.slice(0,6).map(g=>{const n=daysTo(g.due),f=frac(g);return '<li><span class="when'+(n<0?' late':'')+'">'+dueTxt(n)+'</span><span>'+esc(g.t)+' <span class="muted small">· '+esc(g.pname)+' · '+esc(g.occ)+(f.n?' · nog '+(f.n-f.d)+' te doen':'')+'</span></span></li>'}).join('')+'</ul></section>';
  h+='<div class="head"><div class="grow"><h2>Mijn gelegenheden</h2><p class="muted small" style="margin:4px 0 0">Alleen jij ziet je planner, behalve de personen die je deelt met vrienden.</p></div>'+(S.ro?'':'<button class="btn sec sm" data-act="tab" data-v="import">'+ic('list')+'Plak je lijstjes</button>')+'</div><div class="grid">';
  for(const o of [...S.occs].sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1)){
    const g=giftsOf(o),p=avg(g,gp),spent=g.reduce((s,x)=>s+(+x.spent||0),0),plan=g.reduce((s,x)=>s+(+x.cost||0),0),n=o.date?daysTo(o.date):null;
    h+='<button class="card ribbon occ" data-act="open" data-o="'+esc(o.id)+'"><div class="row"><h3>'+esc(o.name)+'</h3><span class="pill">'+esc(KINDS[o.kind]||'Andere')+'</span></div><div class="row muted small"><span>'+(o.date?fmt(o.date)+(n>=0?' · '+(n===0?'vandaag':'nog '+n+' d'):''):'Geen datum')+'</span><span>'+(o.people||[]).length+' personen · '+g.length+' cadeaus</span></div>'+bar(p)+'<div class="row small"><span><b>'+Math.round(p*100)+'%</b> klaar'+(S.cals[o.id]?' · '+ic('star')+' aftelkalender':'')+'</span><span class="muted">'+(o.budget?eur(Math.max(spent,plan))+' van '+eur(o.budget):plan?eur(plan)+' gepland':'')+'</span></div></button>';
  }
  if(!S.ro){const k0=Object.keys(KINDS)[0],d0=nextKindDate(k0);h+='<form class="card form" data-form="occ"><h3>Nieuwe gelegenheid</h3><div class="cols"><label class="l">Soort<select class="field" id="occ-kind" data-act="occkind">'+kindOptions(k0)+'</select></label><label class="l">Datum<input class="field" type="date" id="occ-date" value="'+d0+'"></label></div><label class="l">Naam<input class="field" id="occ-name" placeholder="'+esc(KINDS[k0]+(d0?' '+d0.slice(0,4):''))+'" autocomplete="off"></label><p class="muted small" style="margin:0">De datum vult zich in volgens de soort. Je kan ze nog aanpassen.</p><button class="btn">'+ic('plus')+'Aanmaken</button></form>'}
  h+='</div>';
  if(S.vocc.length){h+='<div class="head" style="margin-top:28px"><div class="grow"><h2>Gedeeld met jou</h2><p class="muted small" style="margin:4px 0 0">Personen die vrienden met je delen. Jullie kunnen er allebei in afvinken en aanvullen.</p></div></div><div class="grid">';for(const o of S.vocc){const g=giftsOf(o),p=avg(g,gp);h+='<button class="card ribbon occ" data-act="open" data-o="'+esc(o.id)+'"><div class="row"><h3>'+esc(o.name)+'</h3><span class="pill">van '+esc(first(name(o.owner)))+'</span></div><div class="row muted small"><span>'+(o.date?fmt(o.date):'')+'</span><span>'+o.people.map(x=>esc(x.name)).join(', ')+'</span></div>'+bar(p)+'<div class="row small"><span><b>'+Math.round(p*100)+'%</b> klaar</span><span class="muted">'+g.length+' cadeaus</span></div></button>'}h+='</div>'}
  else if(!friendIds().length&&!S.ro)h+='<div class="card hint" style="margin-top:20px"><div><h3>Samen plannen?</h3><p class="muted small" style="margin:4px 0 0">Koppel je account aan familie of vrienden. Dan kan je personen en cadeaus met elkaar delen.</p></div><button class="btn" data-act="tab" data-v="friends">'+ic('users')+'Vriend toevoegen</button></div>';
  return h;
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
  const V=!!o.virtual;
  let h='<button class="btn ghost sm back" data-act="close">'+ic('back')+'Alle gelegenheden</button><div class="head"><div class="grow"><h2>'+esc(o.name)+'</h2><p class="muted small" style="margin:4px 0 0">'+(V?'Gedeeld door '+esc(name(o.owner))+' · ':'')+esc(KINDS[o.kind]||'Andere')+(o.date?' · '+fmt(o.date)+(n>=0?' · nog '+n+' dagen':''):'')+'</p></div>';
  if(!V)h+='<button class="btn sec sm" data-act="gocal" data-o="'+esc(o.id)+'">'+ic('star')+(S.cals[o.id]?'Aftelkalender':'Aftelkalender starten')+'</button>';
  if(!S.ro&&!V)h+=S.ask==='occ:'+o.id?'<button class="btn danger sm" data-act="delocc" data-o="'+esc(o.id)+'">'+ic('trash')+'Echt wissen</button>':'<button class="btn sec sm" data-act="ask" data-k="occ:'+esc(o.id)+'">'+ic('trash')+'Wissen</button>';
  h+='</div><div class="kpis"><div class="kpi"><span>Klaar</span><strong>'+Math.round(p*100)+'%</strong>'+bar(p,'thin')+'</div><div class="kpi"><span>Cadeaus</span><strong>'+g.filter(x=>x.done).length+' / '+g.length+'</strong></div><div class="kpi"><span>Gepland</span><strong>'+eur(plan)+'</strong></div><div class="kpi"><span>Uitgegeven'+(o.budget?' van '+eur(o.budget):'')+'</span><strong>'+eur(spent)+'</strong>'+(o.budget?bar(spent/o.budget,'thin money'+(spent>o.budget?' over':'')):'')+'</div></div>';
  h+='<div class="seg" style="margin-bottom:16px">'+[['personen','Personen'],['shop','Boodschappen'],['budget','Budget'],...(V?[]:[['info','Gegevens']])].map(([k,l])=>'<button data-act="sub-tab" data-v="'+k+'" aria-pressed="'+(S.sub===k)+'">'+l+'</button>').join('')+'</div>';
  if(S.sub==='shop')return h+occShop(o);
  if(S.sub==='budget')return h+occBudget(o);
  if(S.sub==='info'&&!V)return h+occInfo(o);
  h+='<div class="grid">';
  for(const pe of o.people||[]){
    const gs=pe.gifts||[],pp=avg(gs,gp),ps=gs.reduce((s,x)=>s+(+x.spent||0),0),pl=gs.reduce((s,x)=>s+(+x.cost||0),0),key=o.id+'|'+pe.id;
    h+='<article class="card ribbon">';
    if(S.ask==='ren:'+key)h+='<form class="inline" data-form="pname" data-k="'+esc(key)+'" style="margin:4px 0 10px"><input class="field" id="pname" value="'+esc(pe.name)+'" aria-label="Naam"><button class="btn sm">Bewaar</button></form>';
    else if(S.ask==='bud:'+key)h+='<form class="inline" data-form="pbud" data-k="'+esc(key)+'" style="margin:4px 0 10px;align-items:center"><span class="small muted">Budget '+esc(first(pe.name))+' €</span><input class="field" id="pbud" type="number" inputmode="decimal" min="0" step="1" value="'+esc(pe.budget||'')+'" aria-label="Budget"><button class="btn sm">Bewaar</button></form>';
    else h+='<div class="ch"><h3>'+esc(pe.name)+'</h3>'+(S.ro?'<span class="muted small">'+eur(Math.max(ps,pl))+(pe.budget?' / '+eur(pe.budget):'')+'</span>':'<button class="budbtn'+(pe.budget&&Math.max(ps,pl)>pe.budget?' over':'')+'" title="Budget aanpassen" data-act="ask" data-k="bud:'+esc(key)+'">'+eur(Math.max(ps,pl))+' / '+(pe.budget?eur(pe.budget):'<span class="muted">budget?</span>')+'</button>')+(S.ro?'':'<button class="icon" title="Cadeau-ideeën" aria-label="Cadeau-ideeën" data-act="ideas" data-k="'+esc(key)+'">'+ic('spark')+'</button><button class="icon" title="Koppel aan account" aria-label="Koppel aan een account" data-act="ask" data-k="link:'+esc(key)+'">'+ic('link')+'</button><button class="icon" aria-label="Naam aanpassen" data-act="ask" data-k="ren:'+esc(key)+'">'+ic('pen')+'</button>'+(S.ask==='delp:'+key?'<button class="btn danger sm" data-act="delp" data-k="'+esc(key)+'">Wis</button>':'<button class="icon del" aria-label="Persoon verwijderen" data-act="ask" data-k="delp:'+esc(key)+'">'+ic('trash')+'</button>'))+'</div>';
    if(S.ask==='link:'+key)h+='<div class="form" style="margin-bottom:10px"><p class="muted small" style="margin:0">'+(pe.uid?'Gekoppeld aan <b>'+esc(name(pe.uid))+'</b>. ':'')+'Kies wie deze persoon is, dan zie je hier zijn of haar verlanglijst.</p>'+(friendIds().length?'<div class="chips">'+friendIds().map(u=>'<button class="chip'+(pe.uid===u?' on':'')+'" data-act="linkto" data-k="'+esc(key)+'" data-id="'+esc(u)+'">'+esc(name(u))+'</button>').join('')+'</div>':'<p class="small" style="margin:0">Je hebt nog geen vrienden gekoppeld. <button class="linkbtn" data-act="tab" data-v="friends">Voeg eerst iemand toe</button>.</p>')+(pe.uid?'<button class="btn ghost sm" data-act="unlink" data-k="'+esc(key)+'">Ontkoppelen</button>':'')+'</div>';
    else if(pe.uid)h+='<p class="muted small" style="margin:-6px 0 8px">'+ic('link')+' account van '+esc(name(pe.uid))+'</p>';
    {const sw=sharedWith(pe);if(sw.length)h+='<p class="small sharedw">'+ic('users')+' gedeeld met '+sw.map(u=>esc(first(name(u)))).join(', ')+'</p>'}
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
  if(!S.ro&&!V)h+='<form class="card form" data-form="person" data-o="'+esc(o.id)+'"><h3>Persoon toevoegen</h3><label class="l">Naam<input class="field" id="p-name" placeholder="bv. Oma Rita, Buren Janssens" autocomplete="off"></label><label class="l">Budget (€, mag leeg)<input class="field" id="p-budget" type="number" inputmode="decimal" min="0"></label><button class="btn">'+ic('plus')+'Toevoegen</button></form>';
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
  for(const o of [...S.occs,...S.vocc]){if(o.date)it.push({d:o.date,t:'o',txt:o.name,sub:KINDS[o.kind]||''});for(const g of giftsOf(o))if(g.due&&!g.done)it.push({d:g.due,t:'d',txt:g.t,sub:g.pname+' · '+o.name})}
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
