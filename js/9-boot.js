(async()=>{
  if(!window.supabase||!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY){render(true);return}
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);
  sb.auth.onAuthStateChange((ev,session)=>{if(ev==='PASSWORD_RECOVERY'){S.me=null;S.auth={mode:'newpass',msg:'',err:'',busy:false};render(true);return}setTimeout(()=>start(session),0)});
  const {data}=await sb.auth.getSession();start(data.session);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
