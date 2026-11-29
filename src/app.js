/* =====================================================================
   CONFIGURACIÓN (edítala tú)
   ===================================================================== */
const NTFY_TOPIC = "__NTFY_TOPIC__";
const AUDIO_NAVIDAD_URL = "media/navidad-soft.mp3";  // tu mp3 (instrumental/lofi/piano recomendado); si no existe suena la cajita de música
const HEADER_IMAGE_URL = "";                         // opcional: imagen tuya para el encabezado
const YEAR = 2026;
const GATE_HASH = __GATE_HASH__;

const CALENDAR_DAYS = (window.ADVENT_DATA||{}).days||[];
const WAIT_NOTES = (window.ADVENT_DATA||{}).notes||[];

/* =====================================================================
   A PARTIR DE AQUÍ NO HACE FALTA TOCAR NADA
   ===================================================================== */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const mem = {};
const wrap = (api, pre) => ({
  get(k,d){ try{ const v=api.getItem('adv2026_'+k); return v===null?d:JSON.parse(v);}catch(e){ return (pre+k in mem)?mem[pre+k]:d; } },
  set(k,v){ try{ api.setItem('adv2026_'+k, JSON.stringify(v)); }catch(e){ mem[pre+k]=v; } }
});
let _ls, _ss; try{_ls=localStorage}catch(e){_ls={getItem(){throw 0},setItem(){throw 0}}} try{_ss=sessionStorage}catch(e){_ss={getItem(){throw 0},setItem(){throw 0}}}
const store = wrap(_ls,'l_'), sess = wrap(_ss,'s_');
let preview = !!store.get('gate', false) && !!store.get('preview', false);
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = a => a[Math.floor(Math.random()*a.length)];

/* ---------- texto ---------- */
const fill = s => String(s);

/* ---------- ntfy ---------- */
function encHeader(s){ return /^[\x20-\x7E]*$/.test(s) ? s : '=?UTF-8?B?'+btoa(unescape(encodeURIComponent(s)))+'?='; }
function notifyPiojo(titulo, mensaje, prioridad){
  if(preview) return;
  try{ fetch('https://ntfy.sh/'+NTFY_TOPIC, { method:'POST', headers:{ 'Title': encHeader(titulo), 'Priority': prioridad||'default' }, body: mensaje }).catch(()=>{}); }catch(e){}
}

/* ---------- fechas / bloqueo ---------- */
function unlockedUpTo(){
  if(preview) return 24;
  const n=new Date(), y=n.getFullYear(), m=n.getMonth(), d=n.getDate();
  if(y>YEAR) return 24; if(y<YEAR) return 0; if(m<11) return 0;
  return Math.min(d,24);
}
const doorDate = day => new Date(YEAR,11,day,0,0,0);
function fmtRemaining(ms){
  const t=Math.max(1,Math.ceil(ms/60000)), d=Math.floor(t/1440), h=Math.floor((t%1440)/60), m=t%60;
  if(d>0) return d+(d===1?' día':' días')+' y '+h+(h===1?' hora':' horas');
  if(h>0) return h+(h===1?' hora':' horas')+' y '+m+' min';
  return m+' min';
}
const todayKey = () => { const n=new Date(); return n.getFullYear()+'-'+(n.getMonth()+1)+'-'+n.getDate(); };
function getAttempts(){
  const l=store.get('att',{k:'',n:0}), s=sess.get('att',{k:'',n:0}), k=todayKey();
  return Math.max(l.k===k?l.n:0, s.k===k?s.n:0);
}
function bumpAttempts(){ const o={k:todayKey(), n:getAttempts()+1}; store.set('att',o); sess.set('att',o); return o.n; }

/* ---------- UI helpers ---------- */
let toastT;
function toast(t){ const el=$('#toast'); el.textContent=t; el.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove('show'),3600); }
function burst(x,y,n){
  const fx=$('#fx'), em=['💗','✨','🌸','🎀','⭐','💖','🌼'];
  for(let i=0;i<(n||26);i++){
    const b=document.createElement('span'); b.className='bit'; b.textContent=rnd(em);
    b.style.left=x+'px'; b.style.top=y+'px';
    const a=Math.random()*Math.PI*2, r=90+Math.random()*190;
    b.style.setProperty('--dx',Math.cos(a)*r+'px'); b.style.setProperty('--dy',(Math.sin(a)*r-60)+'px'); b.style.setProperty('--r',(Math.random()*540-270)+'deg');
    fx.appendChild(b); setTimeout(()=>b.remove(),1700);
  }
}
function openOverlay(html){ const o=$('#overlay'); o.innerHTML=html; o.hidden=false; return o; }
function closeOverlay(){ const o=$('#overlay'); o.hidden=true; o.innerHTML=''; }
let modalCleanup=null;
function showModal(html,cleanup){
  if(modalCleanup){ try{modalCleanup();}catch(e){} }
  modalCleanup=cleanup||null; $('#mbody').onclick=null; $('#mbody').innerHTML=html;
  $('#modal').hidden=false; $('#modal .card').scrollTop=0;
}
function closeModal(){ if(modalCleanup){ try{modalCleanup();}catch(e){} modalCleanup=null; } $('#modal').hidden=true; $('#mbody').innerHTML=''; $('#mbody').onclick=null; duck(false); }
$('#mclose').onclick=closeModal;
$('#modal').addEventListener('pointerdown',e=>{ if(e.target.id==='modal') closeModal(); });
addEventListener('keydown',e=>{ if(e.key==='Escape' && !$('#modal').hidden) closeModal(); });

/* ---------- nieve suave ---------- */
(function(){
  const c=$('#snow'), x=c.getContext('2d'); let w,h,fl=[];
  function rs(){ w=c.width=innerWidth; h=c.height=innerHeight; fl=Array.from({length:Math.min(80,Math.floor(w/12))},()=>({x:Math.random()*w,y:Math.random()*h,r:1.2+Math.random()*2.8,s:.25+Math.random()*.6,d:Math.random()*6.28})); }
  function f(){ x.clearRect(0,0,w,h); x.fillStyle='rgba(255,255,255,.95)'; x.strokeStyle='rgba(244,169,190,.55)'; x.lineWidth=1;
    for(const p of fl){ p.y+=p.s; p.d+=.01; p.x+=Math.sin(p.d)*.35; if(p.y>h+5){p.y=-5;p.x=Math.random()*w}
      x.beginPath(); x.arc(p.x,p.y,p.r,0,6.3); x.fill(); x.stroke(); }
    requestAnimationFrame(f); }
  rs(); addEventListener('resize',rs); f();
})();

/* ---------- ilustraciones originales ---------- */
const STR='#c9708f';
function flower(cx,cy,r,col,center){
  let p=''; for(let i=0;i<8;i++) p+=`<ellipse cx="${cx}" cy="${cy-r}" rx="${r*.42}" ry="${r*.78}" fill="${col}" stroke="${STR}" stroke-width="1.5" transform="rotate(${i*45} ${cx} ${cy})"/>`;
  return p+`<circle cx="${cx}" cy="${cy}" r="${r*.55}" fill="${center}" stroke="${STR}" stroke-width="1.5"/>`;
}
const SPARK='<g fill="#fff" stroke="#f4a9be" stroke-width="1"><circle cx="22" cy="24" r="4"/><circle cx="214" cy="30" r="3"/><circle cx="196" cy="118" r="3.5"/><circle cx="30" cy="110" r="3"/><circle cx="120" cy="12" r="3"/></g>';
function art(type){
  if(type==='romantic') return `<svg viewBox="0 0 240 170" role="img" aria-label="Ramo de flores"><rect x="4" y="4" width="232" height="162" rx="26" fill="#fff0f4"/>${SPARK}
   <g stroke="#8fcaa6" stroke-width="5" fill="none" stroke-linecap="round"><path d="M120 150 L72 78"/><path d="M120 150 L120 66"/><path d="M120 150 L168 78"/></g>
   ${flower(72,66,17,'#ffd86b','#b9774a')}${flower(120,50,19,'#ffe38a','#b9774a')}${flower(168,66,17,'#f9b6cb','#b9774a')}
   <path d="M120 150 l-24 9 l24 -3 l24 3z" fill="#f08fb0" stroke="${STR}" stroke-width="1.5"/></svg>`;
  if(type==='funny') return `<svg viewBox="0 0 240 170" role="img" aria-label="Control de videojuegos"><rect x="4" y="4" width="232" height="162" rx="26" fill="#f1f8f3"/>${SPARK}
   <path d="M62 62 h116 c26 0 40 30 44 56 c3 20-16 26-28 12 l-14-18 h-120 l-14 18 c-12 14-31 8-28-12 c4-26 18-56 44-56z" fill="#f6a6bf" stroke="${STR}" stroke-width="2"/>
   <rect x="72" y="78" width="30" height="10" rx="4" fill="#fff"/><rect x="82" y="68" width="10" height="30" rx="4" fill="#fff"/>
   <circle cx="152" cy="74" r="8" fill="#ffe38a" stroke="${STR}" stroke-width="1.5"/><circle cx="172" cy="90" r="8" fill="#b9d8c4" stroke="${STR}" stroke-width="1.5"/>
   <path d="M196 26 l4 10 l10 1 l-8 7 l3 10 l-9-6 l-9 6 l3-10 l-8-7 l10-1z" fill="#ffe38a" stroke="${STR}" stroke-width="1.5"/></svg>`;
  return `<svg viewBox="0 0 240 170" role="img" aria-label="Vale"><rect x="4" y="4" width="232" height="162" rx="26" fill="#fff6e8"/>${SPARK}
   <path d="M30 42 h180 a8 8 0 0 1 8 8 v22 a14 14 0 0 0 0 26 v22 a8 8 0 0 1 -8 8 h-180 a8 8 0 0 1 -8-8 v-22 a14 14 0 0 0 0-26 v-22 a8 8 0 0 1 8-8z" fill="#f9c9d6" stroke="${STR}" stroke-width="2"/>
   <line x1="160" y1="48" x2="160" y2="124" stroke="${STR}" stroke-width="2" stroke-dasharray="6 6"/>
   <text x="88" y="92" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="40" fill="#b84a6e">VALE</text>
   <path d="M190 100 c-14-14-26-2-18 8 l18 16 l18-16 c8-10-4-22-18-8z" transform="translate(0 -18) scale(.9) translate(18 8)" fill="#e57fa0"/></svg>`;
}
function heroSVG(){
  return `<svg class="hero" viewBox="0 0 200 150" role="img" aria-label="Regalo navideño">
   <ellipse cx="100" cy="140" rx="80" ry="8" fill="#fff" stroke="#f4a9be" stroke-width="1.5"/>
   <rect x="52" y="64" width="96" height="72" rx="12" fill="#f9c9d6" stroke="#e57fa0" stroke-width="2"/>
   <rect x="94" y="64" width="12" height="72" fill="#fff6e8"/><rect x="52" y="92" width="96" height="12" fill="#fff6e8"/>
   <ellipse cx="82" cy="52" rx="20" ry="13" fill="#f4a9be" stroke="#e57fa0" stroke-width="2" transform="rotate(-20 82 52)"/>
   <ellipse cx="118" cy="52" rx="20" ry="13" fill="#f4a9be" stroke="#e57fa0" stroke-width="2" transform="rotate(20 118 52)"/>
   <circle cx="100" cy="58" r="8" fill="#fff6e8" stroke="#e57fa0" stroke-width="2"/>
   <g fill="#ffe38a" stroke="#e8c39e" stroke-width="1"><path d="M30 40 l3 7 l7 1 l-5 5 l2 7 l-7-4 l-7 4 l2-7 l-5-5 l7-1z"/><path d="M168 24 l3 7 l7 1 l-5 5 l2 7 l-7-4 l-7 4 l2-7 l-5-5 l7-1z"/></g></svg>`;
}
(function(){ const s=$('#heroSlot'); s.innerHTML = HEADER_IMAGE_URL ? `<img class="hero-img" src="${esc(HEADER_IMAGE_URL)}" alt="">` : heroSVG();
  const im=s.querySelector('img'); if(im) im.onerror=()=>{ s.innerHTML=heroSVG(); }; })();

/* ---------- grid ---------- */
const TYPE_ICON={romantic:'💌',funny:'😂',coupon:'🎟️'};
const TYPE_LABEL={romantic:'💌 Carta',funny:'😂 Risas',coupon:'🎟️ Vale'};
const grid=$('#grid');
for(let n=1;n<=24;n++){
  const b=document.createElement('button'); b.className='door c'+(n%6); b.dataset.day=n;
  b.innerHTML=`<span class="num">${n}</span><span class="ico"></span>`; grid.appendChild(b);
}
function waitVisible(){ return preview || new Date()<doorDate(1); }
function refreshDoors(){
  const up=unlockedUpTo(), opened=store.get('opened',[]), shield=shieldActive();
  grid.querySelectorAll('.door').forEach(b=>{
    const n=+b.dataset.day, d=CALENDAR_DAYS.find(x=>x.day===n), locked=n>up, isOp=!locked&&opened.includes(n)&&!preview;
    b.classList.toggle('locked',locked); b.classList.toggle('opened',isOp); b.classList.toggle('available',!locked&&!isOp);
    b.classList.toggle('shield',locked&&shield);
    b.querySelector('.ico').textContent = locked?'🔒':(isOp?((d&&TYPE_ICON[d.type])||'🎁'):'🎁');
    b.setAttribute('aria-label','Día '+n+(locked?' bloqueado':''));
  });
  const o=store.get('opened',[]).length, st=$('#status');
  if(preview) st.textContent='🛠️ Modo Vista Previa activo: todo desbloqueado y sin notificaciones.';
  else if(up===0){ const ms=doorDate(1)-new Date(); st.textContent=ms>0?'El día 1 abre en '+fmtRemaining(ms)+' 🎄':'Pronto…'; }
  else st.textContent='Has abierto '+o+' de '+up+' ventanitas disponibles'+(up<24?' · próxima en '+fmtRemaining(doorDate(up+1)-new Date()):' · ¡ya están todas!');
  $('#logroBadge').hidden = !store.get('logro',false);
  $('#previewBtn').textContent='🛠️ Modo Vista Previa (Piojo): '+(preview?'ON':'OFF');
  $('#resetBtn').hidden=!preview; $('#pfoot').hidden=!store.get('gate',false);
  $('#wait').hidden=!waitVisible();
  if(waitVisible()){ const u=WAIT_NOTES.filter(noteOpen).length; $('#notesCount').textContent=u+'/'+WAIT_NOTES.length; tickCountdown(); }
}
setInterval(refreshDoors,60000);

/* ---------- cuenta regresiva ---------- */
function tickCountdown(){
  const el=$('#cd'); if(!el||$('#wait').hidden) return;
  let ms=doorDate(1)-new Date();
  if(ms<=0){ el.innerHTML='<b style="font-size:1.4rem">¡Hoy empieza!</b>'; return; }
  const s=Math.floor(ms/1000), d=Math.floor(s/86400), h=Math.floor((s%86400)/3600), m=Math.floor((s%3600)/60), sc=s%60;
  el.innerHTML=[[d,'días'],[h,'horas'],[m,'min'],[sc,'seg']].map(([v,l])=>`<div><b>${String(v).padStart(2,'0')}</b><span>${l}</span></div>`).join('');
}
setInterval(tickCountdown,1000);

/* ---------- abrir día ---------- */
function msgHTML(t){ return fill(t).split(/\n\s*\n/).map(p=>'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join(''); }

/* ---------- interacciones por día ---------- */
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9ñ ]/g,'').trim();
function solvedList(){ return store.get('solved',[]); }
function markSolved(n,d,what){
  if(preview) return;
  const l=solvedList(); if(l.includes(n)) return; l.push(n); store.set('solved',l);
  notifyPiojo('🧩 '+what,'Día '+n+': "'+d.title+'"');
}

/* ---------- heladería v2: minijuego original a pantalla completa ---------- */
const HEL={
 cont:[['cono','🍦 Cono'],['vaso','🥤 Vaso'],['tazon','🥣 Tazón']],
 sab:[['fresa','Fresa','#f7a1bc'],['vainilla','Vainilla','#fff0c4'],['choco','Chocolate','#8b5a44'],['matcha','Matcha','#b7d99f'],['taro','Taro','#cdb4ef'],['mango','Mango','#ffc56f']],
 top:[['chispas','Chispas'],['cereza','Cereza'],['galleta','Galleta'],['malvavisco','Malvavisco']]
};
const helName=(arr,id)=>(arr.find(x=>x[0]===id)||[])[1]||id;
const helColor=id=>(HEL.sab.find(x=>x[0]===id)||[0,0,'#ddd'])[2];
const hexMix=(a,b,t)=>{ const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16)); return '#'+pa.map((v,i)=>Math.round(v+(pb[i]-v)*t).toString(16).padStart(2,'0')).join(''); };
const toastColor=p=>p<1.2?hexMix('#ffffff','#e8b66a',p/1.2):hexMix('#e8b66a','#3b2b24',Math.min(1,(p-1.2)/1.2));
function helGeom(o){ const rim=o.c==='tazon'?160:150, c1=rim-22, n=(o.s||[]).length; const cy=c1-Math.max(0,n-1)*38, r=n>1?33:38; return {rim,c1,n,cy,r,topY:n?cy-r:rim}; }
function helInner(o,anim){
  const G=helGeom(o); let g='<ellipse cx="100" cy="254" rx="74" ry="8" fill="#f1cdd8" opacity=".7"/>';
  if(o.c==='cono') g+='<polygon points="60,150 140,150 100,252" fill="#e8b77a" stroke="#c98f52" stroke-width="3"/><path d="M72,160 L108,226 M92,152 L124,210 M128,152 L88,214 M108,152 L76,196 M84,152 L66,170" stroke="#c98f52" stroke-width="2" fill="none"/>';
  else if(o.c==='vaso') g+='<path d="M55,150 L145,150 L130,250 L70,250 Z" fill="#fff" stroke="#f4a9be" stroke-width="4"/><path d="M62,175 H138 M66,205 H134" stroke="#f9c9d6" stroke-width="9"/>';
  else if(o.c==='tazon') g+='<path d="M28,160 H172 Q166,246 100,252 Q34,246 28,160 Z" fill="#ffe3ec" stroke="#e57fa0" stroke-width="4"/><path d="M42,190 H158" stroke="#fff" stroke-width="6" opacity=".7"/>';
  else g+='<ellipse cx="100" cy="236" rx="62" ry="12" fill="none" stroke="#f4a9be" stroke-width="3" stroke-dasharray="7 7"/>';
  (o.s||[]).forEach((f,i)=>{ const cy=G.c1-i*38,r=i?33:38,col=helColor(f),nw=anim&&o.fresh===i;
    g+=`<g class="${nw?'plop':''}">${i===0?`<ellipse cx="100" cy="${G.rim-4}" rx="${r+6}" ry="10" fill="${col}" stroke="rgba(0,0,0,.14)" stroke-width="3"/>`:''}<circle cx="100" cy="${cy}" r="${r}" fill="${col}" stroke="rgba(0,0,0,.14)" stroke-width="3"/><ellipse cx="${100-r*.35}" cy="${cy-r*.45}" rx="${r*.26}" ry="${r*.13}" fill="rgba(255,255,255,.6)" transform="rotate(-25 ${100-r*.35} ${cy-r*.45})"/></g>`; });
  const y=G.topY, nt=anim&&o.fresh==='t'?'plop':'';
  (o.sp||[]).forEach(s=>{ g+=`<rect x="${s.x-5}" y="${s.y-2}" width="10" height="4.5" rx="2.2" fill="${s.c}" transform="rotate(${s.a} ${s.x} ${s.y})"/>`; });
  if(o.t==='cereza') g+=`<g class="${nt}"><path d="M100,${y-5} Q108,${y-30} 124,${y-34}" stroke="#4f8a5b" stroke-width="3" fill="none"/><circle cx="100" cy="${y-6}" r="12" fill="#d93a5f" stroke="#a82446" stroke-width="2"/><circle cx="95" cy="${y-11}" r="3.5" fill="rgba(255,255,255,.65)"/></g>`;
  if(o.t==='galleta') g+=`<g class="${nt}"><g transform="translate(${100+(o.gx||0)} ${y+8}) rotate(${o.tilt||0})"><rect x="-10" y="-58" width="20" height="62" rx="5" fill="#d9a566" stroke="#b9823f" stroke-width="2.5"/><path d="M-10,-40 H10 M-10,-22 H10 M-10,-4 H10" stroke="#b9823f" stroke-width="2"/></g></g>`;
  if(o.t==='malvavisco'){ const tc=o.tc||'#e8b66a'; g+=`<g class="${nt}"><rect x="76" y="${y-14}" width="27" height="19" rx="9" fill="${tc}" stroke="rgba(0,0,0,.2)" stroke-width="2" transform="rotate(-8 89 ${y})"/><rect x="99" y="${y-16}" width="27" height="19" rx="9" fill="${tc}" stroke="rgba(0,0,0,.2)" stroke-width="2" transform="rotate(10 112 ${y})"/></g>`; }
  return g;
}
const helSVG=(o,w)=>`<svg viewBox="0 0 200 260" width="${w}" height="${Math.round(w*1.3)}">${helInner(o,false)}</svg>`;
function topIcon(v,w){
  const S={
   cereza:`<svg viewBox="0 0 44 54" width="${w}" height="${w*1.2}"><path d="M22,26 Q26,8 38,5" stroke="#4f8a5b" stroke-width="3" fill="none"/><circle cx="22" cy="35" r="13" fill="#d93a5f" stroke="#a82446" stroke-width="2"/><circle cx="17" cy="30" r="3.5" fill="rgba(255,255,255,.65)"/></svg>`,
   chispas:`<svg viewBox="0 0 50 62" width="${w}" height="${w*1.2}"><rect x="9" y="18" width="32" height="38" rx="9" fill="#fff" stroke="#e57fa0" stroke-width="3"/><rect x="11" y="6" width="28" height="15" rx="6" fill="#e57fa0"/><circle cx="19" cy="32" r="2.6" fill="#7fb593"/><circle cx="30" cy="28" r="2.6" fill="#e8a23e"/><circle cx="26" cy="42" r="2.6" fill="#8fa8e8"/><circle cx="17" cy="47" r="2.6" fill="#d93a5f"/></svg>`,
   galleta:`<svg viewBox="0 0 30 64" width="${w*.6}" height="${w*1.2}"><rect x="4" y="3" width="22" height="58" rx="6" fill="#d9a566" stroke="#b9823f" stroke-width="2.5"/><path d="M4,20 H26 M4,36 H26 M4,52 H26" stroke="#b9823f" stroke-width="2"/></svg>`,
   malvavisco:`<svg viewBox="0 0 50 36" width="${w}" height="${w*.72}"><rect x="3" y="5" width="44" height="26" rx="12" fill="#fff" stroke="#e8a9bd" stroke-width="2.5"/></svg>`
  }; return S[v]||''; }
const scoopBall=(col,w)=>`<svg viewBox="0 0 60 60" width="${w}" height="${w}"><circle cx="30" cy="30" r="24" fill="${col}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/><ellipse cx="22" cy="20" rx="7" ry="3.5" fill="rgba(255,255,255,.6)"/></svg>`;

function heladeria(d,n,holder,msg){
  const NPAT=45, TOTAL=6, SPR=16;
  const GUESTS=[['🐻','Osito'],['🐰','Conejita'],['🐱','Gatito'],['🐸','Ranita'],['🦊','Zorro'],['🐞','Piojo']];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const mkOrder=i=>({c:pick(HEL.cont)[0], s:HEL.sab.map(x=>x[0]).sort(()=>Math.random()-.5).slice(0,i<3?1:2), t:pick(HEL.top)[0]});
  msg.parentNode.insertBefore(holder,msg.nextSibling);
  holder.innerHTML=`<div class="hel"><div class="hres"><h3>🍦 La Heladería de la Jefa</h3><p style="margin:4px 0 10px">Un minijuego a pantalla completa: arrastra, sacude, tuesta y coloca con cuidado.<br>🏆 Mejor: <b>${store.get('hbest',0)}</b></p><button class="obtn" id="hopen">Abrir la heladería</button></div></div>`;
  let root=null,iv=null,tiv=null;
  const closeG=()=>{ clearInterval(iv); clearInterval(tiv); document.querySelectorAll('.hfall,.hfloat,.hghost').forEach(e=>e.remove()); if(root){ root.remove(); root=null; } };
  const prev=modalCleanup; modalCleanup=()=>{ closeG(); if(prev) prev(); };
  $('#hopen').onclick=()=>{ closeG(); root=document.createElement('div'); root.id='helg'; document.body.appendChild(root); intro(); };

  const wire=()=>{ const x=$('#hgx'); if(x) x.onclick=()=>{ closeG(); const b=holder.querySelector('b'); if(b) b.textContent=store.get('hbest',0); }; };
  function intro(){
    root.innerHTML=`<div class="hg-intro"><button class="hg-x" id="hgx" style="position:absolute;top:12px;right:12px">✕</button><h2>🍦 La Heladería de la Jefa</h2>
    <ul><li>🍨 <b>Base:</b> arrástrala al mostrador</li><li>🥄 <b>Bolas:</b> suéltalas justo sobre el helado (si fallas, se caen)</li><li>🍒 <b>Cereza:</b> va EXACTA en la punta, o rueda y se cae</li><li>🌈 <b>Chispas:</b> sacude el frasco de lado a lado</li><li>🍪 <b>Galleta:</b> clávala en el helado</li><li>🔥 <b>Malvavisco:</b> tuéstalo en el soplete: dorado, no quemado</li></ul>
    <button class="obtn" id="hgstart">¡Abrir!</button></div>`;
    wire(); $('#hgstart').onclick=start;
  }
  function start(){
    let i=0,tips=0,best=store.get('hbest',0);
    const run=()=>{
      const o=mkOrder(i), g=GUESTS[i], cur={c:null,s:[],t:null,sp:[],gx:0,tilt:0,tc:null,fresh:null};
      let pat=1,locked=false,tab='c';
      const say=i===5?'Lo de siempre, jefa 😌':pick(['Hola, ¿me preparas uno?','¡Qué antojo!','Con mucho amor, porfa.','Que sea bonito, ¿sí?']);
      const ticket=`${helName(HEL.cont,o.c).replace(/^\S+\s/,'')} · ${o.s.map(f=>helName(HEL.sab,f)).join(' + ')} · ${helName(HEL.top,o.t)}${o.t==='malvavisco'?' tostado':''}`;
      root.innerHTML=`<div class="hg-col">
        <div class="hg-top"><button class="hg-x" id="hgx">✕</button><span>👥 <b>${i+1}</b>/${TOTAL}</span><span>💰 <b>${tips}</b></span><span>🏆 ${best}</span></div>
        <div class="hg-cust"><div class="hg-face bob" id="hg-face">${g[0]}</div><div class="hg-bubble"><div class="tk"><b>${g[1]}</b>: ${say}<br>${ticket}<div class="hg-patwrap"><i id="hpf"></i></div></div><div class="mini">${helSVG(o,52)}</div></div></div>
        <div id="hg-stagewrap"><div id="hg-hint"></div><div id="hg-stage"><svg viewBox="0 0 200 260"><g id="hg-s"></g><g id="hg-t"></g></svg></div>
          <div id="hg-flame" style="opacity:0"><div class="flm">🔥</div><div id="hg-bar"><b></b><i></i></div><small>soplete</small></div></div>
        <div class="hg-tray"><div class="hg-tabs"><button class="hg-tab" data-tab="c">🍨 Base</button><button class="hg-tab" data-tab="s">🥄 Bolas</button><button class="hg-tab" data-tab="t">🍒 Topping</button></div>
          <div class="hg-shelf" id="hg-shelf"></div>
          <div class="hg-actions"><button class="pill" id="hclr">↺ Tirar</button><button class="obtn" id="hserve">🍽️ Servir</button></div></div></div>`;
      wire();
      const stage=$('#hg-stage'), svgS=$('#hg-s'), svgT=$('#hg-t'), hint=$('#hg-hint');
      const HINTS={c:'Arrastra una base al mostrador 🍨',s:'Suelta cada bola justo encima del helado 🥄 (máx. 2)',t:'Cereza: punta exacta · Chispas: sacude · Galleta: clávala · Malvavisco: tuéstalo 🔥'};
      const say2=t=>{ hint.textContent=t; hint.classList.remove('flash'); void hint.offsetWidth; hint.classList.add('flash'); };
      const render=()=>{ svgS.innerHTML=helInner(cur,true); cur.fresh=null; };
      const floatText=(x,y,t)=>{ const e=document.createElement('div'); e.className='hfloat'; e.style.left=x+'px'; e.style.top=y+'px'; e.textContent=t; root.appendChild(e); setTimeout(()=>e.remove(),1200); };
      const fall=(x,y,html,dx,dy,rot,dur)=>{ const e=document.createElement('div'); e.className='hfall'; e.style.cssText=`left:${x}px;top:${y}px;--dx:${dx}px;--dy:${dy}px;--rot:${rot}deg;${dur?'animation-duration:'+dur+'s':''}`; e.innerHTML=html; root.appendChild(e); setTimeout(()=>e.remove(),(dur||.9)*1000+80); };
      const shelf=()=>{
        const el=$('#hg-shelf'); let h='';
        if(tab==='c') h=HEL.cont.map(c=>`<div class="hitem" data-k="c" data-v="${c[0]}">${helSVG({c:c[0]},46)}<span>${c[1].replace(/^\S+\s/,'')}</span></div>`).join('');
        if(tab==='s') h=HEL.sab.map(c=>`<div class="hitem" data-k="s" data-v="${c[0]}">${scoopBall(c[2],42)}<span>${c[1]}</span></div>`).join('');
        if(tab==='t') h=HEL.top.map(c=>`<div class="hitem" data-k="t" data-v="${c[0]}">${topIcon(c[0],40)}<span>${c[1]}</span></div>`).join('');
        el.innerHTML=h; el.querySelectorAll('.hitem').forEach(bind);
        root.querySelectorAll('.hg-tab').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
        $('#hg-flame').style.opacity=tab==='t'?1:0; say2(HINTS[tab]);
      };
      root.querySelectorAll('.hg-tab').forEach(b=>b.onclick=()=>{ if(locked) return; tab=b.dataset.tab; shelf(); });

      const resetTop=()=>{ cur.t=null; cur.sp=[]; cur.gx=0; cur.tilt=0; cur.tc=null; };
      const addScoop=v=>{ cur.s.push(v); if(cur.s.length>2) cur.s.shift(); resetTop(); cur.fresh=cur.s.length-1; render(); };

      function bind(el){
        el.addEventListener('pointerdown',e=>{
          if(locked||(e.button&&e.button>0)) return;
          const k=el.dataset.k,v=el.dataset.v; const sx=e.clientX,sy=e.clientY;
          let ghost=null,moved=false,prog=0,pos={x:sx,y:sy},lastX=sx,sprAcc=0,pending=0,inFlame=false,tv=null;
          try{ el.setPointerCapture(e.pointerId); }catch(_){}
          const rect=()=>stage.getBoundingClientRect();
          const ctr=()=>({x:pos.x,y:pos.y-38});
          const toS=c=>{ const r=rect(); return {x:(c.x-r.left)*200/r.width,y:(c.y-r.top)*260/r.height}; };
          const toScr=(x,y)=>{ const r=rect(); return {x:r.left+x*r.width/200,y:r.top+y*r.height/260}; };
          const overStage=c=>{ const r=rect(),m=36; return c.x>r.left-m&&c.x<r.right+m&&c.y>r.top-m&&c.y<r.bottom+m; };
          const showTarget=()=>{ const G=helGeom(cur);
            if(k==='s'&&cur.c) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.rim-34}" rx="56" ry="26" fill="rgba(255,255,255,.35)" stroke="#e57fa0" stroke-width="3" stroke-dasharray="6 5"/>`;
            if(k==='t'&&v==='cereza'&&cur.s.length) svgT.innerHTML=`<circle class="pulse" cx="100" cy="${G.topY-6}" r="15" fill="none" stroke="#e57fa0" stroke-width="3" stroke-dasharray="5 4"/>`;
            if(k==='t'&&v==='galleta'&&cur.s.length) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.topY+6}" rx="44" ry="14" fill="rgba(255,255,255,.3)" stroke="#e57fa0" stroke-width="3" stroke-dasharray="6 5"/>`;
            if(k==='t'&&v==='chispas'&&cur.s.length) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.topY-40}" rx="70" ry="38" fill="none" stroke="#e57fa0" stroke-width="3" stroke-dasharray="6 5"/>`; };
          const spawnSprinkle=()=>{
            const G=helGeom(cur); const a=Math.PI*(1.12+Math.random()*.76); const lx=100+Math.cos(a)*G.r*.9, ly=G.cy+Math.sin(a)*G.r*.9;
            const sc=['#e57fa0','#7fb593','#e8a23e','#8fa8e8','#d93a5f','#b69be8'][Math.floor(Math.random()*6)];
            const from=ctr(), to=toScr(lx,ly); pending++;
            fall(from.x+(Math.random()*20-10),from.y+14,`<div style="width:9px;height:4px;border-radius:3px;background:${sc}"></div>`,to.x-from.x,to.y-from.y-14,Math.random()*360|0,.5);
            setTimeout(()=>{ if(!root) return; pending--; cur.sp.push({x:lx,y:ly,a:Math.random()*180|0,c:sc}); if(cur.sp.length>=SPR&&!cur.t){ cur.t='chispas'; cur.fresh=null; floatText(to.x,to.y-30,'¡Listo! 🌈'); } render(); },480);
          };
          const mk=()=>{ ghost=document.createElement('div'); ghost.className='hghost';
            ghost.innerHTML=k==='c'?helSVG({c:v},78):k==='s'?scoopBall(helColor(v),58):topIcon(v,54);
            if(v==='chispas') ghost.style.setProperty('--rot','-40deg');
            root.appendChild(ghost); showTarget();
            if(v==='malvavisco'){ tv=setInterval(()=>{ if(!ghost) return; const f=$('#hg-flame').getBoundingClientRect(),c=ctr(); inFlame=c.x>f.left-14&&c.x<f.right+14&&c.y>f.top-24&&c.y<f.bottom+14; if(inFlame) prog+=.05;
              const r=ghost.querySelector('rect'); if(r) r.setAttribute('fill',toastColor(prog)); ghost.classList.toggle('hot',inFlame); $('#hg-flame').classList.toggle('hot',inFlame); $('#hg-bar i').style.width=Math.min(100,prog/2.4*100)+'%'; },50); } };
          const move=ev=>{
            pos={x:ev.clientX,y:ev.clientY};
            if(!moved&&Math.hypot(pos.x-sx,pos.y-sy)>6){ moved=true; mk(); }
            if(!moved) return; ev.preventDefault();
            const c=ctr(); ghost.style.left=c.x+'px'; ghost.style.top=c.y+'px';
            stage.classList.toggle('over',overStage(c)&&(k!=='t'||cur.s.length>0));
            if(v==='chispas'&&k==='t'&&cur.s.length&&!cur.t){ const s=toS(c),G=helGeom(cur);
              if(Math.abs(s.x-100)<78&&s.y<G.topY+12&&s.y>G.topY-140){ sprAcc+=Math.abs(pos.x-lastX); while(sprAcc>=12&&cur.sp.length+pending<SPR){ sprAcc-=12; spawnSprinkle(); } } }
            lastX=pos.x;
          };
          const finish=(ev,drop)=>{
            el.removeEventListener('pointermove',move); el.removeEventListener('pointerup',onUp); el.removeEventListener('pointercancel',onCan);
            clearInterval(tv); stage.classList.remove('over'); svgT.innerHTML=''; $('#hg-flame').classList.remove('hot'); $('#hg-bar i').style.width='0';
            if(ghost){ ghost.remove(); ghost=null; }
            if(!drop||!root) return;
            if(!moved){ if(k==='c'){ cur.c=v; render(); tab='s'; shelf(); } else if(k==='s'){ if(!cur.c) say2('Primero la base 🍨'); else addScoop(v); } else say2('Arrástralo al helado 👆'); return; }
            const c=ctr(), over=overStage(c), s=toS(c), G=helGeom(cur), sc=toScr(s.x,s.y);
            if(!over) return;
            if(k==='c'){ cur.c=v; cur.fresh=null; render(); stage.animate([{transform:'translateY(-14px)'},{transform:'none'}],{duration:350,easing:'cubic-bezier(.3,1.6,.5,1)'}); tab='s'; shelf(); return; }
            if(k==='s'){
              if(!cur.c){ say2('Primero la base 🍨'); fall(c.x,c.y,scoopBall(helColor(v),58),0,320,40); return; }
              if(Math.abs(s.x-100)<=54&&s.y<G.rim+14){ addScoop(v); return; }
              const sg=s.x>=100?1:-1; fall(c.x,c.y,scoopBall(helColor(v),58),sg*40,380,sg*200); floatText(c.x,c.y-30,'¡Plaf! 😅'); return; }
            if(!cur.s.length){ say2('Primero pon una bola 🥄'); return; }
            if(v==='cereza'){
              if(Math.abs(s.x-100)<=16&&Math.abs(s.y-(G.topY-6))<=22){ cur.t='cereza'; cur.sp=[]; cur.fresh='t'; render(); burst(sc.x,sc.y,14); floatText(sc.x,sc.y-30,'¡Justo! 🍒'); }
              else { const sg=s.x>=100?1:-1; fall(c.x,c.y,topIcon('cereza',40),sg*110,360,sg*420); floatText(c.x,c.y-30,'¡Se cayó! 🍒'); say2('La cereza va justo en la punta ✨'); }
              return; }
            if(v==='galleta'){
              if(Math.abs(s.x-100)<=46&&s.y>G.topY-90&&s.y<G.topY+36){ cur.t='galleta'; cur.sp=[]; cur.gx=Math.round((s.x-100)*.6); cur.tilt=Math.max(-30,Math.min(30,Math.round((s.x-100)*.7))); cur.fresh='t'; render(); burst(sc.x,sc.y,10); floatText(sc.x,sc.y-30,'¡Clavada! 🍪'); }
              else { const sg=s.x>=100?1:-1; fall(c.x,c.y,topIcon('galleta',40),sg*90,340,sg*260); say2('Suéltala sobre el helado 🍪'); }
              return; }
            if(v==='malvavisco'){
              if(!(Math.abs(s.x-100)<=60&&s.y>G.topY-90&&s.y<G.topY+36)){ return; }
              if(prog>=.9&&prog<=1.8){ cur.t='malvavisco'; cur.sp=[]; cur.tc=toastColor(prog); cur.fresh='t'; render(); burst(sc.x,sc.y,12); floatText(sc.x,sc.y-30,'¡Dorado! 🔥'); }
              else if(prog>1.8){ fall(c.x,c.y,topIcon('malvavisco',44).replace('#fff',toastColor(prog)),0,300,60); floatText(c.x,c.y-30,'¡Se quemó! 💨'); say2('Muy quemado… saca el malvavisco antes'); }
              else say2('Está crudo: mantenlo en el soplete 🔥 hasta que se ponga dorado');
              return; }
          };
          const onUp=ev=>finish(ev,true), onCan=ev=>finish(ev,false);
          el.addEventListener('pointermove',move); el.addEventListener('pointerup',onUp); el.addEventListener('pointercancel',onCan);
        });
      }
      shelf(); render();
      $('#hclr').onclick=()=>{ if(locked) return; cur.c=null; cur.s=[]; resetTop(); render(); tab='c'; shelf(); };
      const after=(txt,gain,face)=>{ locked=true; clearInterval(iv); tips+=gain; $('#hg-face').textContent=face; $('#hg-face').classList.remove('bob'); say2(txt);
        const r=$('#hg-face').getBoundingClientRect(); floatText(r.left+r.width/2,r.top,'+'+gain+' 💰');
        setTimeout(()=>{ i++; if(i>=TOTAL) end(); else run(); },1500); };
      $('#hserve').onclick=()=>{ if(locked) return;
        if(!cur.c||!cur.s.length||!cur.t){ say2('Al pedido le faltan cosas 👀'); return; }
        const p=(cur.c===o.c?1:0)+([...cur.s].sort().join()===[...o.s].sort().join()?1:0)+(cur.t===o.t?1:0);
        const gain=p*3+(p===3?Math.round(pat*6):0);
        if(p===3){ const r=stage.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/3,40); }
        after(p===3?'¡Perfecto! 💗':p===2?'Casi…':'¿Eso qué es? 😭',gain,p===3?'😍':p===2?'😐':'😭'); };
      clearInterval(iv);
      iv=setInterval(()=>{ if(locked) return; pat-=0.1/NPAT; const f=$('#hpf'); if(f) f.style.width=Math.max(0,pat*100)+'%';
        if(pat<=0) after('Se fue sin helado 😢',0,'😢'); },100);
    };
    const end=()=>{
      clearInterval(iv); const nb=tips>best; if(nb){ best=tips; store.set('hbest',best); }
      const first=!store.get('hplayed',false);
      if(!preview){ store.set('hplayed',true); if(first||nb) notifyPiojo('🍦 Jugó la heladería','Hizo '+tips+' de 90 en la heladería (día '+n+').'+(nb?' ¡Nuevo récord!':'')); }
      const star=tips>=70?'⭐⭐⭐':tips>=45?'⭐⭐':'⭐';
      const line=tips>=70?'La jefa aprueba. Piojo te daría su sueldo completo (que ya es tuyo de todos modos).':tips>=45?'Nada mal, jefa. Piojo se acabó su helado y no dijo nada.':'Piojo se comió el helado chueco y igual dijo que estaba rico. Por amor.';
      root.innerHTML=`<div class="hg-end"><button class="hg-x" id="hgx" style="position:absolute;top:12px;right:12px">✕</button><h2>Fin del turno</h2><div class="big">${tips} 💰</div><div style="font-size:2rem">${star}</div><p style="max-width:340px">${line}${nb?'<br><b>¡Nuevo récord!</b>':''}</p><button class="obtn" id="hagain">Otro turno</button></div>`;
      wire(); $('#hagain').onclick=start; burst(innerWidth/2,innerHeight/2,50);
    };
    run();
  }
}

function setupInteractive(d,n){
  const ix=d.interactive; if(!ix) return;
  const msg=$('#mbody .msg'); if(!msg) return;
  const done=!preview && solvedList().includes(n);
  const fx=()=>{ const r=msg.getBoundingClientRect(); burst(r.left+r.width/2,r.top+30,26); };
  const holder=document.createElement('div'); holder.className='ix';
  const reveal=(what)=>{ msg.hidden=false; msg.classList.add('reveal'); markSolved(n,d,what); fx(); };

  if(ix.kind==='game'){ heladeria(d,n,holder,msg); return; }

  if(ix.kind==='scratch'){
    if(done) return;
    const wrap=document.createElement('div'); wrap.className='scratchwrap'; msg.parentNode.insertBefore(wrap,msg); wrap.appendChild(msg);
    const cv=document.createElement('canvas'); wrap.appendChild(cv);
    const W=wrap.clientWidth,H=Math.max(wrap.clientHeight,120),dpr=Math.min(devicePixelRatio||1,2);
    cv.width=W*dpr; cv.height=H*dpr; const c=cv.getContext('2d'); c.scale(dpr,dpr);
    const g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,'#f6a6bf'); g.addColorStop(.5,'#f9c9d6'); g.addColorStop(1,'#e8c39e');
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(255,255,255,.9)'; c.font='700 26px Caveat, cursive'; c.textAlign='center';
    c.fillText(ix.label||'Raspa aquí con tu dedito ✨',W/2,H/2+8);
    let down=false,fin=false,moves=0;
    const scratch=e=>{ if(!down||fin) return; const r=cv.getBoundingClientRect(); const x=e.clientX-r.left,y=e.clientY-r.top;
      c.globalCompositeOperation='destination-out'; c.beginPath(); c.arc(x,y,24,0,7); c.fill();
      if(++moves%8===0) check(); };
    const check=()=>{ const d2=c.getImageData(0,0,cv.width,cv.height).data; let clear=0,tot=0;
      for(let i=3;i<d2.length;i+=64){ tot++; if(d2[i]<40) clear++; }
      if(clear/tot>.5){ fin=true; cv.style.opacity=0; setTimeout(()=>cv.remove(),800); markSolved(n,d,'Raspó el día'); fx(); } };
    cv.addEventListener('pointerdown',e=>{ down=true; cv.setPointerCapture(e.pointerId); scratch(e); });
    cv.addEventListener('pointermove',scratch);
    cv.addEventListener('pointerup',()=>{ down=false; check(); });
    cv.addEventListener('pointercancel',()=>{ down=false; });
    return;
  }

  if(ix.kind==='quiz'){
    if(done) return;
    msg.hidden=true;
    holder.innerHTML=`<p class="ixq">${esc(ix.q)}</p><div class="ixopts">${ix.options.map((o,i)=>`<button class="ixopt" data-i="${i}">${esc(o)}</button>`).join('')}</div><p class="ixmsg" id="ixm"></p>`;
    msg.parentNode.insertBefore(holder,msg);
    const bad=ix.wrong||['Mmm no 😏','Casi, bonita… pero no.','Piojo te está viendo y se ríe 👀','Otra vez, nooboo.'];
    let k=0;
    holder.querySelectorAll('.ixopt').forEach(b=>b.onclick=()=>{
      if(+b.dataset.i===ix.answer){ b.classList.add('good'); holder.querySelectorAll('.ixopt').forEach(x=>x.disabled=true);
        $('#ixm').textContent=ix.right||'¡Sí! Te lo sabes todo 💗'; setTimeout(()=>{ holder.remove(); reveal('Resolvió el quiz'); },900); }
      else { b.classList.add('bad'); b.disabled=true; $('#ixm').textContent=bad[k++%bad.length]; }
    });
    return;
  }

  if(ix.kind==='word'){
    if(done) return;
    msg.hidden=true;
    holder.innerHTML=`<p class="ixq">${esc(ix.hint)}</p><div class="ixrow"><input class="ixin" id="ixw" autocomplete="off" placeholder="${esc(ix.placeholder||'escribe la palabra…')}"><button class="obtn" id="ixgo">Abrir 🔓</button></div><p class="ixmsg" id="ixm"></p><div class="ixrow" id="ixextra"></div>`;
    msg.parentNode.insertBefore(holder,msg);
    const answers=(Array.isArray(ix.answer)?ix.answer:[ix.answer]).map(norm); let fails=0,asked=false;
    const go=()=>{
      const v=norm($('#ixw').value); if(!v) return;
      if(answers.includes(v)){ holder.remove(); reveal('Abrió el cofre'); return; }
      fails++; $('#ixw').classList.remove('reveal'); void $('#ixw').offsetWidth;
      $('#ixm').textContent = (fails>=3 && ix.hint2) ? 'Otra pista: '+ix.hint2 : ['Nop 😌','Mmm, esa no.','Piojo aguanta la risa…'][fails%3];
      if(fails>=5 && !asked){ $('#ixextra').innerHTML='<button class="pill" id="ixask">🆘 Pedirle pista a Piojo</button>';
        $('#ixask').onclick=()=>{ asked=true; $('#ixextra').innerHTML='<span class="ixmsg">Pista enviada 💌 (Piojo ya está sonriendo)</span>';
          if(!preview) notifyPiojo('🆘 Pidió una pista','Día '+n+': "'+d.title+'". Lleva '+fails+' intentos.','high'); }; }
    };
    $('#ixgo').onclick=go; $('#ixw').addEventListener('keydown',e=>{ if(e.key==='Enter') go(); });
    return;
  }

  if(ix.kind==='palette'){
    holder.innerHTML=`<p class="ixq">${esc(ix.title||'Toca cada color')}</p><div class="pal">${ix.items.map((it,i)=>`<button class="sw" style="background:${esc(it.color)}" data-i="${i}" aria-label="${esc(it.name||'color')}"></button>`).join('')}</div><div class="swtxt" id="swt">${esc(ix.empty||'💄')}</div>`;
    msg.parentNode.insertBefore(holder,msg.nextSibling);
    const seen=new Set();
    holder.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{
      holder.querySelectorAll('.sw').forEach(x=>x.classList.remove('on')); b.classList.add('on');
      const it=ix.items[+b.dataset.i]; const t=$('#swt'); t.classList.remove('reveal'); void t.offsetWidth; t.classList.add('reveal');
      t.innerHTML=(it.name?'<b>'+esc(it.name)+'</b><br>':'')+esc(it.text);
      const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top,10);
      seen.add(+b.dataset.i); if(seen.size===ix.items.length) markSolved(n,d,'Descubrió toda la paleta');
    });
    return;
  }

  if(ix.kind==='timeline'){
    holder.innerHTML=`<p class="ixq">${esc(ix.title||'Nuestra línea del tiempo')}</p><div class="tl">${ix.items.map((it,i)=>`<div class="tli" style="animation-delay:${.25*i}s"><b>${esc(it.date)}</b><span>${esc(it.text)}</span></div>`).join('')}</div>`;
    msg.parentNode.insertBefore(holder,msg.nextSibling);
    return;
  }

  if(ix.kind==='layers'){
    if(done) return;
    const paras=[...msg.querySelectorAll('p')]; if(paras.length<2) return;
    paras.forEach((p,i)=>{ if(i>0) p.hidden=true; });
    holder.innerHTML=`<button class="obtn layerbtn" id="ixnext">${esc(ix.button||'Sigue ♥')}</button>`;
    msg.parentNode.insertBefore(holder,msg.nextSibling);
    let i=0;
    $('#ixnext').onclick=()=>{
      i++; const p=paras[i]; p.hidden=false; p.classList.add('reveal');
      const r=p.getBoundingClientRect(); burst(r.left+r.width/2,r.top,12);
      p.scrollIntoView({behavior:'smooth',block:'center'});
      if(i>=paras.length-1){ holder.remove(); markSolved(n,d,'Leyó la carta completa'); setTimeout(()=>{ burst(innerWidth/2,innerHeight/2,60); },400); }
    };
    return;
  }
}

function openDay(n, ev){
  const d=CALENDAR_DAYS.find(x=>x.day===n); if(!d){ toast('Este día todavía se está preparando… vuelve en un ratito 💗'); return; }
  const opened=store.get('opened',[]);
  if(!preview && !opened.includes(n)){
    opened.push(n); store.set('opened',opened);
    notifyPiojo('🎄 Abrió el día '+n, 'Acaba de abrir el día '+n+': "'+d.title+'"');
  }
  const claimed=store.get('claimed',[]).includes(n);
  const coupon = d.type==='coupon' ? (claimed?`<div class="stamp">✔ VALE RECLAMADO</div>`:`<button class="claim" id="claimBtn">🎟️ Reclamar vale</button>`) : '';
  const link = d.link ? `<p><a class="lnk" href="${esc(d.link.url)}" target="_blank" rel="noopener">${esc(d.link.text)}</a></p>` : '';
  const note = preview ? `<div class="pnote">📌 <b>Nota solo para Piojo:</b> ${esc(d.chatReference||'')}</div>` : '';
  showModal(`<span class="tag ${d.type}">${TYPE_LABEL[d.type]} · Día ${d.day}</span><h2>${esc(d.title)}</h2><div class="media" id="mmedia"></div><div class="msg">${msgHTML(d.message)}</div>${link}${coupon}${note}`);
  const m=$('#mmedia');
  if(d.imageUrl){ const im=new Image(); im.className='photo'; im.alt=''; im.src=d.imageUrl; im.onerror=()=>{ m.innerHTML=art(d.type); }; m.appendChild(im); }
  else m.innerHTML=art(d.type);
  if(d.audioUrl){ const a=document.createElement('audio'); a.controls=true; a.preload='none'; a.src=d.audioUrl; m.appendChild(a);
    a.addEventListener('play',()=>duck(true)); a.addEventListener('pause',()=>duck(false)); a.addEventListener('ended',()=>duck(false)); }
  const cb=$('#claimBtn');
  if(cb) cb.onclick=()=>{
    if(!preview){ const c=store.get('claimed',[]); if(!c.includes(n)){ c.push(n); store.set('claimed',c);
      notifyPiojo('🎟️ Vale reclamado','Reclamó: "'+d.title+'" (día '+n+')','high'); } }
    cb.outerHTML='<div class="stamp">✔ VALE RECLAMADO'+(preview?' (vista previa)':'')+'</div>';
    const r=$('.stamp').getBoundingClientRect(); burst(r.left+r.width/2,r.top,30);
  };
  setupInteractive(d,n);
  const x=ev&&ev.clientX?ev.clientX:innerWidth/2, y=ev&&ev.clientY?ev.clientY:innerHeight/2; burst(x,y,28);
  refreshDoors();
}

/* ---------- anti-desesperada ---------- */
function shieldActive(){ const a=getAttempts(); return a>=5 && a<=7; }
function dodge(el){
  const r=el.getBoundingClientRect();
  const tx=Math.random()*Math.max(10,innerWidth-r.width-20)+10, ty=Math.random()*Math.max(10,innerHeight-r.height-20)+10;
  el._x=(el._x||0)+(tx-r.left); el._y=(el._y||0)+(ty-r.top);
  el.classList.add('dodging'); el.style.transform=`translate(${el._x}px,${el._y}px) rotate(${(Math.random()*30-15)|0}deg)`;
  clearTimeout(el._t); el._t=setTimeout(()=>{ el.style.transform=''; el._x=el._y=0; el.classList.remove('dodging'); },2600);
}
function teasingMessage(n,day){
  const t=fmtRemaining(doorDate(day)-new Date());
  return [
   `Tranquila, nooboo, ni que por picarle más rápido se adelantara diciembre. Faltan ${t}.`,
   `Snoopy está vigilando tus deditos desesperados 👀 Este día abre en ${t}.`,
   `Babe, respira. Piojo programó el candado con amor (y con un poquito de maldad). Faltan ${t}.`,
   `Cuarto intento… Piojo ya está sonriendo desde su pantalla, bonita 😏 Faltan ${t}.`][n-1];
}
function lockedTouch(el){
  const day=+el.dataset.day, n=bumpAttempts();
  if(n<=4){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); toast(teasingMessage(n,day)); }
  else if(n<=7){
    toast(n===5?'🛡️ ¡Escudo Anti-Curiosas activado! La casilla ya no se deja tocar.':n===6?'Te dije que se esconde. Piojo programó cada píxel 😌':'Una más y mejor no lo intentes… 🫣');
    dodge(el); refreshDoors();
  } else if(n<=9){ hackSequence(n); }
  else{
    if(!store.get('logro',false)) logroScreen();
    else toast('Ya tienes el logro, desesperada oficial 🏆 Ahora solo toca esperar ('+fmtRemaining(doorDate(day)-new Date())+').');
  }
}
grid.addEventListener('pointerdown',e=>{ const b=e.target.closest('.door'); if(b && b.classList.contains('locked')) lockedTouch(b); });
grid.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse') return; const b=e.target.closest('.door.locked');
  if(b && shieldActive() && !b.classList.contains('dodging')) dodge(b);
});
grid.addEventListener('click',e=>{
  const b=e.target.closest('.door'); if(!b) return;
  if(b.classList.contains('locked')){ if(e.detail===0) lockedTouch(b); return; }
  openDay(+b.dataset.day,e);
});
function hackSequence(n){
  openOverlay(`<div class="term" id="term"><div class="term-bar">● ● ●  sistema_piojo.exe</div><pre id="tlog"></pre><div class="prog"><i id="pbar"></i></div><div id="ptxt">0%</div></div>`);
  const lines=['> Hackeando sistema de Piojo...','> Saltándose el candado del día...','> Sobornando al vigilante con galletas...','> Descifrando contraseña: ********', n===9?'> Segundo intento de hackeo (qué insistente)...':'> Casi, casi...'];
  const log=$('#tlog'), bar=$('#pbar'), txt=$('#ptxt'); let p=0, i=0;
  const iv=setInterval(()=>{
    p=Math.min(99,p+Math.random()*9+3); bar.style.width=p+'%'; txt.textContent=Math.floor(p)+'%';
    if(i<lines.length && p>i*20){ log.textContent+=lines[i++]+'\n'; }
    if(p>=99){ clearInterval(iv); txt.textContent='99%'; setTimeout(()=>{ const t=$('#term'); if(t) t.classList.add('glitch'); setTimeout(()=>alarmScreen(),800); },1100); }
  },110);
}
function alarmScreen(){
  const k='alarm_'+todayKey();
  if(!store.get(k,false)){ store.set(k,true); notifyPiojo('🚨 Alarma de curiosidad extrema','Se activó la pantalla de alarma: está intentando abrir un día bloqueado.','high'); }
  openOverlay(`<div class="alarm"><div class="siren">🚨</div><h2>¡ALARMA DE CURIOSIDAD EXTREMA!</h2><p>Sabemos que tú mandas en la relación, bonita, pero aquí el calendario no cede.</p><button class="obtn" id="aok" disabled>Está bien, me porto… (3)</button></div>`);
  let s=3; const b=$('#aok'); const iv=setInterval(()=>{ s--; if(s>0) b.textContent='Está bien, me porto… ('+s+')'; else{ clearInterval(iv); b.disabled=false; b.textContent='Está bien, me porto 😇'; } },1000);
  b.onclick=closeOverlay;
}
function logroScreen(){
  store.set('logro',true); refreshDoors();
  notifyPiojo('🏆 Logro: La Más Desesperada del Universo','Desbloqueó el logro por picarle demasiadas veces a un día bloqueado.','high');
  openOverlay(`<div class="logro"><div class="trophy">🏆</div><h2>¡Logro desbloqueado!</h2><h3>La Más Desesperada del Universo</h3>
   <div class="multa"><b>📜 MULTA OFICIAL</b><p>Le debes <b>un beso a Piojo</b>… o pierdes tu derecho a veto en la siguiente peli o partida. (Elige con sabiduría, jefa.)</p></div>
   <p>Para cerrar esta ventana, presiona el <b>Botón de la Paciencia</b> 5 veces, con calma. Sin prisa.</p>
   <button class="obtn" id="pat">🧘 Botón de la Paciencia (0/5)</button><div class="patmsg" id="patmsg"></div></div>`);
  let c=0,last=0; const b=$('#pat'), m=$('#patmsg');
  b.onclick=()=>{
    const now=Date.now();
    if(c>0 && now-last<900){ c=0; m.textContent='¡Muy rápido! Respira, nooboo. Empezamos de nuevo.'; b.textContent='🧘 Botón de la Paciencia (0/5)'; last=now; return; }
    c++; last=now; b.textContent='🧘 Botón de la Paciencia ('+c+'/5)'; m.textContent=['Bien… inhala.','Exhala…','Así, con calma…','Una más, casi eres zen.'][c-1]||'';
    if(c>=5){ m.textContent='🕊️ Paz interior alcanzada.'; setTimeout(closeOverlay,900); }
  };
}

/* ---------- SALA DE ESPERA: cartitas ---------- */
function noteDate(n){ return new Date(YEAR,10,n.d,0,0,0); }
function noteOpen(n){ return preview || new Date()>=noteDate(n); }
$('#actNotes').onclick=()=>{
  const html=WAIT_NOTES.map(n=>{
    if(noteOpen(n)) return `<details class="note"><summary>💌 ${n.d} de nov · ${esc(n.title)}</summary><p>${esc(fill(n.text)).replace(/\n/g,'<br>')}</p></details>`;
    return `<div class="note lock">🔒 Se abre el ${n.d} de noviembre</div>`;
  }).join('');
  showModal(`<span class="tag">💌 Cartitas de espera</span><h2>Mientras llega el día 1</h2>${html}`);
  const first=$('#mbody details:last-of-type'); if(first) first.open=true;
};

/* ---------- SALA DE ESPERA: tocador ---------- */
const SKIN=[['Porcelana','#fde0cf'],['Durazno','#f6cfae'],['Canela','#e2ad86'],['Moca','#b9805a']];
const LIPS=[['Rosa chicle','#f27ea6'],['Coral','#f26b5b'],['Rojo cereza','#c4163a'],['Nude rosado','#d99aa0'],['Vino','#8e2347'],['Lila','#b57edc']];
const BLUSH=[['Durazno','#ffb59a'],['Rosa suave','#ff9fb8'],['Fresa','#ff7f9a'],['Malva','#d9a0c8'],['Dorado','#f0b87a']];
const SHADOW=[['Champagne','#f1d9a9'],['Rosa glitter','#f4a9c8'],['Lavanda','#c7a4e8'],['Verde pino','#7fae8f'],['Cobre','#c98a5a'],['Azul hielo','#a9d3f0']];
function faceSVG(L){
  const sk=SKIN[L.skin][1], lip=LIPS[L.lips][1], bl=BLUSH[L.blush][1], sh=SHADOW[L.shadow][1];
  return `<svg viewBox="0 0 200 230" role="img" aria-label="Tu look" style="max-width:240px"><defs><filter id="bf"><feGaussianBlur stdDeviation="5"/></filter><filter id="sf"><feGaussianBlur stdDeviation="2"/></filter></defs>
   <ellipse cx="100" cy="118" rx="84" ry="98" fill="#6b4234"/>
   <rect x="82" y="165" width="36" height="50" rx="14" fill="${sk}"/><path d="M30 230 Q100 172 170 230Z" fill="#f9c9d6"/>
   <ellipse cx="100" cy="110" rx="60" ry="72" fill="${sk}"/>
   <path d="M38 110 C34 36 166 36 162 110 C146 78 118 66 100 66 C82 66 54 78 38 110Z" fill="#6b4234"/>
   <g stroke="#4a2c22" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M63 92 Q78 84 92 91"/><path d="M108 91 Q122 84 137 92"/></g>
   <ellipse cx="78" cy="104" rx="19" ry="9" fill="${sh}" opacity=".88" filter="url(#sf)"/><ellipse cx="122" cy="104" rx="19" ry="9" fill="${sh}" opacity=".88" filter="url(#sf)"/>
   <g stroke="#3b2a2a" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M60 106 Q78 120 96 106"/><path d="M104 106 Q122 120 140 106"/></g>
   ${L.liner?`<path d="M58 105 L49 98 M142 105 L151 98" stroke="#2b1c1c" stroke-width="3.2" stroke-linecap="round"/>`:''}
   <circle cx="70" cy="136" r="17" fill="${bl}" opacity=".62" filter="url(#bf)"/><circle cx="130" cy="136" r="17" fill="${bl}" opacity=".62" filter="url(#bf)"/>
   ${L.glow?`<ellipse cx="62" cy="122" rx="8" ry="3" fill="#fff" opacity=".75" filter="url(#sf)"/><ellipse cx="138" cy="122" rx="8" ry="3" fill="#fff" opacity=".75" filter="url(#sf)"/><path d="M100 98 v26" stroke="#fff" opacity=".4" stroke-width="4" stroke-linecap="round" filter="url(#sf)"/><text x="148" y="60" font-size="16">✨</text><text x="34" y="70" font-size="12">✨</text>`:''}
   <path d="M96 130 Q100 135 104 130" stroke="#00000033" stroke-width="2" fill="none" stroke-linecap="round"/>
   <path d="M82 152 Q91 144 100 149 Q109 144 118 152 Q110 166 100 167 Q90 166 82 152Z" fill="${lip}"/><ellipse cx="94" cy="156" rx="4" ry="1.6" fill="#fff" opacity=".55"/>
   <circle cx="41" cy="128" r="4" fill="#ffe38a"/><circle cx="159" cy="128" r="4" fill="#ffe38a"/></svg>`;
}
$('#actTocador').onclick=()=>{
  let L=Object.assign({skin:1,lips:0,blush:1,shadow:1,liner:true,glow:true}, store.get('look',{}));
  const sw=(k,arr)=>arr.map((o,i)=>`<button class="sw" data-k="${k}" data-i="${i}" title="${o[0]}" style="background:${o[1]}"></button>`).join('');
  showModal(`<span class="tag">💄 Mi tocador de Navidad</span><h2>Píntate a tu gusto</h2>
   <div class="media" id="face"></div><div class="look" id="lookTxt"></div>
   <div class="rows">
    <div class="row"><b>Piel</b>${sw('skin',SKIN)}</div>
    <div class="row"><b>Labios</b>${sw('lips',LIPS)}</div>
    <div class="row"><b>Rubor</b>${sw('blush',BLUSH)}</div>
    <div class="row"><b>Sombras</b>${sw('shadow',SHADOW)}</div>
    <div class="row"><button class="pill" id="tLiner"></button><button class="pill" id="tGlow"></button></div>
   </div>
   <div class="btnrow"><button class="pill" id="tRand">🎲 Sorpréndeme</button><button class="pill main" id="tSave">💾 Guardar mi look</button></div>`);
  const draw=()=>{
    $('#face').innerHTML=faceSVG(L);
    $('#lookTxt').textContent='Labios: '+LIPS[L.lips][0]+' · Rubor: '+BLUSH[L.blush][0]+' · Sombras: '+SHADOW[L.shadow][0];
    document.querySelectorAll('#mbody .sw').forEach(b=>b.classList.toggle('on',L[b.dataset.k]===+b.dataset.i));
    $('#tLiner').textContent='✒️ Delineado: '+(L.liner?'sí':'no'); $('#tGlow').textContent='✨ Iluminador: '+(L.glow?'sí':'no');
  };
  draw();
  $('#mbody').onclick=e=>{
    const s=e.target.closest('.sw');
    if(s){ L[s.dataset.k]=+s.dataset.i; draw(); return; }
    const id=e.target.id;
    if(id==='tLiner'){ L.liner=!L.liner; draw(); }
    else if(id==='tGlow'){ L.glow=!L.glow; draw(); }
    else if(id==='tRand'){ L.skin=L.skin; L.lips=Math.floor(Math.random()*LIPS.length); L.blush=Math.floor(Math.random()*BLUSH.length); L.shadow=Math.floor(Math.random()*SHADOW.length); L.liner=Math.random()>.4; L.glow=Math.random()>.3; draw(); }
    else if(id==='tSave'){ store.set('look',L); toast('Look guardado ✨ Se queda aquí para cuando vuelvas.'); burst(innerWidth/2,innerHeight/2,22);
      notifyPiojo('💄 Guardó su look','Labios: '+LIPS[L.lips][0]+' · Rubor: '+BLUSH[L.blush][0]+' · Sombras: '+SHADOW[L.shadow][0],'low'); }
  };
};

/* ---------- SALA DE ESPERA: juego ---------- */
$('#actGame').onclick=()=>{
  let best=store.get('gbest',0), score=0, left=30, run=false, spawnIv=null, timeIv=null;
  const stop=()=>{ run=false; clearInterval(spawnIv); clearInterval(timeIv); };
  showModal(`<span class="tag">🎁 Atrapa regalitos</span><h2>Toca lo que cae… ¡sin tocar al piojo!</h2>
   <div class="gbar"><span>⭐ <b id="gscore">0</b></span><span>⏱️ <b id="gtime">30</b>s</span><span>🏆 <b id="gbest">${best}</b></span></div>
   <div id="garena"></div><div class="gres" id="gres">Toca “Empezar” cuando estés lista.</div>
   <div class="btnrow"><button class="pill main" id="gstart">▶ Empezar</button></div>`, stop);
  function spawn(){
    const a=$('#garena'); if(!a||!run) return; const r=Math.random(); let t;
    if(r<.14) t={e:'🪲',v:-2}; else if(r<.24) t={e:'💎',v:3}; else t={e:rnd(['🎁','⭐','💄','🍬','🌻','🧸']),v:1};
    const el=document.createElement('button'); el.className='gi'; el.textContent=t.e;
    el.style.left=Math.random()*Math.max(10,a.clientWidth-46)+'px'; el.style.setProperty('--h',(a.clientHeight+70)+'px'); el.style.animationDuration=(2.2+Math.random()*1.8)+'s';
    el.addEventListener('pointerdown',ev=>{
      ev.preventDefault(); if(!run||el.dataset.d) return; el.dataset.d='1';
      score=Math.max(0,score+t.v); $('#gscore').textContent=score;
      el.style.animationPlayState='paused'; el.textContent=t.v>0?'+'+t.v:String(t.v); el.style.opacity='0'; el.style.scale='1.7'; setTimeout(()=>el.remove(),320);
    });
    el.addEventListener('animationend',()=>el.remove()); a.appendChild(el);
  }
  function end(){
    stop(); const a=$('#garena'); if(a) a.innerHTML='';
    const nb=score>best; if(nb){ best=score; store.set('gbest',best); const g=$('#gbest'); if(g) g.textContent=best; }
    const msg=score>=30?'¡Eres una crack! 🏆':score>=18?'¡Muy bien, nooboo! ✨':'Buen intento, otra ronda 💗';
    const rs=$('#gres'); if(rs) rs.textContent=score+' puntos · '+msg+(nb&&score>0?' · ¡nuevo récord!':'');
    const b=$('#gstart'); if(b){ b.disabled=false; b.textContent='🔁 Otra vez'; }
    if(nb && score>0) notifyPiojo('🎁 Récord en Atrapa regalitos','Hizo '+score+' puntos.','low');
  }
  $('#gstart').onclick=()=>{
    stop(); score=0; left=30; run=true; $('#gscore').textContent='0'; $('#gtime').textContent='30'; $('#gres').textContent='¡Ahora!'; $('#garena').innerHTML='';
    $('#gstart').disabled=true; spawn(); spawnIv=setInterval(spawn,430);
    timeIv=setInterval(()=>{ left--; const t=$('#gtime'); if(t) t.textContent=left; if(left<=0) end(); },1000);
  };
};


/* ---------- acceso secreto (Piojo): toca el título 7 veces ---------- */
const h53=(str,seed=0)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0);};
let tapN=0, tapT=0;
document.querySelector('header h1').addEventListener('click',()=>{
  const now=Date.now(); tapN = (now-tapT<3000)? tapN+1 : 1; tapT=now;
  if(tapN>=7){
    tapN=0;
    openOverlay('<div class="logro"><input id="gcode" type="password" autocomplete="off" placeholder="…" style="width:100%;padding:10px;border-radius:12px;border:2px solid var(--pink2);font:inherit"><div class="btnrow" style="justify-content:center"><button class="obtn" id="gok">Entrar</button><button class="pill" id="gno">Cancelar</button></div><div class="patmsg" id="gmsg"></div></div>');
    $('#gcode').focus();
    $('#gno').onclick=closeOverlay;
    const go=()=>{
      if(h53($('#gcode').value.trim().toLowerCase())===GATE_HASH){ store.set('gate',true); preview=true; store.set('preview',true); closeOverlay(); refreshDoors(); toast('Modo Piojo activado 🛠️'); }
      else $('#gmsg').textContent='Nop 😌';
    };
    $('#gok').onclick=go; $('#gcode').addEventListener('keydown',e=>{ if(e.key==='Enter') go(); });
  }
});

/* ---------- modo vista previa ---------- */
$('#previewBtn').onclick=()=>{ preview=!preview; store.set('preview',preview); closeModal(); refreshDoors(); toast(preview?'Vista previa ON: todo abierto y sin notificaciones.':'Vista previa OFF: vuelve el candado real.'); };
$('#resetBtn').onclick=()=>{ store.set('opened',[]); store.set('claimed',[]); store.set('att',{k:'',n:0}); sess.set('att',{k:'',n:0}); store.set('logro',false); store.set('visited',false); store.set('gbest',0); store.set('look',{}); refreshDoors(); toast('Progreso reiniciado en este dispositivo.'); };

/* ---------- música ---------- */
const bgm=$('#bgm'); let vol=.25, want=false, userPaused=false, mode=null, fileFailed=!AUDIO_NAVIDAD_URL, ducked=false;
let ctx=null, master=null, loopT=null;
const NOTE={D4:62,E4:64,Fs4:66,G4:67,A4:69,B4:71,C5:72,D5:74};
const MEL=[['D4',1],['G4',1],['G4',.5],['A4',.5],['G4',.5],['Fs4',.5],['E4',1],['E4',1],['E4',1],['A4',1],['A4',.5],['B4',.5],['A4',.5],['G4',.5],['Fs4',1],['D4',1],['D4',1],['B4',1],['B4',.5],['C5',.5],['B4',.5],['A4',.5],['G4',1],['E4',1],['D4',.5],['D4',.5],['E4',1],['A4',1],['Fs4',1],['G4',2]];
const BEAT=.62, hz=m=>440*Math.pow(2,(m-69)/12);
function bell(t,f,len){
  [[1,.5],[2,.18],[3,.07]].forEach(([mul,amp])=>{
    const o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine'; o.frequency.value=f*mul;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(amp,t+.012); g.gain.exponentialRampToValueAtTime(.0008,t+len*1.8);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+len*1.8+.1);
  });
}
function schedLoop(){
  if(!ctx) return; const t=ctx.currentTime+.15; let total=0;
  MEL.forEach(([n,b])=>{ bell(t+total*BEAT,hz(NOTE[n]),b*BEAT); total+=b; });
  [[0,55],[3,50],[6,52],[9,55],[12,50],[15,55],[18,52],[21,43],[24,52],[27,55]].forEach(([b,m])=>bell(t+b*BEAT,hz(m),2*BEAT));
  loopT=setTimeout(schedLoop,(total*BEAT+2.2)*1000);
}
function startSynth(){
  try{ if(ctx) return; const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
    ctx=new AC(); master=ctx.createGain(); master.gain.value=vol*.6; master.connect(ctx.destination); if(ctx.state==='suspended') ctx.resume(); schedLoop(); mode='synth'; }catch(e){}
}
function stopSynth(){ clearTimeout(loopT); if(ctx){ try{ctx.close();}catch(e){} } ctx=null; master=null; }
function setIcon(){ $('#pbtn').textContent=(want&&!ducked)?'⏸':'▶'; }
async function startMusic(){
  want=true; setIcon();
  if(!fileFailed){
    try{ if(!bgm.src) bgm.src=AUDIO_NAVIDAD_URL; bgm.volume=vol; await bgm.play(); mode='file'; return; }
    catch(e){ fileFailed=true; }
  }
  startSynth();
}
function stopMusic(){ want=false; setIcon(); try{bgm.pause();}catch(e){} stopSynth(); }
function duck(on){ ducked=on; if(on){ try{bgm.pause();}catch(e){} stopSynth(); setIcon(); } else if(want && !userPaused){ startMusic(); } }
bgm.addEventListener('error',()=>{ fileFailed=true; if(want && mode!=='synth'){ startSynth(); } });
$('#pbtn').onclick=e=>{ e.stopPropagation(); if(want){ userPaused=true; stopMusic(); } else { userPaused=false; startMusic(); } };
$('#vol').addEventListener('input',e=>{ vol=e.target.value/100; bgm.volume=vol; if(master) master.gain.value=vol*.6; });
bgm.volume=vol;
function firstTouch(){ removeEventListener('pointerdown',firstTouch,true); removeEventListener('keydown',firstTouch,true); if(!userPaused && !want) startMusic(); }
addEventListener('pointerdown',firstTouch,true); addEventListener('keydown',firstTouch,true);

/* ---------- inicio ---------- */
if(!preview && !store.get('visited',false)){ store.set('visited',true); notifyPiojo('👀 Abrió el calendario','Acaba de entrar al calendario por primera vez.','high'); }
refreshDoors();
})();
