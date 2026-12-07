(function(){try{const u=new URL(location.href),c=u.searchParams.get('vriend');if(c){localStorage.setItem('cp-invite',c.toUpperCase());S.auth.mode='signup';u.searchParams.delete('vriend');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(e){}})();
let installEvt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;render()});window.addEventListener('appinstalled',()=>{installEvt=null;toast('Strikje staat nu op je beginscherm.');render()});
function isStandalone(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
(async()=>{
  if(!window.supabase||!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY){render(true);return}
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);
  if(sb.auth.signUp){const su=sb.auth.signUp.bind(sb.auth);sb.auth.signUp=a=>{const c=localStorage.getItem('cp-invite');if(c&&a&&a.options)a.options.emailRedirectTo=APP_URL+'?vriend='+c;return su(a)}}
  sb.auth.onAuthStateChange((ev,session)=>{if(ev==='PASSWORD_RECOVERY'){S.me=null;S.auth={mode:'newpass',msg:'',err:'',busy:false};render(true);return}setTimeout(()=>start(session),0)});
  const {data}=await sb.auth.getSession();start(data.session);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
