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

/* ---------- heladería v3: cafetería pastel interactiva a pantalla completa ---------- */
const HEL={
 cont:[['cono','🍦 Cono'],['choco_cono','🍫 Cono Choco'],['vaso','🥤 Vaso'],['tazon','🥣 Tazón']],
 sab:[['fresa','Fresa','#f7a1bc','#d6567e'],['vainilla','Vainilla','#fff0c4','#d8b970'],['choco','Choco','#8b5a44','#593424'],['matcha','Matcha','#b7d99f','#749c5a'],['taro','Taro','#cdb4ef','#8e6eb8'],['mango','Mango','#ffc56f','#de8a2e']],
 syr:[['fresa','Fresa','#e8527b'],['choco','Choco','#5c3322'],['caramelo','Caramelo','#d98a36'],['leche','Lechera','#fff7df']],
 top:[['chispas','Chispas'],['crema','Crema'],['cereza','Cereza'],['galleta','Galleta'],['malvavisco','Malva']]
};
const helName=(arr,id)=>(arr.find(x=>x[0]===id)||[])[1]||id;
const helColor=id=>(HEL.sab.find(x=>x[0]===id)||[0,0,'#ddd','#aaa'])[2];
const helAccent=id=>(HEL.sab.find(x=>x[0]===id)||[0,0,'#ddd','#aaa'])[3];
const syrColor=id=>(HEL.syr.find(x=>x[0]===id)||[0,0,'#e8527b'])[2];
const hexMix=(a,b,t)=>{ const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16)); return '#'+pa.map((v,i)=>Math.round(v+(pb[i]-v)*t).toString(16).padStart(2,'0')).join(''); };
const toastColor=p=>p<1.2?hexMix('#ffffff','#e8b66a',p/1.2):hexMix('#e8b66a','#3b2b24',Math.min(1,(p-1.2)/1.2));
function helGeom(o){
  const rim=o.c==='tazon'?180:170, n=(o.s||[]).length;
  const rads=[36,32,28], ys=[rim-20,rim-54,rim-86];
  const idx=Math.max(0,n-1), cy=n?ys[idx]:rim, r=n?rads[idx]:36;
  return {rim,n,cy,r,rads,ys,topY:n?cy-r:rim};
}
function helInner(o,anim){
  const G=helGeom(o); let g='<ellipse cx="100" cy="262" rx="72" ry="8" fill="#d9ad9b" opacity=".55"/>';
  if(o.c==='cono') g+='<polygon points="62,170 138,170 100,260" fill="#e8b77a" stroke="#c98f52" stroke-width="3"/><path d="M73,178 L108,238 M92,172 L122,222 M127,172 L89,226 M108,172 L78,208 M84,172 L68,188" stroke="#c98f52" stroke-width="2" fill="none"/>';
  else if(o.c==='choco_cono') g+='<polygon points="62,170 138,170 100,260" fill="#6b3e2e" stroke="#47261b" stroke-width="3"/><path d="M73,178 L108,238 M92,172 L122,222 M127,172 L89,226 M108,172 L78,208" stroke="#8f5a46" stroke-width="2" fill="none"/>';
  else if(o.c==='vaso') g+='<path d="M56,170 L144,170 L130,258 L70,258 Z" fill="#fff" stroke="#f4a9be" stroke-width="4"/><path d="M62,193 H138 M66,220 H134" stroke="#f9c9d6" stroke-width="8"/><circle cx="100" cy="206" r="10" fill="#ffe3ec" stroke="#e57fa0" stroke-width="2"/><text x="100" y="210" text-anchor="middle" font-size="11">💗</text>';
  else if(o.c==='tazon') g+='<path d="M30,180 H170 Q164,254 100,260 Q36,254 30,180 Z" fill="#ffe3ec" stroke="#e57fa0" stroke-width="4"/><path d="M44,208 H156" stroke="#fff" stroke-width="6" opacity=".75"/><circle cx="100" cy="230" r="8" fill="#fff" opacity=".8"/>';
  else g+='<ellipse cx="100" cy="248" rx="60" ry="11" fill="none" stroke="#e57fa0" stroke-width="3" stroke-dasharray="7 6"/>';
  (o.s||[]).forEach((f,i)=>{
    const cy=G.ys[i], r=G.rads[i], col=helColor(f), acc=helAccent(f), nw=anim&&o.fresh===i;
    const specks=f==='fresa'||f==='vainilla'||f==='choco'?`<circle cx="${100+r*.3}" cy="${cy-r*.1}" r="2.2" fill="${acc}" opacity=".55"/><circle cx="${100-r*.25}" cy="${cy+r*.2}" r="2" fill="${acc}" opacity=".5"/><circle cx="${100+r*.08}" cy="${cy+r*.28}" r="1.8" fill="${acc}" opacity=".5"/>`:'';
    g+=`<g class="${nw?'plop':''}">${i===0?`<ellipse cx="100" cy="${G.rim-3}" rx="${r+6}" ry="9" fill="${col}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/>`:''}<circle cx="100" cy="${cy}" r="${r}" fill="${col}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/>${specks}<ellipse cx="${100-r*.34}" cy="${cy-r*.42}" rx="${r*.26}" ry="${r*.13}" fill="rgba(255,255,255,.65)" transform="rotate(-25 ${100-r*.34} ${cy-r*.42})"/></g>`;
  });
  if(o.sy && G.n){
    const sc=syrColor(o.sy), cy=G.cy, r=G.r, ns=anim&&o.fresh==='sy'?'plop':'';
    const sx=+(r*0.97).toFixed(1), sy=+(r*0.24).toFixed(1);
    g+=`<g class="${ns}"><path d="M${100-sx},${cy-sy} A${r},${r} 0 0,1 ${100+sx},${cy-sy} Q${100+r*.72},${cy+r*.22} ${100+r*.52},${cy-r*.06} Q${100+r*.3},${cy+r*.38} ${100+r*.08},${cy-r*.04} Q${100-r*.18},${cy+r*.32} ${100-r*.42},${cy-r*.08} Q${100-r*.68},${cy+r*.2} ${100-sx},${cy-sy} Z" fill="${sc}" stroke="rgba(0,0,0,.14)" stroke-width="1.5" opacity=".96"/><ellipse cx="${100-r*.3}" cy="${cy-r*.58}" rx="${r*.25}" ry="${r*.09}" fill="rgba(255,255,255,.55)" transform="rotate(-22 ${100-r*.3} ${cy-r*.58})"/></g>`;
  }
  const y=G.topY, nt=anim&&o.fresh==='t'?'plop':'';
  (o.sp||[]).forEach(s=>{ g+=`<rect x="${s.x-4.5}" y="${s.y-2}" width="9" height="4" rx="2" fill="${s.c}" transform="rotate(${s.a} ${s.x} ${s.y})"/>`; });
  if(o.t==='crema') g+=`<g class="${nt}"><ellipse cx="100" cy="${y+3}" rx="28" ry="11" fill="#fffaf4" stroke="#ebd8cf" stroke-width="2"/><ellipse cx="100" cy="${y-6}" rx="20" ry="9" fill="#fffdf9" stroke="#ebd8cf" stroke-width="2"/><path d="M88,${y-12} Q100,${y-30} 112,${y-12} Z" fill="#fff" stroke="#ebd8cf" stroke-width="2"/></g>`;
  if(o.t==='cereza') g+=`<g class="${nt}"><path d="M100,${y-4} Q108,${y-28} 123,${y-31}" stroke="#4f8a5b" stroke-width="3" fill="none"/><circle cx="100" cy="${y-5}" r="11.5" fill="#d93a5f" stroke="#a82446" stroke-width="2"/><circle cx="95" cy="${y-10}" r="3.2" fill="rgba(255,255,255,.7)"/></g>`;
  if(o.t==='galleta') g+=`<g class="${nt}"><g transform="translate(${100+(o.gx||0)} ${y+8}) rotate(${o.tilt||12})"><rect x="-9" y="-52" width="18" height="56" rx="5" fill="#d9a566" stroke="#b9823f" stroke-width="2.5"/><path d="M-9,-36 H9 M-9,-20 H9 M-9,-4 H9" stroke="#b9823f" stroke-width="2"/></g></g>`;
  if(o.t==='malvavisco'){ const tc=o.tc||'#e8b66a'; g+=`<g class="${nt}"><rect x="76" y="${y-13}" width="26" height="18" rx="8" fill="${tc}" stroke="rgba(0,0,0,.2)" stroke-width="2" transform="rotate(-8 89 ${y})"/><rect x="98" y="${y-15}" width="26" height="18" rx="8" fill="${tc}" stroke="rgba(0,0,0,.2)" stroke-width="2" transform="rotate(10 111 ${y})"/></g>`; }
  return g;
}
const helSVG=(o,w)=>`<svg viewBox="0 0 200 270" width="${w}" height="${Math.round(w*1.35)}">${helInner(o,false)}</svg>`;
function syrIcon(col,w){
  return `<svg viewBox="0 0 46 62" width="${w}" height="${Math.round(w*1.3)}"><path d="M19,5 H27 L29,14 H17 Z" fill="${col}" stroke="rgba(0,0,0,.2)" stroke-width="2"/><rect x="12" y="14" width="22" height="7" rx="3" fill="#fff" stroke="rgba(0,0,0,.2)" stroke-width="2"/><rect x="10" y="21" width="26" height="36" rx="9" fill="${col}" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/><rect x="14" y="30" width="18" height="14" rx="4" fill="rgba(255,255,255,.85)"/><circle cx="23" cy="37" r="3.5" fill="${col}"/></svg>`;
}
function topIcon(v,w){
  const S={
   cereza:`<svg viewBox="0 0 44 54" width="${w}" height="${w*1.15}"><path d="M22,26 Q26,8 38,5" stroke="#4f8a5b" stroke-width="3" fill="none"/><circle cx="22" cy="35" r="13" fill="#d93a5f" stroke="#a82446" stroke-width="2"/><circle cx="17" cy="30" r="3.5" fill="rgba(255,255,255,.65)"/></svg>`,
   chispas:`<svg viewBox="0 0 50 62" width="${w}" height="${w*1.15}"><rect x="9" y="18" width="32" height="38" rx="9" fill="#fff" stroke="#e57fa0" stroke-width="3"/><rect x="11" y="6" width="28" height="15" rx="6" fill="#e57fa0"/><circle cx="19" cy="32" r="2.6" fill="#7fb593"/><circle cx="30" cy="28" r="2.6" fill="#e8a23e"/><circle cx="26" cy="42" r="2.6" fill="#8fa8e8"/><circle cx="17" cy="47" r="2.6" fill="#d93a5f"/></svg>`,
   crema:`<svg viewBox="0 0 52 54" width="${w}" height="${w*1.05}"><ellipse cx="26" cy="39" rx="20" ry="9" fill="#fffaf4" stroke="#e5b9c7" stroke-width="2.5"/><ellipse cx="26" cy="30" rx="14" ry="7.5" fill="#fffdf9" stroke="#e5b9c7" stroke-width="2.5"/><path d="M16,25 Q26,8 36,25 Z" fill="#fff" stroke="#e5b9c7" stroke-width="2.5"/></svg>`,
   galleta:`<svg viewBox="0 0 30 64" width="${w*.56}" height="${w*1.15}"><rect x="4" y="3" width="22" height="58" rx="6" fill="#d9a566" stroke="#b9823f" stroke-width="2.5"/><path d="M4,20 H26 M4,36 H26 M4,52 H26" stroke="#b9823f" stroke-width="2"/></svg>`,
   malvavisco:`<svg viewBox="0 0 50 36" width="${w}" height="${w*.72}"><rect x="3" y="5" width="44" height="26" rx="12" fill="#fff" stroke="#e8a9bd" stroke-width="2.5"/></svg>`
  }; return S[v]||''; }
const scoopBall=(col,w)=>`<svg viewBox="0 0 60 60" width="${w}" height="${w}"><circle cx="30" cy="30" r="24" fill="${col}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/><ellipse cx="22" cy="20" rx="7" ry="3.5" fill="rgba(255,255,255,.65)"/></svg>`;

function heladeria(d,n,holder,msg){
  const GUESTS=[
    {e:'🐻',n:'Osito',vip:false,sc:1,sy:false,pat:50,say:'Hola! Me preparas uno rico?'},
    {e:'🐰',n:'Conejita',vip:false,sc:1,sy:false,pat:48,say:'Qué antojo de algo dulce ✨'},
    {e:'🐱',n:'Gatito',vip:false,sc:2,sy:true,pat:54,say:'Con salsa porfa, que quede bonito'},
    {e:'🐸',n:'Keroppi',vip:true,sc:2,sy:true,pat:52,say:'Cliente VIP 🐸 doy doble propina!'},
    {e:'🦊',n:'Zorro',vip:false,sc:2,sy:true,pat:48,say:'A ver si me lo haces en orden 👀'},
    {e:'🐼',n:'Pandita',vip:false,sc:3,sy:true,pat:58,say:'Hoy traigo hambre: torre de 3 bolas!'},
    {e:'🦄',n:'Unicornio',vip:true,sc:3,sy:true,pat:54,say:'Pedido mágico VIP de 3 bolas ✨'},
    {e:'🐞',n:'Piojo',vip:true,sc:3,sy:true,pat:60,say:'Lo de siempre amor ❤'}
  ];
  const TOTAL=GUESTS.length, SPR=14;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const mkOrder=g=>({
    c:pick(HEL.cont)[0],
    s:HEL.sab.map(x=>x[0]).sort(()=>Math.random()-.5).slice(0,g.sc),
    sy:g.sy?pick(HEL.syr)[0]:null,
    t:pick(HEL.top)[0]
  });
  let sfxOn=true, sfxCtx=null;
  const playSfx=(kind)=>{
    if(!sfxOn) return;
    try{
      const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
      if(!sfxCtx) sfxCtx=new AC(); if(sfxCtx.state==='suspended') sfxCtx.resume();
      const now=sfxCtx.currentTime;
      const tone=(f1,f2,dur,type,gain,delay=0)=>{
        const o=sfxCtx.createOscillator(), g=sfxCtx.createGain();
        o.type=type||'sine'; o.frequency.setValueAtTime(f1,now+delay);
        if(f2) o.frequency.exponentialRampToValueAtTime(f2,now+delay+dur);
        g.gain.setValueAtTime(gain||.1,now+delay); g.gain.exponentialRampToValueAtTime(.001,now+delay+dur);
        o.connect(g); g.connect(sfxCtx.destination); o.start(now+delay); o.stop(now+delay+dur+.02);
      };
      if(kind==='plop') tone(320,560,.12,'sine',.12);
      else if(kind==='tick') tone(740,980,.06,'triangle',.06);
      else if(kind==='drop') tone(260,110,.22,'sawtooth',.07);
      else if(kind==='good'){ tone(523,0,.14,'sine',.12,0); tone(659,0,.14,'sine',.12,.1); tone(784,0,.22,'sine',.13,.2); }
      else if(kind==='bad'){ tone(260,180,.18,'triangle',.1,0); tone(190,130,.24,'triangle',.1,.16); }
    }catch(_){}
  };

  msg.parentNode.insertBefore(holder,msg.nextSibling);
  holder.innerHTML=`<div class="hel"><div class="hres"><h3>🍦 La Heladería de mi niña</h3><p style="margin:4px 0 10px">8 clientes, clientes VIP, salsas, crema batida, torres de 3 bolas y sistema de combos.<br>🏆 Mejor puntaje: <b>${store.get('hbest',0)}</b></p><button class="obtn" id="hopen">Abrir la heladería 🍨</button></div></div>`;
  let root=null,iv=null;
  const closeG=()=>{ clearInterval(iv); document.querySelectorAll('.hfall,.hfloat,.hghost').forEach(e=>e.remove()); if(root){ root.remove(); root=null; } if(sfxCtx){ try{sfxCtx.close();}catch(_){} sfxCtx=null; } };
  const prev=modalCleanup; modalCleanup=()=>{ closeG(); if(prev) prev(); };
  $('#hopen').onclick=()=>{ closeG(); root=document.createElement('div'); root.id='helg'; document.body.appendChild(root); intro(); };

  const wire=()=>{
    const x=$('#hgx'); if(x) x.onclick=()=>{ closeG(); const b=holder.querySelector('b'); if(b) b.textContent=store.get('hbest',0); };
    const sn=$('#hgsnd'); if(sn) sn.onclick=()=>{ sfxOn=!sfxOn; sn.textContent=sfxOn?'🔊':'🔇'; };
  };
  function intro(){
    root.innerHTML=`<div class="hg-intro"><button class="hg-x" id="hgx" style="position:absolute;top:26px;right:12px">✕</button>
    <h2>🍦 La Heladería</h2>
    <div class="hg-intro-card"><ul>
      <li>🍨 <b>Bases:</b> arrastra (o toca) el cono, vaso o tazón.</li>
      <li>🥄 <b>Bolas (hasta 3):</b> suéltalas sobre el helado en el <b>mismo orden</b> para bono extra.</li>
      <li>🍯 <b>Salsas:</b> mantén la botellita sobre la bola hasta llenar el glaseado.</li>
      <li>🍦 <b>Crema / 🌈 Chispas:</b> pásalas de lado a lado arriba del helado.</li>
      <li>🍒 <b>Cereza</b> en la punta · 🍪 <b>Galleta</b> clavada · 🔥 <b>Malvavisco</b> dorado en el soplete.</li>
      <li>👑 <b>VIP y Combos:</b> encadena perfectos para multiplicar propinas!</li>
    </ul></div>
    <button class="obtn" id="hgstart">¡Abrir la heladería!</button></div>`;
    wire(); $('#hgstart').onclick=start;
  }
  function start(){
    let i=0,tips=0,combo=0,maxCombo=0,perfects=0,best=store.get('hbest',0);
    const run=()=>{
      const g=GUESTS[i], o=mkOrder(g), cur={c:null,s:[],sy:null,t:null,sp:[],gx:0,tilt:0,tc:null,fresh:null};
      let pat=1,locked=false,tab='c',nextT=null;
      const ticketParts=[
        helName(HEL.cont,o.c).replace(/^\S+\s/,''),
        o.s.map(f=>helName(HEL.sab,f)).join(' → '),
        o.sy?('Salsa '+helName(HEL.syr,o.sy)):null,
        helName(HEL.top,o.t)+(o.t==='malvavisco'?' dorado':'')
      ].filter(Boolean).join(' · ');
      root.innerHTML=`<div class="hg-col">
        <div class="hg-top">
          <button class="hg-x" id="hgx">✕</button>
          <div class="hg-stats">
            <span class="hg-pill">👥 <b>${i+1}</b>/${TOTAL}</span>
            <span class="hg-pill">💰 <b id="hgtips">${tips}</b></span>
            ${combo>1?`<span class="hg-pill combo">🔥 x${combo}</span>`:''}
            <span class="hg-pill">🏆 ${best}</span>
          </div>
          <button class="hg-x" id="hgsnd" aria-label="Sonido">${sfxOn?'🔊':'🔇'}</button>
        </div>
        <div class="hg-cust">
          <div class="hg-av bob ${g.vip?'vip':''}" id="hg-av">${g.vip?'<span class="vip-b">VIP x2</span>':''}<div class="hg-face" id="hg-face">${g.e}</div></div>
          <div class="hg-bubble">
            <div class="tk"><b>${g.n}</b>: ${g.say}<br><span style="font-size:.78rem">${ticketParts}</span>
              <div class="hg-checks" id="hg-chks"></div>
              <div class="hg-patwrap"><i id="hpf"></i></div>
            </div>
            <div class="mini">${helSVG(o,54)}</div>
          </div>
        </div>
        <div id="hg-stagewrap">
          <div id="hg-hint"></div>
          <div id="hg-stage"><svg viewBox="0 0 200 270"><g id="hg-s"></g><g id="hg-t"></g></svg></div>
          <div id="hg-pour"><small id="hg-plbl">🍯 Vertiendo…</small><div class="pb"><i id="hg-pbar"></i></div></div>
          <div id="hg-flame" style="opacity:0"><div class="flm">🔥</div><div id="hg-bar"><b></b><i></i></div><small>soplete</small></div>
        </div>
        <div class="hg-tray">
          <div class="hg-tabs">
            <button class="hg-tab" data-tab="c">🍨 Base</button>
            <button class="hg-tab" data-tab="s">🥄 Bolas</button>
            <button class="hg-tab" data-tab="y">🍯 Salsa</button>
            <button class="hg-tab" data-tab="t">🍒 Extra</button>
          </div>
          <div class="hg-shelf" id="hg-shelf"></div>
          <div class="hg-actions">
            <button class="pill" id="hundo">↩ Deshacer</button>
            <button class="pill" id="hclr">↺ Tirar</button>
            <button class="obtn" id="hserve">🍽️ Servir</button>
          </div>
        </div>
      </div>`;
      wire();
      const stage=$('#hg-stage'), svgS=$('#hg-s'), svgT=$('#hg-t'), hint=$('#hg-hint'), pourBox=$('#hg-pour'), pourBar=$('#hg-pbar'), pourLbl=$('#hg-plbl');
      const HINTS={
        c:'Arrastra o toca la base para empezar 🍨',
        s:`Arrastra las bolas sobre el helado 🥄 (pide ${o.s.length})`,
        y:o.sy?'Mantén la botellita sobre la bola para echar salsa 🍯':'Este cliente no pidió salsa 😉',
        t:'Cereza en punta · Chispas/Crema: frota arriba · Galleta: clávala · Malva: soplete 🔥'
      };
      const say2=t=>{ hint.textContent=t; hint.classList.remove('flash'); void hint.offsetWidth; hint.classList.add('flash'); };
      const updateChecks=()=>{
        const scMatch=cur.s.length===o.s.length && [...cur.s].sort().join()===[...o.s].sort().join();
        const ordMatch=cur.s.join()===o.s.join();
        const items=[
          ['Base', cur.c===o.c],
          [ordMatch?'Bolas (orden!)':'Bolas', scMatch],
          ...(o.sy?[['Salsa', cur.sy===o.sy]]:[]),
          ['Extra', cur.t===o.t]
        ];
        $('#hg-chks').innerHTML=items.map(([l,ok])=>`<span class="hg-chk ${ok?'ok':''}">${ok?'✓ ':'· '}${l}</span>`).join('');
      };
      const render=()=>{ svgS.innerHTML=helInner(cur,true); cur.fresh=null; updateChecks(); };
      const floatText=(x,y,t)=>{ const e=document.createElement('div'); e.className='hfloat'; e.style.left=x+'px'; e.style.top=y+'px'; e.textContent=t; root.appendChild(e); setTimeout(()=>e.remove(),1150); };
      const fall=(x,y,html,dx,dy,rot,dur)=>{ const e=document.createElement('div'); e.className='hfall'; e.style.cssText=`left:${x}px;top:${y}px;--dx:${dx}px;--dy:${dy}px;--rot:${rot}deg;${dur?'animation-duration:'+dur+'s':''}`; e.innerHTML=html; root.appendChild(e); setTimeout(()=>e.remove(),(dur||.9)*1000+80); };
      const shelf=()=>{
        const el=$('#hg-shelf'); el.classList.remove('cols4','cols5'); let h='';
        if(tab==='c'){ el.classList.add('cols4'); h=HEL.cont.map(c=>`<div class="hitem" data-k="c" data-v="${c[0]}">${helSVG({c:c[0]},42)}<span>${c[1].replace(/^\S+\s/,'')}</span></div>`).join(''); }
        if(tab==='s'){ h=HEL.sab.map(c=>`<div class="hitem" data-k="s" data-v="${c[0]}">${scoopBall(c[2],38)}<span>${c[1]}</span></div>`).join(''); }
        if(tab==='y'){ el.classList.add('cols4'); h=HEL.syr.map(c=>`<div class="hitem" data-k="y" data-v="${c[0]}">${syrIcon(c[2],34)}<span>${c[1]}</span></div>`).join(''); }
        if(tab==='t'){ el.classList.add('cols5'); h=HEL.top.map(c=>`<div class="hitem" data-k="t" data-v="${c[0]}">${topIcon(c[0],34)}<span>${c[1]}</span></div>`).join(''); }
        el.innerHTML=h; el.querySelectorAll('.hitem').forEach(bind);
        root.querySelectorAll('.hg-tab').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
        $('#hg-flame').style.opacity=tab==='t'?1:0; say2(HINTS[tab]);
      };
      root.querySelectorAll('.hg-tab').forEach(b=>b.onclick=()=>{ if(locked) return; tab=b.dataset.tab; shelf(); });

      const resetTop=()=>{ cur.t=null; cur.sp=[]; cur.gx=0; cur.tilt=0; cur.tc=null; };
      const addScoop=v=>{
        if(cur.s.length>=3){ say2('Máximo 3 bolas por torre 🍦'); return; }
        cur.s.push(v); cur.sy=null; resetTop(); cur.fresh=cur.s.length-1; playSfx('plop'); render();
        if(cur.s.length===o.s.length){ tab=o.sy?'y':'t'; shelf(); }
      };

      function bind(el){
        el.addEventListener('pointerdown',e=>{
          if(locked||(e.button&&e.button>0)) return;
          const k=el.dataset.k,v=el.dataset.v; const sx=e.clientX,sy=e.clientY;
          let ghost=null,moved=false,ended=false,prog=0,pos={x:sx,y:sy},lastX=sx,sprAcc=0,whipAcc=0,pending=0,inFlame=false,tv=null,pourIv=null,pourP=0;
          try{ el.setPointerCapture(e.pointerId); }catch(_){}
          const clearDrag=()=>{
            if(ended) return; ended=true;
            window.removeEventListener('pointermove',move); window.removeEventListener('pointerup',onUp); window.removeEventListener('pointercancel',onCan);
            clearInterval(tv); clearInterval(pourIv);
            stage.classList.remove('over'); svgT.innerHTML=''; $('#hg-flame').classList.remove('hot'); $('#hg-bar i').style.width='0';
            pourBox.classList.remove('on'); pourBar.style.width='0';
            if(ghost){ ghost.remove(); ghost=null; }
            document.querySelectorAll('.hghost').forEach(g=>g.remove());
          };
          const rect=()=>stage.getBoundingClientRect();
          const ctr=()=>({x:pos.x,y:pos.y-36});
          const toS=c=>{ const r=rect(); return {x:(c.x-r.left)*200/r.width,y:(c.y-r.top)*270/r.height}; };
          const toScr=(x,y)=>{ const r=rect(); return {x:r.left+x*r.width/200,y:r.top+y*r.height/270}; };
          const overStage=c=>{ const r=rect(),m=38; return c.x>r.left-m&&c.x<r.right+m&&c.y>r.top-m&&c.y<r.bottom+m; };
          const showTarget=()=>{
            const G=helGeom(cur);
            if(k==='s'&&cur.c) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.n?G.topY-10:G.rim-32}" rx="54" ry="26" fill="rgba(255,255,255,.35)" stroke="#e57fa0" stroke-width="3" stroke-dasharray="6 5"/>`;
            if(k==='y'&&cur.s.length) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.topY-34}" rx="56" ry="30" fill="rgba(255,255,255,.25)" stroke="${syrColor(v)}" stroke-width="3" stroke-dasharray="6 5"/>`;
            if(k==='t'&&v==='cereza'&&cur.s.length) svgT.innerHTML=`<circle class="pulse" cx="100" cy="${G.topY-5}" r="16" fill="none" stroke="#e57fa0" stroke-width="3" stroke-dasharray="5 4"/>`;
            if(k==='t'&&v==='galleta'&&cur.s.length) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.topY+8}" rx="44" ry="15" fill="rgba(255,255,255,.3)" stroke="#e57fa0" stroke-width="3" stroke-dasharray="6 5"/>`;
            if(k==='t'&&(v==='chispas'||v==='crema')&&cur.s.length) svgT.innerHTML=`<ellipse class="pulse" cx="100" cy="${G.topY-32}" rx="68" ry="36" fill="none" stroke="#e57fa0" stroke-width="3" stroke-dasharray="6 5"/>`;
          };
          const spawnSprinkle=()=>{
            const G=helGeom(cur); const a=Math.PI*(1.12+Math.random()*.76); const lx=100+Math.cos(a)*G.r*.88, ly=G.cy+Math.sin(a)*G.r*.88;
            const sc=['#e57fa0','#7fb593','#e8a23e','#8fa8e8','#d93a5f','#b69be8'][Math.floor(Math.random()*6)];
            const from=ctr(), to=toScr(lx,ly); pending++; playSfx('tick');
            fall(from.x+(Math.random()*18-9),from.y+14,`<div style="width:9px;height:4px;border-radius:3px;background:${sc}"></div>`,to.x-from.x,to.y-from.y-14,Math.random()*360|0,.45);
            setTimeout(()=>{ if(!root) return; pending--; cur.sp.push({x:lx,y:ly,a:Math.random()*180|0,c:sc}); if(cur.sp.length>=SPR&&cur.t!=='chispas'){ cur.t='chispas'; cur.fresh=null; playSfx('plop'); floatText(to.x,to.y-30,'¡Listo! 🌈'); } render(); },440);
          };
          const mk=()=>{
            ghost=document.createElement('div'); ghost.className='hghost';
            ghost.innerHTML=k==='c'?helSVG({c:v},76):k==='s'?scoopBall(helColor(v),54):k==='y'?syrIcon(syrColor(v),48):topIcon(v,50);
            if(v==='chispas'||k==='y') ghost.style.setProperty('--rot',k==='y'?'-140deg':'-40deg');
            root.appendChild(ghost); showTarget();
            if(k==='y'&&cur.s.length){
              pourIv=setInterval(()=>{
                if(!ghost||!root||ended) return;
                const c=ctr(), s=toS(c), G=helGeom(cur);
                const onTop=Math.abs(s.x-100)<64 && s.y<G.topY+24 && s.y>G.topY-120;
                pourBox.classList.toggle('on', onTop && cur.sy!==v);
                if(onTop && cur.sy!==v){
                  pourP+=0.08; pourLbl.textContent='🍯 Vertiendo…'; pourBar.style.width=Math.min(100,pourP*100)+'%';
                  const to=toScr(100+(Math.random()*20-10),G.topY+4);
                  fall(c.x,c.y+16,`<div style="width:7px;height:11px;border-radius:50%;background:${syrColor(v)}"></div>`,to.x-c.x,to.y-c.y-16,0,.35);
                  if(Math.random()<.35) playSfx('tick');
                  if(pourP>=1){
                    cur.sy=v; cur.fresh='sy'; playSfx('plop'); render();
                    floatText(to.x,to.y-30,'¡Salsa lista! 🍯');
                    clearDrag(); tab='t'; shelf();
                  }
                }
              },65);
            }
            if(v==='malvavisco'){
              tv=setInterval(()=>{
                if(!ghost||ended) return;
                const f=$('#hg-flame').getBoundingClientRect(), c=ctr();
                inFlame=c.x>f.left-14&&c.x<f.right+14&&c.y>f.top-24&&c.y<f.bottom+14;
                if(inFlame) prog+=.05;
                const r=ghost.querySelector('rect'); if(r) r.setAttribute('fill',toastColor(prog));
                ghost.classList.toggle('hot',inFlame); $('#hg-flame').classList.toggle('hot',inFlame);
                $('#hg-bar i').style.width=Math.min(100,prog/2.4*100)+'%';
              },50);
            }
          };
          const move=ev=>{
            if(ended) return;
            pos={x:ev.clientX,y:ev.clientY};
            if(!moved&&Math.hypot(pos.x-sx,pos.y-sy)>6){ moved=true; mk(); }
            if(!moved||!ghost) return; ev.preventDefault();
            const c=ctr(); ghost.style.left=c.x+'px'; ghost.style.top=c.y+'px';
            stage.classList.toggle('over',overStage(c)&&(k==='c'||(k==='s'&&cur.c)||cur.s.length>0));
            if(k==='t'&&cur.s.length){
              const s=toS(c), G=helGeom(cur);
              if(v==='chispas'&&cur.t!=='chispas'&&Math.abs(s.x-100)<76&&s.y<G.topY+14&&s.y>G.topY-135){
                sprAcc+=Math.abs(pos.x-lastX); while(sprAcc>=12&&cur.sp.length+pending<SPR){ sprAcc-=12; spawnSprinkle(); }
              }
              if(v==='crema'&&cur.t!=='crema'&&Math.abs(s.x-100)<72&&s.y<G.topY+24&&s.y>G.topY-120){
                whipAcc+=Math.abs(pos.x-lastX);
                pourBox.classList.add('on'); pourLbl.textContent='🍦 Batiendo…'; pourBar.style.width=Math.min(100,whipAcc/1.7)+'%';
                if(whipAcc>=170){
                  cur.t='crema'; cur.sp=[]; cur.fresh='t'; playSfx('plop'); render();
                  const sc=toScr(100,G.topY-10); burst(sc.x,sc.y,14); floatText(sc.x,sc.y-28,'¡Cremita! 🍦');
                  clearDrag();
                }
              }
            }
            lastX=pos.x;
          };
          const finish=(ev,drop)=>{
            if(ended) return;
            clearDrag();
            if(!drop||!root) return;
            if(!moved){
              if(k==='c'){ cur.c=v; playSfx('plop'); render(); tab='s'; shelf(); }
              else if(k==='s'){ if(!cur.c) say2('Primero la base 🍨'); else addScoop(v); }
              else say2('Arrástralo sobre el helado 👆');
              return;
            }
            const c=ctr(), over=overStage(c), s=toS(c), G=helGeom(cur), sc=toScr(s.x,s.y);
            if(!over) return;
            if(k==='c'){ cur.c=v; cur.fresh=null; playSfx('plop'); render(); stage.animate([{transform:'translateY(-14px)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.3,1.6,.5,1)'}); tab='s'; shelf(); return; }
            if(k==='s'){
              if(!cur.c){ say2('Primero la base 🍨'); playSfx('drop'); fall(c.x,c.y,scoopBall(helColor(v),54),0,320,40); return; }
              if(Math.abs(s.x-100)<=56&&s.y<G.rim+14){ addScoop(v); return; }
              const sg=s.x>=100?1:-1; playSfx('drop'); fall(c.x,c.y,scoopBall(helColor(v),54),sg*40,360,sg*200); floatText(c.x,c.y-30,'¡Plaf! 😅'); return;
            }
            if(!cur.s.length){ say2('Primero pon las bolas 🥄'); return; }
            if(k==='y'){ if(cur.sy!==v) say2('Mantén la botellita arriba del helado hasta que se llene 🍯'); return; }
            if(v==='cereza'){
              if(Math.abs(s.x-100)<=18&&Math.abs(s.y-(G.topY-5))<=24){ cur.t='cereza'; cur.sp=[]; cur.fresh='t'; playSfx('plop'); render(); burst(sc.x,sc.y,14); floatText(sc.x,sc.y-30,'¡Justo! 🍒'); }
              else { const sg=s.x>=100?1:-1; playSfx('drop'); fall(c.x,c.y,topIcon('cereza',40),sg*110,360,sg*420); floatText(c.x,c.y-30,'¡Se cayó! 🍒'); say2('La cereza va justo en la punta ✨'); }
              return;
            }
            if(v==='galleta'){
              if(Math.abs(s.x-100)<=48&&s.y>G.topY-90&&s.y<G.topY+36){ cur.t='galleta'; cur.sp=[]; cur.gx=Math.round((s.x-100)*.55); cur.tilt=Math.max(-28,Math.min(28,Math.round((s.x-100)*.7))); cur.fresh='t'; playSfx('plop'); render(); burst(sc.x,sc.y,10); floatText(sc.x,sc.y-30,'¡Clavada! 🍪'); }
              else { const sg=s.x>=100?1:-1; playSfx('drop'); fall(c.x,c.y,topIcon('galleta',40),sg*90,340,sg*260); say2('Suéltala sobre el helado 🍪'); }
              return;
            }
            if(v==='malvavisco'){
              if(!(Math.abs(s.x-100)<=62&&s.y>G.topY-90&&s.y<G.topY+36)) return;
              if(prog>=.9&&prog<=1.8){ cur.t='malvavisco'; cur.sp=[]; cur.tc=toastColor(prog); cur.fresh='t'; playSfx('plop'); render(); burst(sc.x,sc.y,12); floatText(sc.x,sc.y-30,'¡Dorado! 🔥'); }
              else if(prog>1.8){ playSfx('drop'); fall(c.x,c.y,topIcon('malvavisco',44).replace('#fff',toastColor(prog)),0,300,60); floatText(c.x,c.y-30,'¡Se quemó! 💨'); say2('Muy quemado… sácalo antes del soplete'); }
              else say2('Está crudo: mantenlo en el soplete 🔥 hasta la zona dorada');
              return;
            }
          };
          const onUp=ev=>finish(ev,true), onCan=ev=>finish(ev,false);
          window.addEventListener('pointermove',move,{passive:false}); window.addEventListener('pointerup',onUp); window.addEventListener('pointercancel',onCan);
        });
      }
      shelf(); render();
      $('#hundo').onclick=()=>{
        if(locked) return;
        if(cur.t||cur.sp.length){ resetTop(); }
        else if(cur.sy){ cur.sy=null; }
        else if(cur.s.length){ cur.s.pop(); }
        else if(cur.c){ cur.c=null; }
        playSfx('tick'); render();
      };
      $('#hclr').onclick=()=>{ if(locked) return; cur.c=null; cur.s=[]; cur.sy=null; resetTop(); playSfx('drop'); render(); tab='c'; shelf(); };
      const advance=()=>{ clearTimeout(nextT); i++; if(i>=TOTAL) end(); else run(); };
      const showCard=(title,rows,gain,face)=>{
        locked=true; clearInterval(iv); tips+=gain;
        $('#hg-face').textContent=face; $('#hg-av').classList.remove('bob'); $('#hgtips').textContent=tips;
        const sc=document.createElement('div'); sc.className='hg-scorecard';
        sc.innerHTML=`<h3>${title}</h3><div class="hg-sc-grid">${rows.map(([k,v,ok])=>`<div class="hg-sc-row ${ok?'ok':'bad'}"><span>${k}</span><span>${v}</span></div>`).join('')}</div><div class="hg-sc-tot">+${gain} 💰</div><button class="pill" id="hgnext">Siguiente →</button>`;
        $('#hg-stagewrap').appendChild(sc);
        $('#hgnext').onclick=advance;
        nextT=setTimeout(advance,2200);
      };
      $('#hserve').onclick=()=>{
        if(locked) return;
        if(!cur.c||!cur.s.length||!cur.t){ say2('Al pedido le faltan cosas 👀'); return; }
        const okC=cur.c===o.c;
        const okS=cur.s.length===o.s.length && [...cur.s].sort().join()===[...o.s].sort().join();
        const okOrd=cur.s.join()===o.s.join();
        const okSy=o.sy?(cur.sy===o.sy):(!cur.sy);
        const okT=cur.t===o.t;
        const perfect=okC&&okS&&okSy&&okT;
        let gain=(okC?4:0)+(okS?6:0)+(okOrd?4:0)+(o.sy?(okSy?5:0):(okSy?2:0))+(okT?6:0)+(perfect?Math.round(pat*6):0);
        if(perfect){ combo++; maxCombo=Math.max(maxCombo,combo); perfects++; if(combo>1) gain+=combo*3; }
        else combo=0;
        if(g.vip) gain*=2;
        const rows=[
          ['Base', okC?'✓':'✗', okC],
          [okOrd?'Bolas (orden)':'Bolas', okS?'✓':'✗', okS],
          ...(o.sy?[['Salsa', okSy?'✓':'✗', okSy]]:[]),
          ['Topping', okT?'✓':'✗', okT]
        ];
        if(g.vip) rows.push(['VIP', 'x2 👑', true]);
        if(perfect&&combo>1) rows.push(['Racha', '🔥 x'+combo, true]);
        if(perfect){
          playSfx('good'); const r=stage.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/3,44);
          showCard(i===TOTAL-1?'¡Me encantó amor! ❤':'¡Pedido perfecto! ✨',rows,gain,'😍');
        } else if(gain>=12){
          playSfx('plop'); showCard(i===TOTAL-1?'Chueco pero rico xd':'Casi perfecto 🙂',rows,gain,'🙂');
        } else {
          playSfx('bad'); showCard('¿Qué me diste? 😭',rows,gain,'😭');
        }
      };
      clearInterval(iv);
      iv=setInterval(()=>{
        if(locked) return;
        pat-=0.1/g.pat; const f=$('#hpf'); if(f) f.style.width=Math.max(0,pat*100)+'%';
        if(pat<=0){ combo=0; playSfx('bad'); showCard('Se fue sin helado 😢',[['Paciencia','0%',false]],0,'😢'); }
      },100);
    };
    const end=()=>{
      clearInterval(iv); const nb=tips>best; if(nb){ best=tips; store.set('hbest',best); }
      const first=!store.get('hplayed',false);
      if(!preview){ store.set('hplayed',true); if(first||nb) notifyPiojo('🍦 Jugó la heladería','Hizo '+tips+' 💰 ('+perfects+'/'+TOTAL+' perfectos, racha x'+maxCombo+')'+(nb?' ¡Nuevo récord!':'')); }
      const rank=tips>=260?'👑 Leyenda Suprema':tips>=190?'🌟 Reina de la Heladería':tips>=120?'🍨 Maestra del Cono':'🍦 Aprendiz Heladera';
      const star=tips>=220?'⭐⭐⭐':tips>=130?'⭐⭐':'⭐';
      const line=tips>=220?'Te pasaste amor, deberías abrir tu heladería de verdad 😍':tips>=130?'Súper bien bonita, Piojo se comió su torre de 3 bolas feliz ❤':'Piojo se comió el helado aunque quedó medio chueco, por amor xd';
      root.innerHTML=`<div class="hg-end"><button class="hg-x" id="hgx" style="position:absolute;top:26px;right:12px">✕</button>
        <h2>Fin del turno</h2>
        <div class="hg-rank">${rank}</div>
        <div class="big">${tips} 💰</div>
        <div style="font-size:1.8rem">${star}</div>
        <div class="hg-end-stats"><span>✨ Perfectos: ${perfects}/${TOTAL}</span><span>🔥 Mejor racha: x${maxCombo}</span><span>🏆 Récord: ${best}</span></div>
        <p style="max-width:340px;margin:4px 0">${line}${nb?'<br><b>¡Nuevo récord!</b>':''}</p>
        <button class="obtn" id="hagain">Otro turno 🍨</button></div>`;
      wire(); $('#hagain').onclick=start; playSfx('good'); burst(innerWidth/2,innerHeight/2,55);
    };
    run();
  }
}

function plantSVG(st){
  const pot='<path d="M52,120 H118 L110,158 H60 Z" fill="#e59b7d" stroke="#b86b52" stroke-width="3"/><rect x="46" y="110" width="78" height="14" rx="5" fill="#f0b096" stroke="#b86b52" stroke-width="3"/><ellipse cx="85" cy="110" rx="32" ry="6" fill="#7c5442"/>';
  const drop=st>0&&st<4?'<path d="M126,28 Q134,42 126,48 Q118,42 126,28Z" fill="#89c9f5" stroke="#5aa5d8" stroke-width="1.5"/>':'';
  let g='';
  if(st===0) g='<ellipse cx="85" cy="106" rx="8" ry="5" fill="#9c7250"/><path d="M85,103 Q88,95 93,93" stroke="#7fb593" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if(st>=1) g+='<path d="M85,110 Q83,92 85,82" stroke="#6aa87e" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="75" cy="92" rx="11" ry="6" fill="#8fcaa6" stroke="#5e9670" stroke-width="2" transform="rotate(-25 75 92)"/><ellipse cx="95" cy="88" rx="11" ry="6" fill="#8fcaa6" stroke="#5e9670" stroke-width="2" transform="rotate(25 95 88)"/>';
  if(st>=2) g+='<path d="M85,84 Q88,66 85,54" stroke="#6aa87e" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="70" rx="13" ry="7" fill="#7fb593" stroke="#5e9670" stroke-width="2" transform="rotate(-22 72 70)"/><ellipse cx="98" cy="66" rx="13" ry="7" fill="#7fb593" stroke="#5e9670" stroke-width="2" transform="rotate(22 98 66)"/>';
  if(st===3) g+='<circle cx="85" cy="48" r="11" fill="#f6a6bf" stroke="#c9708f" stroke-width="2"/><path d="M77,52 Q85,40 93,52" fill="#8fcaa6"/>';
  if(st>=4) g+=flower(85,44,16,'#f9b6cb','#ffe38a')+'<text x="26" y="42" font-size="18">✨</text><text x="128" y="44" font-size="18">💗</text>';
  return `<svg class="plant-svg" viewBox="0 0 170 168" role="img" aria-label="Plantita">${g}${pot}${drop}</svg>`;
}

function unboxSVG(){
  return `<svg class="ub-svg" id="ubsvg" viewBox="0 0 180 165" role="img" aria-label="Regalo">
   <ellipse cx="90" cy="152" rx="64" ry="8" fill="#f9d8e2"/>
   <rect x="36" y="74" width="108" height="74" rx="12" fill="#f9c9d6" stroke="#e57fa0" stroke-width="2.5"/>
   <rect x="83" y="74" width="14" height="74" fill="#fff6e8"/>
   <g class="ub-lid">
     <rect x="30" y="56" width="120" height="22" rx="9" fill="#f4a9be" stroke="#e57fa0" stroke-width="2.5"/>
     <rect x="83" y="56" width="14" height="22" fill="#fff6e8"/>
   </g>
   <g class="ub-bow">
     <ellipse cx="70" cy="44" rx="22" ry="13" fill="#f08fb0" stroke="#c9708f" stroke-width="2.2" transform="rotate(-22 70 44)"/>
     <ellipse cx="110" cy="44" rx="22" ry="13" fill="#f08fb0" stroke="#c9708f" stroke-width="2.2" transform="rotate(22 110 44)"/>
     <circle cx="90" cy="50" r="9" fill="#fff6e8" stroke="#c9708f" stroke-width="2.2"/>
   </g></svg>`;
}

function setupInteractive(d,n){
  const ix=d.interactive; if(!ix) return;
  const msg=$('#mbody .msg'); if(!msg) return;
  const claimEl=$('#claimBtn'), audEl=$('#maud');
  const done=!preview && solvedList().includes(n);
  const fx=()=>{ const r=msg.getBoundingClientRect(); burst(r.left+r.width/2,r.top+30,26); };
  const holder=document.createElement('div'); holder.className='ix';
  const hideGate=()=>{ msg.hidden=true; if(claimEl) claimEl.hidden=true; if(audEl) audEl.hidden=true; };
  const reveal=(what)=>{ msg.hidden=false; msg.classList.add('reveal'); if(claimEl){ claimEl.hidden=false; claimEl.classList.add('reveal'); } if(audEl){ audEl.hidden=false; audEl.classList.add('reveal'); } markSolved(n,d,what); fx(); };

  if(ix.kind==='game'){ heladeria(d,n,holder,msg); return; }

  if(ix.kind==='unbox'){
    if(done) return;
    hideGate();
    const rules=ix.rules||[];
    let stage=0;
    holder.innerHTML=`<div class="ub-box" id="ubbox"><p class="ixq" id="ubq">${esc(ix.intro||'Tu primer regalo de diciembre está listo ✨')}</p>${unboxSVG()}<button class="obtn" id="ubbtn">🎀 Desatar el moño</button></div>`;
    msg.parentNode.insertBefore(holder,msg);
    const box=$('#ubbox'), btn=$('#ubbtn'), q=$('#ubq');
    const showContract=()=>{
      box.innerHTML=`<p class="ixq" style="margin-bottom:4px">${esc(ix.contractTitle||'📜 Reglas oficiales de diciembre')}</p><p style="margin:0 0 6px;font-size:.88rem;opacity:.8">Marca las 3 para activar tu calendario:</p><div class="ct-list">${rules.map((r,i)=>`<label class="ct-item"><input type="checkbox" data-i="${i}"><span>${esc(r)}</span></label>`).join('')}</div><button class="obtn" id="ctsign" disabled>${esc(ix.signButton||'✍️ Firmar y empezar diciembre')}</button>`;
      const cbs=[...box.querySelectorAll('input[type=checkbox]')], sign=$('#ctsign');
      cbs.forEach(cb=>cb.onchange=()=>{
        cb.closest('.ct-item').classList.toggle('on',cb.checked);
        sign.disabled=!cbs.every(x=>x.checked);
      });
      sign.onclick=()=>{
        box.innerHTML=`<div class="stamp" style="margin:0">✔ CONTRATO FIRMADO · DICIEMBRE ACTIVADO</div>`;
        if(!preview) notifyPiojo('📜 Firmó el contrato del Día 1','Abrió el regalo y aceptó las reglas de diciembre 🎄','high');
        reveal('Abrió el regalo y firmó el contrato');
      };
    };
    btn.onclick=()=>{
      const sv=$('#ubsvg'), r=btn.getBoundingClientRect();
      if(stage===0){
        stage=1; box.classList.add('untied'); sv.classList.add('wiggle');
        q.textContent='Ya casi… ahora levanta la tapa 👀'; btn.textContent='🎁 Levantar la tapa';
        burst(r.left+r.width/2,r.top-40,18);
      } else {
        stage=2; box.classList.add('opened'); btn.disabled=true;
        burst(r.left+r.width/2,r.top-50,36);
        setTimeout(showContract,500);
      }
    };
    return;
  }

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
    hideGate();
    holder.innerHTML=`<p class="ixq">${esc(ix.q)}</p><div class="ixopts">${ix.options.map((o,i)=>`<button class="ixopt" data-i="${i}">${esc(o)}</button>`).join('')}</div><p class="ixmsg" id="ixm"></p>`;
    msg.parentNode.insertBefore(holder,msg);
    const bad=ix.wrong||['Mmm no 😏','Casi bonita… pero no','Te estoy viendo y me río xd','Intenta otra vez mor'];
    let k=0;
    holder.querySelectorAll('.ixopt').forEach(b=>b.onclick=()=>{
      if(+b.dataset.i===ix.answer){ b.classList.add('good'); holder.querySelectorAll('.ixopt').forEach(x=>x.disabled=true);
        $('#ixm').textContent=ix.right||'Sí! Te lo sabes todo ❤'; setTimeout(()=>{ holder.remove(); reveal('Resolvió el quiz'); },900); }
      else { b.classList.add('bad'); b.disabled=true; $('#ixm').textContent=bad[k++%bad.length]; }
    });
    return;
  }

  if(ix.kind==='word'){
    if(done) return;
    hideGate();
    holder.innerHTML=`<p class="ixq">${esc(ix.hint)}</p><div class="ixrow"><input class="ixin" id="ixw" autocomplete="off" placeholder="${esc(ix.placeholder||'escribe la palabra…')}"><button class="obtn" id="ixgo">Abrir 🔓</button></div><p class="ixmsg" id="ixm"></p><div class="ixrow" id="ixextra"></div>`;
    msg.parentNode.insertBefore(holder,msg);
    const answers=(Array.isArray(ix.answer)?ix.answer:[ix.answer]).map(norm); let fails=0,asked=false;
    const go=()=>{
      const v=norm($('#ixw').value); if(!v) return;
      if(answers.includes(v)){ holder.remove(); reveal('Abrió el cofre'); return; }
      fails++; $('#ixw').classList.remove('reveal'); void $('#ixw').offsetWidth;
      $('#ixm').textContent = (fails>=3 && ix.hint2) ? 'Otra pista: '+ix.hint2 : ['Nop 😌','Mmm esa no','Me estoy aguantando la risa…'][fails%3];
      if(fails>=5 && !asked){ $('#ixextra').innerHTML='<button class="pill" id="ixask">🆘 Pedirle pista a Piojo</button>';
        $('#ixask').onclick=()=>{ asked=true; $('#ixextra').innerHTML='<span class="ixmsg">Pista enviada 💌</span>';
          if(!preview) notifyPiojo('🆘 Pidió una pista','Día '+n+': "'+d.title+'". Lleva '+fails+' intentos.','high'); }; }
    };
    $('#ixgo').onclick=go; $('#ixw').addEventListener('keydown',e=>{ if(e.key==='Enter') go(); });
    return;
  }

  if(ix.kind==='chat'){
    const lines=ix.lines||[];
    if(ix.revealMessage && !done) hideGate();
    holder.innerHTML=`<div class="wa"><div class="wa-top"><span>${esc(ix.contact||'🌸 Niña ♥️')}</span><small>${esc(ix.header||'')}</small></div><div class="wa-body" id="wab"></div><div class="wa-foot" id="waf"><button class="obtn" id="wanext">Siguiente mensaje 💬</button><button class="pill" id="waall">Ver todo</button></div></div>`;
    msg.parentNode.insertBefore(holder,msg);
    const body=$('#wab'), foot=$('#waf');
    let idx=0;
    const pushOne=()=>{
      if(idx>=lines.length) return;
      const l=lines[idx++];
      const el=document.createElement('div'); el.className='wa-msg '+(l.who==='me'?'me':'her');
      el.innerHTML=`${esc(l.text)}${l.time?`<span class="wt">${esc(l.time)}</span>`:''}`;
      body.appendChild(el); body.scrollTop=body.scrollHeight;
      if(idx>=lines.length){
        foot.innerHTML='<span class="ixmsg" style="margin:0">Fin del recuerdo 💬</span>';
        if(ix.revealMessage && msg.hidden) reveal('Vio el replay del chat');
        else markSolved(n,d,'Vio el replay del chat');
      }
    };
    if(done){ lines.forEach(()=>pushOne()); }
    else { pushOne(); }
    const nx=$('#wanext'), al=$('#waall');
    if(nx) nx.onclick=pushOne;
    if(al) al.onclick=()=>{ while(idx<lines.length) pushOne(); };
    return;
  }

  if(ix.kind==='amber'){
    if(done) return;
    hideGate();
    holder.innerHTML=`<div class="amber" id="ambBox"><h3>${esc(ix.title||'🚨 ALERTA AMBER')}</h3><p style="margin:0;font-size:.92rem">${esc(ix.subtitle||'')}</p><div class="amber-logs">${(ix.logs||[]).map(l=>`<div>${esc(l)}</div>`).join('')}</div><button class="obtn" id="ambBtn">${esc(ix.button||'Sí estoy viva ✋')}</button></div>`;
    msg.parentNode.insertBefore(holder,msg);
    $('#ambBtn').onclick=()=>{
      const box=$('#ambBox'); box.classList.add('safe');
      box.innerHTML=`<h3>✅ Alerta desactivada</h3><p style="margin:4px 0 0;font-weight:600">${esc(ix.doneText||'Ya puedo respirar tranquilo 😌')}</p>`;
      reveal('Desactivó la Alerta Amber');
    };
    return;
  }

  if(ix.kind==='meter'){
    if(done) return;
    hideGate();
    const target=ix.target||10, base=ix.base||'Quiero estar contig';
    let count=1;
    holder.innerHTML=`<p class="ixq">${esc(ix.q||'Toca para llenar cuánto quiero estar contigo')}</p><div class="meter-box" id="mbox"><div class="meter-txt" id="mtxt">${esc(base)}oo</div><div class="meter-bar"><i id="mfill"></i></div><div class="meter-pct" id="mpct">10%</div><button class="obtn" id="mbtn">${esc(ix.button||'💗 Más')}</button></div>`;
    msg.parentNode.insertBefore(holder,msg);
    const txt=$('#mtxt'), fillEl=$('#mfill'), pct=$('#mpct'), box=$('#mbox'), btn=$('#mbtn');
    const step=()=>{
      count++;
      const os=Math.min(140, Math.round(Math.pow(count,1.75)));
      txt.textContent=base+'o'.repeat(os);
      const p=Math.min(100, Math.round((count/target)*100));
      fillEl.style.width=p+'%';
      const r=btn.getBoundingClientRect(); burst(r.left+r.width/2,r.top,8);
      if(count<target){ pct.textContent=p+'%'; }
      else {
        pct.textContent=ix.doneText||'∞% (se rompió el medidor ❤)';
        box.classList.add('overflow'); btn.disabled=true; btn.textContent='∞ ❤';
        setTimeout(()=>reveal('Llenó la barra infinita'),650);
      }
    };
    btn.onclick=step;
    return;
  }

  if(ix.kind==='plant'){
    if(done) return;
    hideGate();
    const stages=ix.stages||['🌱 Semillita con sueño','🌿 Saliendo hojita','🪴 Agarrando color','🌷 Casi lista','🌸 ¡Plantita feliz!'];
    let st=0;
    holder.innerHTML=`<div class="plant-box"><p class="plant-quote">${esc(ix.quote||'“Soy una plantita, requiero atención” — tú, 10 de noviembre')}</p><div id="plsvg">${plantSVG(0)}</div><div class="plant-st" id="plst">${esc(stages[0])}</div><button class="obtn" id="plbtn">${esc(ix.button||'💧 Darle atención')} (0/${stages.length-1})</button></div>`;
    msg.parentNode.insertBefore(holder,msg);
    $('#plbtn').onclick=()=>{
      if(st>=stages.length-1) return;
      st++; $('#plsvg').innerHTML=plantSVG(st); $('#plst').textContent=stages[st];
      const b=$('#plbtn'); const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top,10);
      if(st<stages.length-1){ b.textContent=`${ix.button||'💧 Darle atención'} (${st}/${stages.length-1})`; }
      else { b.disabled=true; b.textContent='🌸 Floreció'; setTimeout(()=>reveal('Regó la plantita'),650); }
    };
    return;
  }

  if(ix.kind==='runaway'){
    if(done) return;
    hideGate();
    const taunts=ix.taunts||['Ese botón no sirve 😌','Ni lo intentes','Ya pícale al sí amor xd','No soy robot sin emociones :c'];
    let k=0, scale=1;
    holder.innerHTML=`<div class="run-box"><p class="ixq">${esc(ix.q||'Me amas?')}</p><div class="run-arena" id="rarena"><button class="obtn" id="ryes">${esc(ix.yes||'Sí ❤')}</button><button class="pill run-no" id="rno">${esc(ix.no||'No')}</button></div><p class="ixmsg" id="rmsg"></p></div>`;
    msg.parentNode.insertBefore(holder,msg);
    const arena=$('#rarena'), yes=$('#ryes'), no=$('#rno'), rmsg=$('#rmsg');
    const flee=(e)=>{
      if(e) e.preventDefault();
      no.classList.add('free');
      const x=18+Math.random()*64, y=22+Math.random()*56;
      no.style.left=x+'%'; no.style.top=y+'%';
      scale=Math.min(1.45, scale+0.09); yes.style.transform=`scale(${scale})`;
      rmsg.textContent=taunts[k++%taunts.length];
    };
    no.addEventListener('pointerdown',flee);
    no.addEventListener('pointerover',e=>{ if(e.pointerType==='mouse') flee(); });
    yes.onclick=()=>{
      rmsg.textContent=ix.right||'Yo sabía 😍';
      yes.disabled=true; no.hidden=true;
      setTimeout(()=>{ holder.remove(); reveal('Respondió que sí te ama'); },750);
    };
    return;
  }

  if(ix.kind==='fix'){
    if(done) return;
    hideGate();
    const steps=ix.steps||['🔌 Apagar y prender','👊 Darle un leve golpe','🧹 Limpiar caché'];
    const replies=ix.replies||['Sigue trabado…','Casi…','✅ ¡Listo! Ya jaló'];
    let i=0;
    holder.innerHTML=`<div class="fix-box" id="fbox"><div class="fix-err">${esc(ix.error||'⚠️ ERROR: Escáner congelado')}</div><div class="fix-log" id="flog">Elige una solución de ingeniero:</div><button class="obtn" id="fbtn">${esc(steps[0])}</button></div>`;
    msg.parentNode.insertBefore(holder,msg);
    $('#fbtn').onclick=()=>{
      const box=$('#fbox'), log=$('#flog'), btn=$('#fbtn');
      log.textContent=replies[i]||'';
      box.classList.remove('glitch'); void box.offsetWidth; box.classList.add('glitch');
      i++;
      if(i<steps.length){ btn.textContent=steps[i]; }
      else { box.classList.add('ok'); btn.disabled=true; btn.textContent='✅ Arreglado'; setTimeout(()=>reveal('Arregló el escáner'),700); }
    };
    return;
  }

  if(ix.kind==='picker'){
    const saved=store.get('pick_'+n, null);
    const wrap=document.createElement('div'); wrap.className='pk-box';
    const renderSent=(val)=>{
      wrap.innerHTML=`<div class="pk-sent">✔ ${esc(ix.sentTitle||'VALE ENVIADO')}${preview?' (vista previa)':''}<br><span style="font-weight:500">${esc(val)}</span></div>`;
    };
    if(saved && !preview){ renderSent(saved); msg.parentNode.insertBefore(wrap,msg.nextSibling); return; }
    const multi=!!ix.multi;
    const chips=(ix.options||[]).length?`<div class="pk-chips">${ix.options.map((o,i)=>`<button type="button" class="pk-chip" data-i="${i}">${esc(o)}</button>`).join('')}</div>`:'';
    const custom=ix.allowCustom?`<div class="ixrow"><input class="ixin" id="pkcustom" autocomplete="off" placeholder="${esc(ix.customPlaceholder||'O escribe aquí…')}"></div>`:'';
    wrap.innerHTML=`<p class="ixq" style="margin-bottom:4px">${esc(ix.title||'Elige tu opción')}</p>${chips}${custom}<div class="ixrow"><button class="claim" id="pksend">${esc(ix.button||'🎟️ Enviar mi elección')}</button></div><p class="ixmsg" id="pkm"></p>`;
    msg.parentNode.insertBefore(wrap,msg.nextSibling);
    const chosen=new Set();
    wrap.querySelectorAll('.pk-chip').forEach(b=>b.onclick=()=>{
      const idx=+b.dataset.i;
      if(multi){ if(chosen.has(idx)){ chosen.delete(idx); b.classList.remove('on'); } else { chosen.add(idx); b.classList.add('on'); } }
      else { chosen.clear(); wrap.querySelectorAll('.pk-chip').forEach(x=>x.classList.remove('on')); chosen.add(idx); b.classList.add('on'); }
    });
    $('#pksend').onclick=()=>{
      const parts=[...chosen].map(i=>ix.options[i]);
      const extra=$('#pkcustom')?$('#pkcustom').value.trim():'';
      if(extra) parts.push(extra);
      if(!parts.length){ $('#pkm').textContent=ix.emptyMsg||'Elige o escribe algo primero amor 😅'; return; }
      const summary=parts.join(' · ');
      if(!preview){
        store.set('pick_'+n, summary);
        const c=store.get('claimed',[]); if(!c.includes(n)){ c.push(n); store.set('claimed',c); }
        notifyPiojo('🎟️ '+(ix.notifyTitle||d.title), 'Día '+n+': '+summary, 'high');
      }
      renderSent(summary);
      const r=wrap.getBoundingClientRect(); burst(r.left+r.width/2,r.top+20,34);
    };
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

function renderMedia(m, d){
  const list=(d.images&&d.images.length)?d.images.map(im=>typeof im==='string'?{url:im,caption:''}:im):(d.imageUrl?[{url:d.imageUrl,caption:''}]:[]);
  if(!list.length){ m.innerHTML=art(d.type); return; }
  if(list.length===1){
    const im=new Image(); im.className='photo'; im.alt=list[0].caption||''; im.src=list[0].url;
    im.onerror=()=>{ m.innerHTML=art(d.type); }; m.appendChild(im);
    if(list[0].caption){ const p=document.createElement('p'); p.className='gal-cap'; p.textContent=list[0].caption; m.appendChild(p); }
    return;
  }
  let idx=0;
  m.innerHTML=`<div class="gal"><div class="gal-stage"><button class="gal-nav gal-prev" id="gp" aria-label="Anterior">‹</button><img class="photo" id="gimg" alt=""><button class="gal-nav gal-next" id="gn" aria-label="Siguiente">›</button></div><p class="gal-cap" id="gcap"></p><div class="gal-dots" id="gdots">${list.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div></div>`;
  const img=$('#gimg'), cap=$('#gcap'), dots=[...m.querySelectorAll('#gdots i')];
  const show=i=>{ idx=(i+list.length)%list.length; img.src=list[idx].url; cap.textContent=list[idx].caption||''; cap.hidden=!list[idx].caption; dots.forEach((el,k)=>el.classList.toggle('on',k===idx)); };
  img.onerror=()=>{ m.innerHTML=art(d.type); };
  $('#gp').onclick=()=>show(idx-1); $('#gn').onclick=()=>show(idx+1);
  dots.forEach(el=>el.onclick=()=>show(+el.dataset.i));
  show(0);
}

function openDay(n, ev){
  const d=CALENDAR_DAYS.find(x=>x.day===n); if(!d){ toast('Este día todavía se está preparando… vuelve en un ratito 💗'); return; }
  const opened=store.get('opened',[]);
  if(!preview && !opened.includes(n)){
    opened.push(n); store.set('opened',opened);
    notifyPiojo('🎄 Abrió el día '+n, 'Acaba de abrir el día '+n+': "'+d.title+'"');
  }
  const claimed=store.get('claimed',[]).includes(n);
  const skipClaim=d.interactive && d.interactive.kind==='picker' && d.interactive.replacesClaim;
  const coupon = (d.type==='coupon' && !skipClaim) ? (claimed?`<div class="stamp">✔ VALE RECLAMADO</div>`:`<button class="claim" id="claimBtn">🎟️ Reclamar vale</button>`) : '';
  const link = d.link ? `<p><a class="lnk" href="${esc(d.link.url)}" target="_blank" rel="noopener">${esc(d.link.text)}</a></p>` : '';
  const note = preview ? `<div class="pnote">📌 <b>Nota solo para Piojo:</b> ${esc(d.chatReference||'')}</div>` : '';
  showModal(`<span class="tag ${d.type}">${TYPE_LABEL[d.type]} · Día ${d.day}</span><h2>${esc(d.title)}</h2><div class="media" id="mmedia"></div><div class="msg">${msgHTML(d.message)}</div>${link}${coupon}${note}`);
  const m=$('#mmedia');
  renderMedia(m, d);
  if(d.audioUrl){
    const aw=document.createElement('div'); aw.id='maud';
    if(d.audioStyle==='love'){
      aw.className='love-aud';
      const fmt=t=>{if(!isFinite(t)||t<0)return'0:00';const s=Math.floor(t);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
      const LA_SVG={
        heart:(c='#ff7da8',hi='#ffd2e1')=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28s-11-6.8-11-15.2C5 8.5 8.4 5.5 12.1 5.5c2.2 0 3.4 1.2 3.9 2.3.5-1.1 1.7-2.3 3.9-2.3 3.7 0 7.1 3 7.1 7.3C27 21.2 16 28 16 28z" fill="${c}"/><path d="M9.8 10.6c.4-1.6 1.8-2.6 3.2-2.6" stroke="${hi}" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`,
        heartSoft:()=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27.2S6 20.8 6 13c0-3.8 3-6.6 6.4-6.6 1.9 0 3.1 1 3.6 2 .5-1 1.7-2 3.6-2C23 6.4 26 9.2 26 13c0 7.8-10 14.2-10 14.2z" fill="#ffc1d6" stroke="#ff7aa8" stroke-width="1.4"/></svg>`,
        flower:()=>`<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#ffc7db"><ellipse cx="16" cy="8.5" rx="4.2" ry="6"/><ellipse cx="16" cy="8.5" rx="4.2" ry="6" transform="rotate(72 16 16)"/><ellipse cx="16" cy="8.5" rx="4.2" ry="6" transform="rotate(144 16 16)"/><ellipse cx="16" cy="8.5" rx="4.2" ry="6" transform="rotate(216 16 16)"/><ellipse cx="16" cy="8.5" rx="4.2" ry="6" transform="rotate(288 16 16)"/></g><circle cx="16" cy="16" r="3.4" fill="#ffe08a"/></svg>`,
        sparkle:(c='#ffe8a3')=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3c.8 6.8 6.2 12.2 13 13-6.8.8-12.2 6.2-13 13-.8-6.8-6.2-12.2-13-13 6.8-.8 12.2-6.2 13-13z" fill="${c}"/></svg>`,
        note:()=>`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M13 22V9.5L25 6.5V19" stroke="#ff9bc0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="9.6" cy="22.8" rx="4.2" ry="3.2" transform="rotate(-18 9.6 22.8)" fill="#ff9bc0"/><ellipse cx="21.6" cy="19.8" rx="4.2" ry="3.2" transform="rotate(-18 21.6 19.8)" fill="#ff9bc0"/></svg>`,
        phones:()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="3" y="13" width="4" height="6" rx="2" fill="currentColor"/><rect x="17" y="13" width="4" height="6" rx="2" fill="currentColor"/></svg>`,
        moon:()=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M78 18A42 42 0 1 0 102 86 34 34 0 1 1 78 18z" fill="#ffe7b5" opacity=".78"/><path d="M90 26l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#fff4d6"/><path d="M104 54l1.4 4.2 4.2 1.4-4.2 1.4-1.4 4.2-1.4-4.2-4.2-1.4 4.2-1.4z" fill="#ffd2e1"/></svg>`,
        play:()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`,
        pause:()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.6" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.6" fill="currentColor"/></svg>`
      };
      const FLOAT_ART=[
        ()=>LA_SVG.heart('#ff78a5','#ffd9e6'),
        ()=>LA_SVG.heartSoft(),
        ()=>LA_SVG.flower(),
        ()=>LA_SVG.sparkle('#ffe8a3'),
        ()=>LA_SVG.sparkle('#ffd6e6'),
        ()=>LA_SVG.note()
      ];
      const lyr=Array.isArray(d.audioLyrics)?d.audioLyrics:[];
      const lyrHTML=lyr.length?`<div class="la-lyrics" aria-label="Letra"><div class="la-ltrack">${lyr.map((l,i)=>`<div class="la-line" data-i="${i}" data-t="${l.t}">${esc(l.txt)}</div>`).join('')}</div></div>`:'';
      aw.innerHTML=`<div class="la-hearts" aria-hidden="true"></div>
        <div class="la-badge">${LA_SVG.phones()}<span>Ponte audífonos bonita</span></div>
        <div class="la-top">
          <div class="la-disc"><span class="la-core">${LA_SVG.heart('#ef5689','#ffd6e4')}</span></div>
          <div class="la-meta">
            <div class="la-title">${esc(d.audioLabel||'Para ti')}</div>
            <div class="la-sub">${esc(d.audioSub||'Dale play bonita')}</div>
            <div class="la-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <button type="button" class="la-play" aria-label="Reproducir">${LA_SVG.play()}</button>
        </div>
        ${lyrHTML}
        <button type="button" class="la-expand">${LA_SVG.sparkle('#e05688')}<span>Ver en pantalla completa</span></button>
        <div class="la-prog">
          <span class="la-time" data-t="cur">0:00</span>
          <div class="la-bar" role="slider" aria-label="Progreso" tabindex="0"><div class="la-fill"></div><span class="la-knob">${LA_SVG.heart('#e44c7d','#ffd2e2')}</span></div>
          <span class="la-time" data-t="dur">0:00</span>
        </div>`;
      const a=document.createElement('audio'); a.preload='metadata'; a.src=d.audioUrl; a.style.display='none';
      aw.appendChild(a);
      const btn=aw.querySelector('.la-play'), fill=aw.querySelector('.la-fill'), bar=aw.querySelector('.la-bar'), knob=aw.querySelector('.la-knob');
      const expandBtn=aw.querySelector('.la-expand');
      const curEl=aw.querySelector('[data-t="cur"]'), durEl=aw.querySelector('[data-t="dur"]'), hearts=aw.querySelector('.la-hearts');
      const lBox=aw.querySelector('.la-lyrics'), lTrack=aw.querySelector('.la-ltrack'), lLines=[...aw.querySelectorAll('.la-line')];

      // Full-screen romantic cinema overlay (custom hand-drawn SVGs only, zero emojis)
      const cin=document.createElement('div');
      cin.className='la-cinema';
      cin.innerHTML=`
        <div class="lc-bg" aria-hidden="true">
          <div class="lc-aurora"></div>
          <div class="lc-orb lc-o1"></div><div class="lc-orb lc-o2"></div><div class="lc-orb lc-o3"></div>
          <div class="lc-halo"><span class="lc-r1"></span><span class="lc-r2"></span><span class="lc-r3"></span></div>
          <div class="lc-moon">${LA_SVG.moon()}</div>
          <div class="lc-stars"></div>
          <div class="lc-shoot"></div>
          <div class="lc-fx"></div>
        </div>
        <button type="button" class="lc-close" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
        <div class="lc-head">
          <div class="la-disc lc-disc"><span class="la-core">${LA_SVG.heart('#ef5689','#ffd6e4')}</span></div>
          <div>
            <div class="lc-title">${esc(d.audioLabel||'Para ti')}</div>
            <div class="lc-sub">${esc(d.audioSub||'Solo para ti, bonita')}</div>
          </div>
        </div>
        <div class="lc-stage" aria-live="polite">
          <div class="lc-beat">
            <div class="lc-slot lc-slot-a"></div>
            <div class="lc-slot lc-slot-b"></div>
          </div>
          <div class="lc-mv-next"></div>
        </div>
        <div class="lc-foot">
          <div class="lc-prog">
            <span class="lc-time" data-t="cur">0:00</span>
            <div class="lc-bar"><div class="lc-fill"></div><span class="lc-knob">${LA_SVG.heart('#ff78a8','#ffe0ec')}</span></div>
            <span class="lc-time" data-t="dur">0:00</span>
          </div>
          <div class="lc-ctrl">
            <div class="la-bars lc-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
            <button type="button" class="lc-play" aria-label="Reproducir">${LA_SVG.play()}</button>
            <div class="la-bars lc-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </div>`;
      const cStars=cin.querySelector('.lc-stars'), cFx=cin.querySelector('.lc-fx'), cShoot=cin.querySelector('.lc-shoot');
      const cHalo=cin.querySelector('.lc-halo'), cAurora=cin.querySelector('.lc-aurora');
      const cOrbs=[...cin.querySelectorAll('.lc-orb')];
      const isMob = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
      const starCount = isMob ? 26 : 44;
      for(let i=0;i<starCount;i++){
        const s=document.createElement('span');
        s.style.left=(Math.random()*100)+'%';
        s.style.top=(Math.random()*100)+'%';
        s.style.animationDelay=(Math.random()*4)+'s';
        s.style.animationDuration=(2.2+Math.random()*3.2)+'s';
        const sz=2+Math.random()*2.8;
        s.style.width=sz+'px'; s.style.height=sz+'px';
        cStars.appendChild(s);
      }
      let lastShoot=0;
      const shootStar=(bright=false)=>{
        if(!cShoot||!cin.classList.contains('open'))return;
        const st=document.createElement('span');
        st.className='lc-meteor'+(bright?' bright':'');
        st.style.left=(12+Math.random()*78)+'%';
        st.style.top=(4+Math.random()*42)+'%';
        st.style.setProperty('--len',(bright?190:120+Math.random()*65)+'px');
        st.style.animationDuration=(0.85+Math.random()*0.45)+'s';
        cShoot.appendChild(st);
        setTimeout(()=>st.remove(),1500);
      };
      const cStage=cin.querySelector('.lc-stage');
      const mvBeat=cin.querySelector('.lc-beat');
      const slotA=cin.querySelector('.lc-slot-a'), slotB=cin.querySelector('.lc-slot-b');
      const mvNext=cin.querySelector('.lc-mv-next');
      let frontSlot=slotA, backSlot=slotB;
      const cPlay=cin.querySelector('.lc-play'), cClose=cin.querySelector('.lc-close');
      const cFill=cin.querySelector('.lc-fill'), cKnob=cin.querySelector('.lc-knob'), cBar=cin.querySelector('.lc-bar');
      const cCur=cin.querySelector('[data-t="cur"]'), cDur=cin.querySelector('[data-t="dur"]');
      const cardBars=[...aw.querySelectorAll('.la-bars i')];
      const cinBarsL=[...cin.querySelectorAll('.lc-bars:first-child i')];
      const cinBarsR=[...cin.querySelectorAll('.lc-bars:last-child i')];
      const cDisc=cin.querySelector('.lc-disc');

      // Real-time audio-reactive soundwaves via Web Audio API
      let audioCtx=null, analyser=null, freqData=null, rafId=null;
      const initAudioViz=()=>{
        if(audioCtx)return;
        try{
          const AC=window.AudioContext||window.webkitAudioContext;
          if(!AC)return;
          audioCtx=new AC();
          const src=audioCtx.createMediaElementSource(a);
          analyser=audioCtx.createAnalyser();
          analyser.fftSize=64;
          analyser.smoothingTimeConstant=0.78;
          src.connect(analyser);
          analyser.connect(audioCtx.destination);
          freqData=new Uint8Array(analyser.frequencyBinCount);
          aw.classList.add('has-viz');
          cin.classList.add('has-viz');
        }catch(_){}
      };
      let lastVizTs=0;
      const tickViz=(ts)=>{
        if(a.paused||!analyser||!freqData){ rafId=null; return; }
        rafId=requestAnimationFrame(tickViz);
        if(ts - lastVizTs < (isMob ? 48 : 30)) return; // ~20fps mobile / ~33fps desktop = silky & cool battery
        lastVizTs=ts;
        analyser.getByteFrequencyData(freqData);
        const bins=[2,4,7,11,16];
        let sum=0;
        for(let i=0;i<5;i++){
          const v=freqData[bins[i]]/255;
          sum+=v;
          const sc=(0.28 + v*0.95).toFixed(3);
          if(cardBars[i]) cardBars[i].style.transform=`scaleY(${sc})`;
          if(cinBarsL[4-i]) cinBarsL[4-i].style.transform=`scaleY(${sc})`;
          if(cinBarsR[i]) cinBarsR[i].style.transform=`scaleY(${sc})`;
        }
        const avg=sum/5;
        const bass=(freqData[1]+freqData[2]+freqData[3])/(3*255);
        if(cHalo){
          const hs=(0.95+bass*0.20).toFixed(3);
          cHalo.style.transform=`translate3d(-50%,-50%,0) scale(${hs})`;
          cHalo.style.opacity=(0.28+avg*0.42).toFixed(2);
        }
        if(cAurora){
          cAurora.style.opacity=(0.35+avg*0.35).toFixed(2);
        }
        if(mvBeat){
          const pulse=(1 + Math.max(avg, bass)*0.11).toFixed(3);
          mvBeat.style.transform=`translate3d(0,0,0) scale(${pulse})`;
        }
        const now=performance.now();
        if(bass>0.64 && now-lastShoot>(isMob?2200:1600)){
          lastShoot=now;
          shootStar(bass>0.80);
        }
      };

      const positionTrack=(box,track,lines,idx,instant)=>{
        if(!box||!track||!lines[idx])return;
        const el=lines[idx];
        const y=Math.max(0, el.offsetTop - (box.clientHeight/2) + (el.clientHeight/2));
        if(instant){
          const prev=track.style.transition;
          track.style.transition='none';
          track.style.transform=`translate3d(0,${-y}px,0)`;
          track.offsetHeight;
          track.style.transition=prev||'';
        }else{
          track.style.transform=`translate3d(0,${-y}px,0)`;
        }
      };

      let activeIdx=-1, hTimer=null, cTimer=null, fired={};
      const pickArt=()=>FLOAT_ART[Math.floor(Math.random()*FLOAT_ART.length)]();
      const burst=(count)=>{
        const n=isMob?Math.ceil(count*0.6):count;
        for(let i=0;i<n;i++){
          const h=document.createElement('span');
          h.className='lc-burst';
          h.innerHTML=pickArt();
          const sz=22+Math.random()*24;
          h.style.width=sz+'px'; h.style.height=sz+'px';
          h.style.left=(8+Math.random()*84)+'%';
          h.style.bottom=(4+Math.random()*28)+'%';
          h.style.setProperty('--drift',(Math.random()*160-80)+'px');
          h.style.setProperty('--rise',(-180-Math.random()*300)+'px');
          h.style.animationDuration=(2.4+Math.random()*1.6)+'s';
          h.style.animationDelay=(Math.random()*0.45)+'s';
          cFx.appendChild(h);
          setTimeout(()=>h.remove(),4500);
        }
      };
      const spawnCin=()=>{
        if(!cin.classList.contains('open')||a.paused)return;
        const h=document.createElement('span');
        h.className='lc-float';
        h.innerHTML=pickArt();
        const sz=18+Math.random()*20;
        h.style.width=sz+'px'; h.style.height=sz+'px';
        h.style.left=(4+Math.random()*92)+'%';
        h.style.setProperty('--drift',(Math.random()*90-45)+'px');
        h.style.animationDuration=(5.8+Math.random()*4.0)+'s';
        cFx.appendChild(h);
        setTimeout(()=>h.remove(),10000);
      };
      const openCin=()=>{
        if(!cin.isConnected) document.body.appendChild(cin);
        requestAnimationFrame(()=>{
          cin.classList.add('open');
        });
        if(!cTimer){ spawnCin(); cTimer=setInterval(spawnCin, isMob?780:520); }
      };
      const closeCin=()=>{
        cin.classList.remove('open');
        if(cTimer){ clearInterval(cTimer); cTimer=null; }
      };
      cClose.onclick=closeCin;
      expandBtn.onclick=()=>{ initAudioViz(); if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume(); openCin(); if(a.paused) a.play().catch(()=>{}); };

      const syncLyric=t=>{
        if(!lLines.length)return;
        let idx=0;
        for(let i=0;i<lyr.length;i++){ if(t>=lyr[i].t-0.12) idx=i; else break; }
        const mood = t>=152?'outro':t>=118?'climax':t>=62?'bridge':'verse';
        cin.dataset.mood=mood;
        if(t>=6.5 && !fired.s1){ fired.s1=1; burst(12); shootStar(true); }
        if(t>=62.2 && !fired.s2){ fired.s2=1; burst(16); shootStar(true); setTimeout(()=>shootStar(false),420); }
        if(t>=118.0 && !fired.s3){ fired.s3=1; burst(24); shootStar(true); setTimeout(()=>shootStar(true),320); setTimeout(()=>shootStar(false),740); }
        if(t>=152.0 && !fired.s4){ fired.s4=1; burst(28); shootStar(true); setTimeout(()=>shootStar(true),360); }
        if(idx===activeIdx) return;
        const firstRun = (activeIdx === -1);
        activeIdx=idx;
        lLines.forEach((el,i)=>{
          el.classList.toggle('is-active',i===idx);
          el.classList.toggle('is-past',i<idx);
          el.classList.toggle('is-near',Math.abs(i-idx)===1);
        });
        positionTrack(lBox,lTrack,lLines,idx,false);
        // Zero-flicker dual-layer cinematic crossfade (outgoing floats up, incoming rises in)
        if(cStage && frontSlot && backSlot){
          const nextTxt = lyr[idx].txt;
          if(firstRun){
            frontSlot.textContent = nextTxt;
            frontSlot.className = 'lc-slot is-in';
            backSlot.className = 'lc-slot';
          }else{
            const outgoing = frontSlot;
            const incoming = backSlot;
            frontSlot = incoming; backSlot = outgoing;
            // Prep incoming cleanly below without transition
            incoming.style.transition = 'none';
            incoming.textContent = nextTxt;
            incoming.className = 'lc-slot';
            incoming.offsetHeight; // commit starting frame
            incoming.style.transition = '';
            // Trigger silky simultaneous crossfade
            outgoing.className = 'lc-slot is-out';
            incoming.className = 'lc-slot is-in';
          }
          if(mvNext){
            mvNext.style.opacity='0';
            const nxt = idx+1<lyr.length ? lyr[idx+1].txt : '';
            requestAnimationFrame(()=>{
              mvNext.textContent = nxt;
              mvNext.style.opacity = nxt ? '' : '0';
            });
          }
        }
      };
      if(lLines.length) syncLyric(0);
      const jumpTo=t=>{
        initAudioViz(); if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume();
        a.currentTime=t;
        if(t<6) fired={};
        if(a.paused) a.play().catch(()=>{});
        syncLyric(t);
      };
      lLines.forEach(el=>{ el.onclick=()=>jumpTo(parseFloat(el.dataset.t)||0); });
      if(mvNext) mvNext.onclick=()=>{ if(activeIdx+1<lyr.length) jumpTo(lyr[activeIdx+1].t); };

      const spawnHeart=()=>{
        if(!document.body.contains(aw)||a.paused)return;
        const h=document.createElement('span');
        h.innerHTML=pickArt();
        const sz=16+Math.random()*12;
        h.style.width=sz+'px'; h.style.height=sz+'px';
        h.style.left=(8+Math.random()*84)+'%';
        h.style.setProperty('--drift',(Math.random()*46-23)+'px');
        h.style.animationDuration=(2.4+Math.random()*1.2)+'s';
        hearts.appendChild(h);
        setTimeout(()=>h.remove(),3800);
      };
      const setPlay=on=>{
        aw.classList.toggle('playing',on);
        cin.classList.toggle('playing',on);
        btn.innerHTML=on?LA_SVG.pause():LA_SVG.play();
        cPlay.innerHTML=on?LA_SVG.pause():LA_SVG.play();
        btn.setAttribute('aria-label',on?'Pausar':'Reproducir');
        cPlay.setAttribute('aria-label',on?'Pausar':'Reproducir');
        if(on){
          duck(true);
          if(!hTimer){ spawnHeart(); hTimer=setInterval(spawnHeart, isMob?760:500); }
          if(cin.classList.contains('open') && !cTimer){ spawnCin(); cTimer=setInterval(spawnCin, isMob?780:520); }
          if(analyser && !rafId) rafId=requestAnimationFrame(tickViz);
        }else{
          duck(false);
          if(hTimer){ clearInterval(hTimer); hTimer=null; }
          if(cTimer){ clearInterval(cTimer); cTimer=null; }
          if(rafId){ cancelAnimationFrame(rafId); rafId=null; }
          [...cardBars,...cinBarsL,...cinBarsR].forEach(b=>b.style.transform='scaleY(0.28)');
        }
      };
      btn.onclick=()=>{ initAudioViz(); if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume(); if(a.paused){ openCin(); a.play().catch(()=>{}); } else a.pause(); };
      cPlay.onclick=()=>{ initAudioViz(); if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume(); if(a.paused) a.play().catch(()=>{}); else a.pause(); };
      a.addEventListener('play',()=>setPlay(true));
      a.addEventListener('pause',()=>setPlay(false));
      a.addEventListener('ended',()=>{
        setPlay(false); fill.style.width='0%'; cFill.style.width='0%';
        if(knob)knob.style.left='0%'; cKnob.style.left='0%';
        curEl.textContent='0:00'; cCur.textContent='0:00';
        fired={}; activeIdx=-1; syncLyric(0);
      });
      a.addEventListener('loadedmetadata',()=>{ const d=fmt(a.duration); durEl.textContent=d; cDur.textContent=d; });
      a.addEventListener('timeupdate',()=>{
        const ct=fmt(a.currentTime);
        curEl.textContent=ct; cCur.textContent=ct;
        syncLyric(a.currentTime);
        if(isFinite(a.duration)&&a.duration>0){
          const pct=(100*a.currentTime/a.duration)+'%';
          fill.style.width=pct; cFill.style.width=pct;
          if(knob) knob.style.left=pct;
          cKnob.style.left=pct;
          const dt=fmt(a.duration); durEl.textContent=dt; cDur.textContent=dt;
        }
      });
      const scrub=(el,e)=>{
        if(!isFinite(a.duration)||a.duration<=0)return;
        const r=el.getBoundingClientRect();
        jumpTo(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*a.duration);
      };
      bar.onclick=e=>scrub(bar,e);
      cBar.onclick=e=>scrub(cBar,e);
      a.addEventListener('error',()=>{if(hTimer)clearInterval(hTimer);if(cTimer)clearInterval(cTimer);cin.remove();aw.remove();});
    }else{
      aw.className='aud-wrap';
      if(d.audioLabel){ const lb=document.createElement('b'); lb.textContent=d.audioLabel; aw.appendChild(lb); }
      const a=document.createElement('audio'); a.controls=true; a.preload='none'; a.src=d.audioUrl; aw.appendChild(a);
      a.addEventListener('play',()=>duck(true)); a.addEventListener('pause',()=>duck(false)); a.addEventListener('ended',()=>duck(false));
      a.addEventListener('error',()=>aw.remove());
    }
    m.appendChild(aw);
  }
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
