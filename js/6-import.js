
/* ---------- paste import ---------- */
const KIND_WORDS=[['secret santa','andere'],['kerst','kerst'],['sinterklaas','sinterklaas'],['sint ','sinterklaas'],['nieuwjaar','nieuwjaar'],['valentijn','valentijn'],['pasen','pasen'],['moederdag','moederdag'],['vaderdag','vaderdag'],['verjaardag','verjaardag']];
function kindOf(s){s=s.toLowerCase()+' ';const c=(S.prefs.kinds||[]).find(x=>s.startsWith(x.label.toLowerCase()));if(c)return c.k;for(const [w,k] of KIND_WORDS)if(s.startsWith(w))return k;return null}
const WISH_RE=/^(mijn\s+)?(verlanglijst(je)?|wensen(lijst(je)?)?|wishlist)\b/i;
const SHOP_RE=/^(kopen|koop|boodschap(pen)?|shop|nodig|materiaal)\b\s*:?\s*/i;
function cleanItem(s){
  let t=String(s),cost=0,link='',done=false;
  const l=t.match(/https?:\/\/\S+/);if(l){link=l[0];t=t.replace(l[0],'')}
  const c=t.match(/€\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:€|euro|eur)\b/i);if(c){cost=parseFloat((c[1]||c[2]).replace(',','.'));t=t.replace(c[0],'')}
  if(/\[(x|v)\]|✓|✔|✅|\((gekocht|klaar)\)/i.test(t))done=true;
  t=t.replace(/\[( |x|v)?\]|✓|✔|✅|☐|\((gekocht|klaar)\)/gi,'').replace(/\(\s*\)/g,'').replace(/\s{2,}/g,' ').replace(/^[\s,;:–-]+|[\s,;:–-]+$/g,'').trim();
  return {t,cost,link,done};
}
const splitList=s=>String(s).split(/\s*[,;]\s*/).map(x=>x.trim()).filter(Boolean);
function parseImport(text){
  const out={wishes:[],occs:[]};let occ=null,person=null,gift=null,mode='',gInd=0;
  const getOcc=(nm,kind)=>{nm=nm.trim();let o=out.occs.find(x=>x.name.toLowerCase()===nm.toLowerCase());if(o)return o;const ex=S.occs.find(x=>x.name.toLowerCase()===nm.toLowerCase());o={name:ex?ex.name:nm,kind:ex?ex.kind:(kind||kindOf(nm)||'andere'),date:ex?ex.date:'',existing:!!ex,people:[]};if(!ex){const y=(nm.match(/20\d\d/)||[])[0],d=y&&kindDate(o.kind,+y);o.date=d?iso(d):nextKindDate(o.kind)}out.occs.push(o);return o};
  const defOcc=()=>occ||(occ=getOcc((nextOcc()||S.occs[0]||{name:'Kerst '+new Date().getFullYear()}).name));
  const getPerson=nm=>{const o=defOcc();nm=nm.replace(/:$/,'').trim();let p=o.people.find(x=>x.name.toLowerCase()===nm.toLowerCase());if(!p){p={name:nm,budget:0,gifts:[]};o.people.push(p)}return p};
  const addGift=s=>{const c=cleanItem(s);if(!c.t)return null;const g={t:c.t,cost:c.cost,done:c.done,tasks:[],shop:[]};person.gifts.push(g);return g};
  const addGifts=(rest,ind)=>{const items=splitList(rest);gift=null;for(const x of items){const g=addGift(x);if(items.length===1)gift=g}gInd=ind};
  for(const raw of String(text).replace(/\r/g,'').split('\n')){
    if(!raw.trim()){gift=null;continue}
    const ind=raw.match(/^[\t ]*/)[0].replace(/\t/g,'  ').length;
    const bullet=/^[\t ]*([-*•·▪◦–]|\d+[.)]|\[[ xv]?\]|☐)\s*/i.test(raw);
    let line=raw.replace(/^[\t ]*([-*•·▪◦–]|\d+[.)])\s+/,'').replace(/^#+\s*/,'').replace(/\*\*/g,'').trim();
    if(!line)continue;
    const cm=line.match(/^([^:]{1,60}):\s*(.*)$/),head=(cm?cm[1]:line.replace(/:$/,'')).trim(),rest=cm?cm[2].trim():'',words=head.split(/\s+/).length;
    if(WISH_RE.test(head)&&!(bullet&&person)){mode='wish';person=null;gift=null;for(const x of splitList(rest)){const c=cleanItem(x);if(c.t)out.wishes.push(c)}continue}
    if(!bullet&&!rest&&words<=4&&kindOf(head)){occ=getOcc(head);mode='occ';person=null;gift=null;continue}
    if(mode==='wish'&&(bullet||!cm)){const c=cleanItem(line);if(c.t)out.wishes.push(c);continue}
    if(person&&/^budget$/i.test(head)&&rest){const b=rest.match(/\d+/);if(b)person.budget=+b[0];continue}
    if(gift&&ind>gInd&&(bullet||ind>0)){const m=line.match(SHOP_RE);if(m)for(const x of splitList(line.replace(SHOP_RE,'')))gift.shop.push(cleanItem(x).t);else{const c=cleanItem(line);if(c.t)gift.tasks.push(c.t)}continue}
    if(cm&&words<=5&&!/^https?$/i.test(head)){mode='occ';const b=(head+' '+rest).match(/budget\s*:?\s*€?\s*(\d+)/i);person=getPerson(head.replace(/\(?\s*budget[^)]*\)?/i,''));if(b)person.budget=+b[1];addGifts(rest.replace(/\(?\s*budget\s*:?\s*€?\s*\d+\s*(euro)?\)?/i,''),ind);continue}
    const dm=!bullet&&line.match(/^(.{1,40}?)\s+[–-]\s+(.+)$/);
    if(dm&&dm[1].split(/\s+/).length<=4){mode='occ';person=getPerson(dm[1]);addGifts(dm[2],ind);continue}
    if(person){gift=addGift(line);gInd=ind;continue}
    if(words<=4){mode='occ';person=getPerson(line);gift=null;gInd=ind;continue}
  }
  out.occs=out.occs.filter(o=>o.people.length);
  return out;
}
function jsonToPreview(d){
  const out={wishes:[],occs:[]};
  for(const o of d.occs||[]){if(!o||!o.name)continue;const ex=S.occs.find(x=>x.name.toLowerCase()===String(o.name).toLowerCase());out.occs.push({name:ex?ex.name:o.name,kind:o.kind||'andere',date:o.date||'',existing:!!ex,people:(o.people||[]).map(p=>({name:p.name,budget:+p.budget||0,gifts:(p.gifts||[]).map(g=>({t:g.t,cost:+g.cost||0,done:!!g.done,tasks:(g.tasks||[]).map(x=>x.t||x),shop:(g.shop||[]).map(x=>x.t||x)}))}))})}
  for(const w of d.wishes||[])out.wishes.push({t:w.t||w,link:w.link||'',cost:0});
  return out;
}
function viewImport(){
  let h='<button class="btn ghost sm back" data-act="tab" data-v="home">'+ic('back')+'Terug</button><div class="head"><div class="grow"><h2>Plak je lijstjes</h2><p class="muted small" style="margin:4px 0 0">Kopieer je lijstjes uit Notities, WhatsApp, Word of een mail en plak ze hieronder. De app zoekt zelf uit wat een gelegenheid, een persoon, een cadeau of een wens is. Je ziet eerst wat er gebeurt.</p></div></div>';
  if(!S.imp){
    h+='<div class="grid"><form class="card form" data-form="impparse"><label class="l">Jouw tekst<textarea class="field" id="imp-text" rows="12" placeholder="Plak hier…">'+esc(S.impText||'')+'</textarea></label><button class="btn">'+ic('spark')+'Bekijk wat de app herkent</button></form>';
    h+='<article class="card"><h3>Zo herkent de app het</h3><pre class="ex">Sinterklaas 2026\nOma Rita: sjaal €25, puzzel\nBuurman Jef - vogelhuisje\n  - plankjes zagen\n  - kopen: schroeven, verf\nLotte (budget 30): bordspel\n\nMijn verlanglijst:\n- wollen sokken\n- kookboek https://...</pre><ul class="tips"><li><b>Gelegenheid</b>: een regel zoals "Sinterklaas 2026" of "Verjaardag Lotte".</li><li><b>Persoon</b>: "Naam: cadeau, cadeau" of "Naam - cadeau".</li><li><b>Taken</b>: inspringen onder een cadeau. Met "kopen:" ervoor wordt het een boodschap.</li><li><b>Verlanglijst</b>: alles onder "Mijn verlanglijst".</li><li>Prijzen (€25) en links worden vanzelf herkend. Bestaat iets al, dan wordt het aangevuld, niet dubbel gezet.</li></ul></article></div>';
    return h;
  }
  const P=S.imp,ng=P.occs.reduce((s,o)=>s+o.people.reduce((a,p)=>a+p.gifts.length,0),0),np=P.occs.reduce((s,o)=>s+o.people.length,0);
  if(!np&&!P.wishes.length)return h+'<div class="card form"><p class="empty">Ik vond niets dat ik kan invullen. Kijk naar het voorbeeld en probeer het opnieuw.</p><button class="btn sec" data-act="impback">Terug naar je tekst</button></div>';
  h+='<div class="card form"><h3>Dit wordt ingevuld</h3><p class="muted small" style="margin:0">'+[P.occs.length?P.occs.length+(P.occs.length>1?' gelegenheden':' gelegenheid'):'',np?np+' personen':'',ng?ng+' cadeaus':'',P.wishes.length?P.wishes.length+' wensen':''].filter(Boolean).join(' · ')+(P.src==='ai'?' · gelezen door AI':'')+'</p><div class="impview">';
  for(const o of P.occs){h+='<div class="impocc"><h4>'+esc(o.name)+' <span class="pill">'+(o.existing?'bestaat al, wordt aangevuld':'nieuw'+(o.date?' · '+fmt(o.date):''))+'</span></h4><ul>'+o.people.map(p=>'<li><b>'+esc(p.name)+'</b>'+(p.budget?' <span class="muted small">budget '+eur(p.budget)+'</span>':'')+(p.gifts.length?'<ul>'+p.gifts.map(g=>'<li>'+esc(g.t)+(g.cost?' <span class="muted small">'+eur(g.cost)+'</span>':'')+(g.done?' <span class="pill">klaar</span>':'')+(g.tasks.length||g.shop.length?' <span class="muted small">· '+(g.tasks.length?g.tasks.length+' taken':'')+(g.tasks.length&&g.shop.length?', ':'')+(g.shop.length?g.shop.length+' boodschappen':'')+'</span>':'')+'</li>').join('')+'</ul>':'')+'</li>').join('')+'</ul></div>'}
  if(P.wishes.length)h+='<div class="impocc"><h4>Mijn verlanglijst</h4><ul>'+P.wishes.map(w=>'<li>'+esc(w.t)+(w.link?' <span class="muted small">+ link</span>':'')+'</li>').join('')+'</ul></div>';
  h+='</div><div class="inline" style="flex-wrap:wrap"><button class="btn" data-act="impgo">'+ic('check')+'Zet alles in de app</button><button class="btn sec" data-act="impback">Tekst aanpassen</button></div></div>';
  return h;
}
function applyImport(P){
  if(P.wishes.length){const items=[...((S.wishes[S.me]||{}).items||[])];for(const w of P.wishes)if(!items.some(x=>x.t.toLowerCase()===w.t.toLowerCase()))items.push({id:uid(),t:w.t,link:/^https:\/\//.test(w.link||'')?w.link:'',at:new Date().toISOString()});saveMine('wishes',{items})}
  let first=null;
  for(const io of P.occs){
    let o=S.occs.find(x=>x.name.toLowerCase()===io.name.toLowerCase());
    if(!o){o={id:'o-'+uid(),type:'occ',name:io.name,kind:io.kind||'andere',date:io.date||'',budget:0,people:[],created:Date.now()};S.occs.push(o)}
    first=first||o.id;
    for(const ip of io.people){
      let pe=(o.people||[]).find(x=>x.name.toLowerCase()===ip.name.toLowerCase());
      if(!pe){pe={id:'p-'+uid(),name:ip.name,budget:ip.budget||0,gifts:[]};o.people=[...(o.people||[]),pe]}else if(ip.budget)pe.budget=ip.budget;
      for(const g of ip.gifts){const ex=(pe.gifts||[]).find(x=>x.t.toLowerCase()===g.t.toLowerCase());if(ex){ex.tasks=mergeList(ex.tasks||[],g.tasks);ex.shop=mergeList(ex.shop||[],g.shop);continue}pe.gifts=[...(pe.gifts||[]),{...newGift(g.t,g.cost),done:!!g.done,tasks:mergeList([],g.tasks),shop:mergeList([],g.shop)}]}
      if(pe.sid)putSharedPerson(pe,o);
    }
    saveOcc(o);
  }
  return first;
}
document.addEventListener('submit',async e=>{
  const f=e.target;if(f.dataset.form!=='impparse')return;e.preventDefault();
  const t=document.getElementById('imp-text').value;S.impText=t;if(!t.trim())return;
  let P=null;
  if(/^\s*\{/.test(t)){try{P=jsonToPreview(JSON.parse(t))}catch(err){}}
  if(!P){const r=await AI.call('parse',{text:t.slice(0,8000)});if(r&&(Array.isArray(r.occs)||Array.isArray(r.wishes))){try{P=jsonToPreview(r);P.src='ai'}catch(err){P=null}}}
  if(!P)P=parseImport(t);
  S.imp=P;render(true);window.scrollTo(0,0);
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='impback'){S.imp=null;render(true)}
  else if(a==='impgo'){const P=S.imp;if(!P)return;const id=applyImport(P);S.imp=null;S.impText='';S.tab='home';S.occ=id||null;S.sub='personen';render(true);window.scrollTo(0,0);toast('Ingevuld! Kijk gerust alles even na.')}
  else if(a==='tab'&&b.dataset.v==='import'&&S.imp){S.imp=null;render(true)}
});
