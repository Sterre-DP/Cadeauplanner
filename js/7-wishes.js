
/* ---------- verlanglijsten (alleen zichtbaar voor vrienden) ---------- */
function viewWishes(){
  const mine=(S.wishes[S.me]||{items:[]}).items||[],fr=friendIds();
  const res=Object.entries(S.reserv).flatMap(([by,r])=>((r&&r.items)||[]).map(x=>({...x,by})));
  let h='<div class="head"><div class="grow"><h2>Verlanglijsten</h2><p class="muted small" style="margin:4px 0 0">Alleen je vrienden zien je verlanglijst. Wat zij voor jou reserveren, zie jij niet, zo blijft het een verrassing.</p></div>'+(S.ro?'':'<button class="btn sec sm" data-act="tab" data-v="friends">'+ic('users')+'Vrienden</button>')+'</div><div class="grid">';
  h+='<article class="card ribbon"><div class="ch"><h3>Mijn verlanglijst</h3><span class="pill">'+mine.length+'</span></div><p class="small sharedw" style="margin:0 0 6px">'+ic('users')+(fr.length?' zichtbaar voor '+fr.map(u=>esc(first(name(u)))).join(', '):' nog voor niemand zichtbaar')+'</p><ul class="wl">'+mine.map(x=>'<li><span class="t">'+esc(x.t)+(x.link&&/^https:\/\//.test(x.link)?' <a class="small" href="'+esc(x.link)+'" target="_blank" rel="noopener">link</a>':'')+'</span>'+(S.ro?'':'<button class="icon del" aria-label="Verwijderen" data-act="wdel" data-w="'+esc(x.id)+'">'+ic('x')+'</button>')+'</li>').join('')+'</ul>'+(mine.length?'':'<p class="empty">Nog niets. Zet hier wat je graag zou krijgen.</p>')+(S.ro?'':'<form class="form" data-form="wish" style="margin-top:10px"><input class="field" id="wish" placeholder="Wat wil je graag?" autocomplete="off"><div class="inline"><input class="field" id="wish-link" placeholder="Link (mag leeg)" autocomplete="off"><button class="btn">'+ic('plus')+'Toevoegen</button></div></form>')+'</article>';
  const others=Object.entries(S.wishes).filter(([id,w])=>id!==S.me&&fr.includes(id)&&(w.items||[]).length);
  for(const [id,w] of others){
    h+='<article class="card"><div class="ch"><h3>'+esc(name(id))+'</h3><span class="pill">'+w.items.length+'</span></div><ul class="wl">';
    for(const x of w.items){const r=res.find(z=>z.o===id&&z.w===x.id),me=r&&r.by===S.me;h+='<li><span class="t">'+esc(x.t)+(x.link&&/^https:\/\//.test(x.link)?' <a class="small" href="'+esc(x.link)+'" target="_blank" rel="noopener">link</a>':'')+'</span>'+(me?'<button class="btn sm sec" data-act="unres" data-o="'+esc(id)+'" data-w="'+esc(x.id)+'">'+ic('check')+'Ik koop dit</button>':r?'<span class="pill gold">Al gereserveerd</span>':S.ro?'':'<button class="btn sm" data-act="res" data-o="'+esc(id)+'" data-w="'+esc(x.id)+'">Reserveer</button>')+'</li>'}
    h+='</ul></article>';
  }
  const empty=fr.filter(u=>!others.some(([id])=>id===u));
  if(!fr.length)h+='<article class="card hint"><div><h3>Deel je verlanglijst</h3><p class="muted small" style="margin:4px 0 0">Voeg familie of vrienden toe. Dan zien jullie elkaars verlanglijst en kunnen jullie cadeaus reserveren.</p></div><button class="btn" data-act="tab" data-v="friends">'+ic('users')+'Vriend toevoegen</button></article>';
  else if(empty.length)h+='<article class="card"><h3>Nog leeg</h3><p class="empty">'+empty.map(u=>esc(first(name(u)))).join(', ')+' '+(empty.length>1?'hebben':'heeft')+' nog niets op de verlanglijst gezet.</p></article>';
  return h+'</div>';
}
