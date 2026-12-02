
/* ---------- friends + shared people ---------- */
const friendIds=()=>S.friends.filter(f=>f.status==='accepted').map(f=>f.requester===S.me?f.addressee:f.requester);
const incoming=()=>S.friends.filter(f=>f.status==='pending'&&f.addressee===S.me);
const outgoing=()=>S.friends.filter(f=>f.status==='pending'&&f.requester===S.me);
async function loadFriends(){
  const [f,sp]=await Promise.all([sb.from('friends').select('*'),sb.from('shared_people').select('*')]);
  S.sharedReady=!f.error&&!sp.error;
  S.friends=f.error?[]:(f.data||[]);
  const m={};if(!sp.error)for(const r of sp.data||[])m[r.id]=r;S.shared=m;
}
function hydrateShared(){
  for(const o of S.occs)o.people=(o.people||[]).map(p=>{const r=p.sid&&S.shared[p.sid];return r&&r.owner===S.me&&r.data&&r.data.name?{...r.data,id:p.id,sid:p.sid}:p});
  const groups={};
  for(const r of Object.values(S.shared)){
    if(r.owner===S.me||!r.data||!r.data.name)continue;
    const k='sh-'+r.owner+'-'+(r.occ_id||'x');
    (groups[k]=groups[k]||{id:k,virtual:true,owner:r.owner,type:'occ',name:r.occ_name||'Gedeeld',kind:r.occ_kind||'andere',date:r.occ_date||'',budget:0,people:[]}).people.push({...r.data,id:'sp-'+r.id,sid:r.id});
  }
  S.vocc=Object.values(groups);
}
function sharedWith(p){const r=p&&p.sid&&S.shared[p.sid];return r&&r.owner===S.me?(r.viewers||[]):[]}
function putSharedPerson(p,o,viewers){
  const {sid,id,...data}=p,cur=S.shared[sid],now=new Date().toISOString();
  if(cur&&cur.owner!==S.me){cur.data=data;return write('sp:'+sid,async()=>ok(await sb.from('shared_people').update({data,updated_at:now}).eq('id',sid)))}
  const row={id:sid,owner:S.me,occ_id:o.id,occ_name:o.name,occ_kind:o.kind||'andere',occ_date:o.date||null,data,viewers:viewers||(cur&&cur.viewers)||[],updated_at:now};
  S.shared[sid]=row;
  return write('sp:'+sid,async()=>ok(await sb.from('shared_people').upsert(row)));
}
function viewFriends(){
  let h='<div class="head"><div class="grow"><h2>Vrienden & familie</h2><p class="muted small" style="margin:4px 0 0">Koppel je account aan dat van iemand anders. Daarna kan je personen en hun cadeaus met elkaar delen, zie je hun verlanglijst bij een persoon, en kan je je aftelkalender voor hen maken.</p></div></div>';
  if(!S.sharedReady)return h+'<div class="card"><p class="empty">Vrienden is nog niet klaar op de server. Probeer het straks opnieuw.</p></div>';
  h+='<ol class="howto"><li><b>Stuur een verzoek</b> met het e-mailadres of de naam waarmee iemand in de app zit.</li><li><b>De ander accepteert</b> bij Vrienden, bovenaan in de app.</li><li><b>Kies wat je deelt</b>: per vriend vink je de personen aan.</li></ol><div class="grid">';
  h+='<article class="card form ribbon"><h3>Iemand toevoegen</h3><p class="muted small" style="margin:0">Die persoon moet al een account hebben. Zo niet: stuur de link van de app door.</p><input class="field" id="fr-q" placeholder="E-mailadres of naam" autocomplete="off" data-act="fsearch"><ul class="search fres"></ul><a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('🎁 Plan je cadeaus mee met mij in de Cadeauplanner: '+APP_URL+' (maak een account en stuur me een vriendverzoek)')+'">'+ic('share')+'Stuur de app via WhatsApp</a></article>';
  const inc=incoming(),out=outgoing();
  if(inc.length)h+='<article class="card form"><h3>Verzoeken voor jou</h3><ul class="mem">'+inc.map(f=>'<li><span class="t">'+esc(name(f.requester))+'</span><button class="btn sm" data-act="facc" data-id="'+esc(f.id)+'">'+ic('check')+'Accepteer</button><button class="btn ghost sm" data-act="fdel" data-id="'+esc(f.id)+'">Weiger</button></li>').join('')+'</ul></article>';
  if(out.length)h+='<article class="card form"><h3>Verstuurd</h3><ul class="mem">'+out.map(f=>'<li><span class="t">'+esc(name(f.addressee))+'</span><span class="muted small">wacht op antwoord</span><button class="btn ghost sm" data-act="fdel" data-id="'+esc(f.id)+'">Intrekken</button></li>').join('')+'</ul></article>';
  h+='</div>';
  const fr=friendIds();
  h+='<div class="head" style="margin-top:24px"><div class="grow"><h2>Mijn vrienden</h2></div></div>';
  if(!fr.length)return h+'<div class="card"><p class="empty">Nog niemand gekoppeld.</p></div>';
  h+='<div class="grid">';
  for(const u of fr){
    const rel=S.friends.find(f=>f.status==='accepted'&&(f.requester===u||f.addressee===u)),mine=S.occs.flatMap(o=>(o.people||[]).filter(p=>sharedWith(p).includes(u))),theirs=S.vocc.filter(o=>o.owner===u).flatMap(o=>o.people);
    h+='<article class="card"><div class="ch"><h3>'+esc(name(u))+'</h3>'+(S.ask==='fdel:'+u?'<button class="btn danger sm" data-act="fdel" data-id="'+esc(rel.id)+'">Echt ontkoppelen</button>':'<button class="icon del" aria-label="Ontkoppelen" data-act="ask" data-k="fdel:'+esc(u)+'">'+ic('x')+'</button>')+'</div>';
    h+='<p class="muted small" style="margin:0 0 10px">'+(mine.length?'Jij deelt: '+mine.map(p=>esc(p.name)).join(', ')+'.':'Je deelt nog niets.')+(theirs.length?' '+esc(first(name(u)))+' deelt: '+theirs.map(p=>esc(p.name)).join(', ')+'.':'')+'</p>';
    if(S.ask==='share:'+u){
      h+='<form class="form" data-form="share" data-u="'+esc(u)+'"><p class="small" style="margin:0"><b>Vink aan wie je met '+esc(first(name(u)))+' deelt.</b> '+esc(first(name(u)))+' ziet die personen met hun cadeaus en kan mee afvinken en aanvullen.</p>';
      if(!S.occs.some(o=>(o.people||[]).length))h+='<p class="empty small">Je hebt nog geen personen in je planner.</p>';
      for(const o of S.occs){if(!(o.people||[]).length)continue;h+='<fieldset class="pick"><legend><label class="chk"><input type="checkbox" data-act="selall" data-o="'+esc(o.id)+'"'+((o.people||[]).every(p=>sharedWith(p).includes(u))?' checked':'')+'><span>'+esc(o.name)+' <span class="muted small">· alles</span></span></label></legend>'+(o.people||[]).map(p=>'<label class="chk"><input type="checkbox" name="sp" data-o="'+esc(o.id)+'" value="'+esc(o.id+'|'+p.id)+'"'+(sharedWith(p).includes(u)?' checked':'')+'><span>'+esc(p.name)+' <span class="muted small">· '+(p.gifts||[]).length+' cadeaus</span></span></label>').join('')+'</fieldset>'}
      h+='<div class="inline"><button class="btn">Bewaar</button><button type="button" class="btn ghost" data-act="ask" data-k="share:'+esc(u)+'">Annuleer</button></div></form>';
    }else h+='<button class="btn sec" data-act="ask" data-k="share:'+esc(u)+'">'+ic('share')+'Kies wat je deelt</button>';
    h+='</article>';
  }
  return h+'</div>';
}
let fT;
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.act!=='fsearch')return;clearTimeout(fT);const q=t.value.trim();fT=setTimeout(async()=>{const el=t.parentElement.querySelector('.fres');if(!el)return;if(q.length<2){el.innerHTML='';return}try{const {data,error}=await sb.rpc('find_user',{q});if(error)throw error;const known=new Set(S.friends.flatMap(f=>[f.requester,f.addressee]));el.innerHTML=(data||[]).map(x=>{S.names[x.id]=x.display_name;return '<li class="frow"><span>'+esc(x.display_name||'Onbekend')+'</span>'+(known.has(x.id)?'<span class="muted small">al gekoppeld of verzocht</span>':'<button class="btn sm" data-act="freq" data-id="'+esc(x.id)+'">'+ic('plus')+'Stuur verzoek</button>')+'</li>'}).join('')||'<li class="empty small">Niemand gevonden. Tip: probeer het volledige e-mailadres.</li>'}catch(err){el.innerHTML='<li class="empty small">Zoeken lukte niet.</li>'}},350)});
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  try{
    if(a==='freq'){b.disabled=true;ok(await sb.from('friends').insert({requester:S.me,addressee:b.dataset.id}));await loadFriends();render(true);toast('Verzoek verstuurd naar '+name(b.dataset.id)+'.')}
    else if(a==='facc'){ok(await sb.from('friends').update({status:'accepted'}).eq('id',b.dataset.id));await loadFriends();render(true);toast('Gekoppeld! Jullie kunnen nu delen.')}
    else if(a==='fdel'){S.ask=null;ok(await sb.from('friends').delete().eq('id',b.dataset.id));await loadFriends();hydrateShared();render(true)}
  }catch(err){toast('Dat lukte niet. Probeer het opnieuw.');render(true)}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.act!=='selall')return;const f=t.closest('form');f.querySelectorAll('input[name=sp][data-o="'+CSS.escape(t.dataset.o)+'"]').forEach(x=>x.checked=t.checked)});
document.addEventListener('submit',e=>{
  const f=e.target;if(f.dataset.form!=='share')return;e.preventDefault();const u=f.dataset.u;
  const want=new Set([...f.querySelectorAll('input[name=sp]:checked')].map(x=>x.value));let n=0;
  for(const o of S.occs){let changed=false;o.people=(o.people||[]).map(p=>{
    const k=o.id+'|'+p.id,has=sharedWith(p).includes(u),w=want.has(k);if(w===has)return p;
    let pe=p;if(!pe.sid){pe={...p,sid:'sp-'+uid()};changed=true}
    const cur=S.shared[pe.sid],v=new Set((cur&&cur.viewers)||[]);w?v.add(u):v.delete(u);putSharedPerson(pe,o,[...v]);n++;return pe});
    if(changed){const {id,...body}=o;putMine(id,body)}}
  S.ask=null;render(true);toast(n?'Delen bijgewerkt.':'Niets veranderd.');
});
