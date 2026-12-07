// Strikje: makkelijker starten, uitnodigen met link of code, installeren op gsm.
DEF_PREFS.tabs.agenda=false;DEF_PREFS.tabs.santa=false;
if(!localStorage.getItem('cp-prefs')){S.prefs.tabs.agenda=false;S.prefs.tabs.santa=false}

function installCard(){
  if(isStandalone())return '';
  const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua),inapp=/FBAN|FBAV|Instagram|Line\/|GSA\/|; wv\)/i.test(ua);
  let h='<article class="card form install"><h3>'+ic('gift')+'Zet Strikje op je gsm</h3>';
  if(installEvt)h+='<p class="muted small" style="margin:0">Dan open je de app met één tik, zoals elke andere app.</p><button class="btn" data-act="install">'+ic('plus')+'Installeer de app</button>';
  else if(inapp)h+='<p class="small" style="margin:0">Je zit nu in de browser van een andere app (bv. Gmail, Messenger of Instagram). Daar kan je niet installeren. Tik op ⋮ of ··· en kies <b>Openen in Chrome</b> (of Safari op iPhone).</p>';
  else if(ios)h+='<p class="small" style="margin:0">Open deze pagina in <b>Safari</b>, tik onderaan op <b>Delen</b> (vierkant met pijltje) en kies <b>Zet op beginscherm</b>.</p>';
  else h+='<p class="small" style="margin:0">Open deze pagina in <b>Chrome</b>, tik rechtsboven op <b>⋮</b> en kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b>.</p>';
  return h+'</article>';
}

const _viewHome=viewHome;
viewHome=function(){
  let h='';
  if(!S.occs.length&&!S.ro)h+='<section class="card welcome"><h2>Welkom bij Strikje 🎁</h2><p class="muted" style="margin:4px 0 12px">Zo begin je, in drie stappen:</p><ol class="howto"><li><b>Maak een gelegenheid</b> hieronder, bv. Kerst of een verjaardag.</li><li><b>Zet er personen in</b> en schrijf bij elk wat je wil geven.</li><li><b>Vink af</b> wat gekocht en ingepakt is. Klaar!</li></ol><p class="muted small" style="margin:10px 0 0">Samen plannen met familie? <button class="linkbtn" data-act="tab" data-v="friends">Nodig iemand uit</button>.</p></section>'+installCard();
  else if(installEvt)h+=installCard();
  return h+_viewHome();
};

const _viewAuth=viewAuth;
viewAuth=function(){
  const note=localStorage.getItem('cp-invite')?'<p class="note">🎁 Je bent uitgenodigd! Maak een account (of log in als je er al een hebt). Daarna zijn jullie meteen gekoppeld.</p>':'';
  return note+_viewAuth();
};

const _viewAccount=viewAccount;
viewAccount=function(){
  return _viewAccount().replace(/<article class="card form"><h3>Op je gsm zetten<\/h3>[\s\S]*?<\/article>/,()=>installCard());
};

const _doAuth=doAuth;
doAuth=async function(){
  await _doAuth();
  if(S.auth&&/^Bijna klaar/.test(S.auth.msg||'')){S.auth.msg='Bijna klaar! Open de mail die we je stuurden en tik op de link. Opent de link in een andere app? Geen probleem: kom gewoon terug naar deze pagina en log hier in.';render(true)}
};

const _loadAll=loadAll;
loadAll=async function(){
  const first=!S.loaded;await _loadAll();
  if(first&&S.loaded)pendingInvite();
};

document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act="install"]');if(!b||!installEvt)return;
  installEvt.prompt();try{await installEvt.userChoice}catch(err){}installEvt=null;render(true);
});
