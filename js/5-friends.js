/* ---------- friends + shared people ---------- */
const friendIds=()=>S.friends.filter(f=>f.status==='accepted').map(f=>f.requester===S.me?f.addressee:f.requester);
const incoming=()=>S.friends.filter(f=>f.status==='pending'&&f.addressee===S.me);
const outgoing=()=>S.friends.filter(f=>f.status==='pending'&&f.requester===S.me);
async function loadFriends(){
  const [f,sp]=await Promise.all([sb.from('friends').select('*'),sb.from('shared_people').select('*')]);
  S.sharedReady=!f.error&&!sp.error;
  if(!S.code){try{const {data}=await sb.rpc('my_invite_code');if(data)S.code=data}catch(e){}}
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
  let h='<div class="head"><div class="grow"><h2>Vrienden & familie</h2><p class="muted small" style="margin:4px 0 0">Gekoppelde vrienden zien elkaars verlanglijstje en kunnen samen cadeaus plannen.</p></div></div>';
  if(!S.sharedReady)return h+'<div class="card"><p class="empty">Vrienden is nog niet klaar op de server. Probeer het straks opnieuw.</p></div>';
  const inc=incoming(),out=outgoing();h+='<div class="grid">';
  if(inc.length)h+='<article class="card form ribbon" style="grid-column:1/-1"><h3>Wil met jou koppelen</h3><ul class="mem">'+inc.map(f=>'<li><span class="t">'+esc(name(f.requester))+'</span><button class="btn sm" data-act="facc" data-id="'+esc(f.id)+'">'+ic('check')+'Accepteer</button><button class="btn ghost sm" data-act="fdel" data-id="'+esc(f.id)+'">Weiger</button></li>').join('')+'</ul></article>';
  const link=APP_URL+'?vriend='+(S.code||''),msg='🎁 Doe je mee in Strikje? Dan kunnen we cadeaus samen plannen en elkaars verlanglijstje zien. Tik op de link, maak een account en we zijn meteen gekoppeld: '+link;
  h+='<article class="card form ribbon invite"><h3>Nodig iemand uit</h3><p class="muted small" style="margin:0">Stuur je persoonlijke link. Wie erop tikt en inlogt, is meteen met jou gekoppeld. Geen zoeken, geen verzoek accepteren.</p>'+(S.code?'<p class="mycode">Jouw code: <b>'+esc(S.code)+'</b></p><div class="inline wrap"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(msg)+'">'+ic('share')+'Via WhatsApp</a><button class="btn sec" data-act="fshare" data-t="'+esc(msg)+'" data-l="'+esc(link)+'">'+ic('share')+'Andere app / kopieer</button></div>':'<p class="empty small">Je code wordt geladen…</p>')+'</article>';
  h+='<form class="card form" data-form="fcode"><h3>Kreeg je een code?</h3><p class="muted small" style="margin:0">Vul de code van 6 tekens in die iemand je stuurde.</p><div class="inline"><input class="field" id="fc" placeholder="bv. 7KQ2MX" maxlength="6" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase;letter-spacing:.15em;max-width:160px"><button class="btn">'+ic('check')+'Koppel</button></div></form>';
  h+='<article class="card form"><h3>Of zoek iemand</h3><p class="muted small" style="margin:0">Op naam of volledig e-mailadres. Die persoon moet al een account hebben en jouw verzoek nog accepteren.</p><input class="field" id="fr-q" placeholder="Naam of e-mailadres" autocomplete="off" data-act="fsearch"><ul class="search fres"></ul></article>';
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
    else if(a==='fshare'){const t=b.dataset.t,l=b.dataset.l;if(navigator.share){try{await navigator.share({title:'Strikje',text:t})}catch(e){}}else{try{await navigator.clipboard.writeText(t);toast('Link gekopieerd. Plak hem in een bericht.')}catch(e){prompt('Kopieer deze link:',l)}}}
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

async function acceptCode(code){
  code=String(code||'').trim().toUpperCase();if(code.length<4)throw new Error('kort');
  const {data,error}=await sb.rpc('accept_invite',{code});if(error)throw error;
  await loadFriends();hydrateShared();
  if(data&&!S.names[data]){const r=await sb.from('profiles').select('id,display_name').eq('id',data).maybeSingle();if(r.data)S.names[data]=r.data.display_name}
  return data;
}
async function pendingInvite(){
  const c=localStorage.getItem('cp-invite');if(!c||!S.me)return;localStorage.removeItem('cp-invite');
  try{const u=await acceptCode(c);S.tab='friends';render(true);toast('Je bent nu gekoppeld met '+name(u)+'! 🎁')}catch(e){const m=String(e&&e.message||'');if(!/\bown code/.test(m))toast('Die uitnodigingslink werkt niet (meer). Vraag een nieuwe.')}
}
document.addEventListener('submit',async e=>{
  const f=e.target;if(f.dataset.form!=='fcode')return;e.preventDefault();const v=f.querySelector('#fc').value;
  try{const u=await acceptCode(v);render(true);toast('Gekoppeld met '+name(u)+'! 🎁')}catch(err){const m=String(err&&err.message||'');toast(/\bown code/.test(m)?'Dat is je eigen code. Stuur hem naar iemand anders.':'Die code kennen we niet. Kijk hem nog eens na.')}
});
