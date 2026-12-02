const APP_URL=location.origin+location.pathname;const CFG=window.CONFIG||{};let sb=null;
const app=document.getElementById('app'),navEl=document.getElementById('nav'),root=document.documentElement;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={gift:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8c-2-4-7-4-6-1 1 2 4 1 6 1zm0 0c2-4 7-4 6-1-1 2-4 1-6 1z"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',chev:'<path d="M6 9l6 6 6-6"/>',back:'<path d="M15 18l-6-6 6-6"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h11l2-8H6.5"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 0 1 0 6M21 20c0-2.6-1.6-4.8-4-5.6"/>',check:'<path d="M5 12l5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',hat:'<path d="M4 18h16"/><path d="M5 18c0-6 3-11 9-11 2 0 4 1 5 3l-3 1c-1-1-2-1-3-1"/><circle cx="19" cy="11" r="1.6"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>'};
const ic=(n,c)=>'<svg class="i'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>';
const BASEKINDS={kerst:'Kerst',sinterklaas:'Sinterklaas',nieuwjaar:'Nieuwjaar',valentijn:'Valentijn',pasen:'Pasen',moederdag:'Moederdag',vaderdag:'Vaderdag',verjaardag:'Verjaardag',andere:'Andere'};
let KINDS={...BASEKINDS};
const WD=['zo','ma','di','wo','do','vr','za'],MO=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const DEF_PREFS={layout:'warm',accent:'groen',snow:true,size:'m',theme:'auto',tabs:{wens:true,agenda:true,advent:true,santa:true},kinds:[],soon:7,nopin:false,moederdag:'mei',pinHash:''};
const S={user:null,me:null,myName:'',loaded:false,failed:'',ro:false,occs:[],cals:{},cal:null,prefs:JSON.parse(JSON.stringify(DEF_PREFS)),wishes:{},reserv:{},reveals:{},react:{},names:{},santa:{ready:false,groups:[],members:[],pairs:[]},tab:'home',occ:null,sub:'personen',advSub:'dagen',unlocked:false,openG:new Set(),openD:new Set(),ask:null,idea:{},pending:false,refocus:null,search:[],inflight:0,wseq:0,pressing:false,busy:{},friends:[],shared:{},vocc:[],imp:null,sharedReady:false};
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
const occById=id=>S.occs.find(o=>o.id===id)||S.vocc.find(o=>o.id===id);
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
function applyPrefs(){const p=S.prefs;root.dataset.layout=p.layout||'warm';root.dataset.accent=p.accent||'rood';root.dataset.size=p.size||'m';if(p.theme==='light'||p.theme==='dark')root.dataset.theme=p.theme;else delete root.dataset.theme;root.dataset.snow=p.snow===false?'off':'on';syncKinds();requestAnimationFrame(()=>{const m=document.querySelector('meta[name=theme-color]'),cs=getComputedStyle(root);if(m)m.content=(p.layout==='minimal'?cs.getPropertyValue('--bg'):cs.getPropertyValue('--pine')).trim()||'#1d4a33'})}
function mergePrefs(x){const d=JSON.parse(JSON.stringify(DEF_PREFS));return {...d,...(x||{}),tabs:{...d.tabs,...((x||{}).tabs||{})}}}
function savePrefs(){ls.set('cp-prefs',S.prefs);applyPrefs();render(true);if(S.me)putMine('prefs',S.prefs)}
S.prefs=mergePrefs(ls.get('cp-prefs'));applyPrefs();

/* ---------- writes ---------- */
const ok=r=>{if(r&&r.error)throw r.error;return r};
function putMine(key,data){return write('i:'+key,async()=>ok(await sb.from('items').upsert({user_id:S.me,key,data,updated_at:new Date().toISOString()})))}
function delMine(key){return write('i:'+key,async()=>ok(await sb.from('items').delete().eq('user_id',S.me).eq('key',key)))}
function putShared(table,row){return write(table,async()=>ok(await sb.from(table).upsert({user_id:S.me,...row,updated_at:new Date().toISOString()})))}
function saveOcc(o){render(true);if(o.virtual)return;const {id,...body}=o;for(const pe of o.people||[]){const r=pe.sid&&S.shared[pe.sid];if(r&&r.owner===S.me&&(r.occ_name!==o.name||(r.occ_date||'')!==(o.date||'')))putSharedPerson(pe,o)}return putMine(id,body)}
const curCal=()=>S.cal&&S.cals[S.cal]?S.cals[S.cal]:null;
function saveCal(c){c=c||curCal();if(!c)return;render(true);const {id,...body}=c;return putMine('advent:'+id,body)}
function editPerson(oid,pid,fn){const o=occById(oid);if(!o)return;let ch=null;o.people=(o.people||[]).map(p=>p.id===pid?(ch=fn({...p})):p);if(ch&&ch.sid)putSharedPerson(ch,o);saveOcc(o)}
function editGift(oid,pid,gid,fn){editPerson(oid,pid,p=>{p.gifts=(p.gifts||[]).map(g=>g.id===gid?fn({...g}):g);return p})}
function editDay(n,fn){const c=curCal();if(!c)return;c.days=c.days.map(d=>d.day===n?fn({...d}):d);saveCal(c)}
function editList(scope,id,list,fn){if(scope==='d')editDay(+id,d=>{d[list]=fn([...(d[list]||[])]);return d});else{const [o,p,g]=id.split('|');editGift(o,p,g,x=>{x[list]=fn([...(x[list]||[])]);return x})}}
function pubReveal(doc){S.reveals={...S.reveals,[S.me]:doc};return putShared('reveals',{for_user:doc.for||null,days:doc.days||[]})}
function setReveal(cal,day,fn){const c=S.cals[cal];const r={...(S.reveals[S.me]||{days:[]})};let l=(r.days||[]).slice();const i=l.findIndex(x=>x.day===day&&(x.cal||'')===cal);const nx=fn(i<0?null:{...l[i]});if(i>=0)l.splice(i,1);if(nx)l.push({...nx,cal,calName:c?c.name:''});l.sort((a,b)=>(a.cal||'')<(b.cal||'')?-1:(a.cal||'')>(b.cal||'')?1:a.day-b.day);pubReveal({for:c&&c.partner||r.for||'',days:l})}
function saveMine(col,doc){S[col]={...S[col],[S.me]:doc};render(true);putShared(col,{items:doc.items})}
