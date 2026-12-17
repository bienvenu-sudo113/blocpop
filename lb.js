(()=>{
const DB="https://blocpop-default-rtdb.europe-west1.firebasedatabase.app/scores";
const I={
fr:{lb:"Classement",w:"Monde",c:"Mon pays",f:"Amis",nm:"Pseudo",gp:"Code des amis (identique pour tous)",sv:"Enregistrer",x:"Fermer",no:"Aucun score pour l’instant",ld:"Chargement…",er:"Classement indisponible",ng:"Entre un code d’amis plus bas, puis partage-le."},
en:{lb:"Leaderboard",w:"World",c:"My country",f:"Friends",nm:"Nickname",gp:"Friends code (same for everyone)",sv:"Save",x:"Close",no:"No scores yet",ld:"Loading…",er:"Leaderboard unavailable",ng:"Enter a friends code below and share it."},
es:{lb:"Clasificación",w:"Mundo",c:"Mi país",f:"Amigos",nm:"Apodo",gp:"Código de amigos (el mismo para todos)",sv:"Guardar",x:"Cerrar",no:"Aún no hay puntuaciones",ld:"Cargando…",er:"Clasificación no disponible",ng:"Escribe un código de amigos abajo y compártelo."},
pt:{lb:"Classificação",w:"Mundo",c:"Meu país",f:"Amigos",nm:"Apelido",gp:"Código de amigos (igual para todos)",sv:"Salvar",x:"Fechar",no:"Ainda sem pontuações",ld:"Carregando…",er:"Classificação indisponível",ng:"Digite um código de amigos abaixo e compartilhe."},
ar:{lb:"الترتيب",w:"العالم",c:"بلدي",f:"الأصدقاء",nm:"اللقب",gp:"رمز الأصدقاء (نفسه للجميع)",sv:"حفظ",x:"إغلاق",no:"لا توجد نتائج بعد",ld:"جارٍ التحميل…",er:"الترتيب غير متاح",ng:"أدخل رمز أصدقاء بالأسفل وشاركه."},
sw:{lb:"Orodha ya viongozi",w:"Dunia",c:"Nchi yangu",f:"Marafiki",nm:"Jina la utani",gp:"Msimbo wa marafiki (sawa kwa wote)",sv:"Hifadhi",x:"Funga",no:"Bado hakuna alama",ld:"Inapakia…",er:"Orodha haipatikani",ng:"Weka msimbo wa marafiki hapa chini kisha uushiriki."}
};
const CT=["BJ","BF","CM","CG","CD","CI","GA","GN","ML","NE","SN","TD","TG","MG","BI","RW","KE","TZ","NG","GH","MA","DZ","TN","FR","BE","CH","CA","ES","PT","GB","US","BR","XX"];
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const t=()=>I[document.documentElement.lang]||I.en;
const clean=s=>(s||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,12);

let P;try{P=JSON.parse(LS("bp_p"))}catch(e){}
if(!P){
  const rg=((navigator.language||"").split("-")[1]||"XX").toUpperCase();
  const id=(window.crypto&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,""):Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,20);
  P={id,n:"Pop"+(100+Math.random()*900|0),c:rg,g:""};
}
const gq=new URLSearchParams(location.search).get("g");
if(gq&&!P.g)P.g=clean(gq);
if(!CT.includes(P.c))P.c="XX";
const save=()=>LS("bp_p",JSON.stringify(P));
save();

async function put(s){
  if(!(s>0))return;
  const b={n:P.n,c:P.c,s};if(P.g)b.g=P.g;
  try{const r=await fetch(DB+"/"+P.id+".json",{method:"PUT",body:JSON.stringify(b)});if(r.ok)LS("bp_ls",String(s))}catch(e){}
}

const st=document.createElement("style");
st.textContent="#lb{position:fixed;inset:0;background:#07181cf2;display:none;align-items:center;justify-content:center;padding:14px;z-index:9}#lb .p{background:#1d4a52;border-radius:22px;padding:16px;width:100%;max-width:380px;max-height:100%;overflow:auto}#lb h2{margin:0 0 8px;color:#ffd23f}#lb .tb{display:flex;gap:6px}#lb .tb button{flex:1;margin:0;padding:8px;font-size:14px;background:#fff6e022;color:#fff6e0}#lb .tb .on{background:#ffd23f;color:#0e2a2f}#lb ol{margin:10px 0;padding:0;list-style:none}#lb li{display:flex;gap:8px;padding:6px 4px;border-bottom:1px solid #fff6e022;font-size:15px}#lb li b{width:28px}#lb li i{flex:1;font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#lb li span{font-weight:700;color:#ffd23f}#lb li.me{background:#ffd23f33;border-radius:8px}#lb input,#lb select{width:100%;margin:4px 0;padding:10px;border:0;border-radius:10px;background:#fff6e022;color:#fff6e0;font:inherit;font-size:15px}#lb label{font-size:12px;opacity:.7}";
document.head.appendChild(st);
const lb=document.createElement("div");lb.id="lb";document.body.appendChild(lb);

let tab="w",rows=null;
const flag=c=>/^[A-Z]{2}$/.test(c)&&c!=="XX"?String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0))):"🌍";
const cname=c=>{try{return new Intl.DisplayNames([document.documentElement.lang],{type:"region"}).of(c)}catch(e){return c}};

function fillList(){
  const T_=t(),ol=$("lbl");ol.textContent="";
  lb.querySelectorAll("[data-k]").forEach(b=>b.className=b.dataset.k===tab?"on":"");
  const add=txt=>{const li=document.createElement("li");li.textContent=txt;ol.appendChild(li)};
  if(rows===null)return add(T_.ld);
  if(rows===false)return add(T_.er);
  if(tab==="f"&&!P.g)return add(T_.ng);
  const l=rows.filter(r=>tab==="w"||(tab==="c"?r.c===P.c:r.g===P.g)).slice(0,20);
  if(!l.length)return add(T_.no);
  l.forEach((r,i)=>{
    const li=document.createElement("li");if(r.id===P.id)li.className="me";
    [["b",i+1],["i",flag(r.c)+" "+r.n],["span",r.s]].forEach(([tg,x])=>{const e=document.createElement(tg);e.textContent=x;li.appendChild(e)});
    ol.appendChild(li);
  });
}
async function load(){
  rows=null;fillList();
  try{
    const r=await fetch(DB+".json?orderBy=%22s%22&limitToLast=300"),d=await r.json();
    if(d&&d.error)throw 0;
    rows=Object.entries(d||{}).map(([id,v])=>({id,...v})).sort((a,b)=>b.s-a.s);
  }catch(e){rows=false}
  fillList();
}
function openLb(){
  const T_=t();
  lb.innerHTML=`<div class="p"><h2>🏆 ${T_.lb}</h2><div class="tb">${["w","c","f"].map(k=>`<button data-k="${k}">${T_[k]}</button>`).join("")}</div><ol id="lbl"></ol><label>${T_.nm}</label><input id="lbn" maxlength="16"><label>🌍</label><select id="lbc">${CT.map(c=>`<option value="${c}">${c==="XX"?"🌍":flag(c)+" "+cname(c)}</option>`).join("")}</select><label>${T_.gp}</label><input id="lbg" maxlength="12"><button id="lbs">${T_.sv}</button><button class="b3" id="lbx">${T_.x}</button></div>`;
  $("lbn").value=P.n;$("lbc").value=P.c;$("lbg").value=P.g;
  lb.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{tab=b.dataset.k;fillList()});
  $("lbx").onclick=()=>{lb.style.display="none"};
  $("lbs").onclick=async()=>{
    P.n=$("lbn").value.trim().slice(0,16)||P.n;P.c=$("lbc").value;P.g=clean($("lbg").value);save();
    const b=+LS("bp_ls")||0;if(b>0)await put(b);
    load();
  };
  lb.style.display="flex";load();
}

/* Bouton 🏆 dans le menu du jeu */
const bl=document.createElement("button");bl.className="b3";bl.onclick=openLb;
document.querySelector(".box").insertBefore(bl,$("bShare"));
const lab=()=>{bl.textContent="🏆 "+t().lb};
const o=window.tr;window.tr=function(){o();lab()};lab();

/* Envoi du score à la fin de la partie */
const oe=window.endGame;
window.endGame=function(){oe.apply(this,arguments);if(score>(+LS("bp_ls")||0))put(score)};

/* Partage avec le code des amis */
$("bShare").onclick=async()=>{
  const u=location.origin+location.pathname+"?c="+score+(P.g?"&g="+P.g:""),x=L.msg.replace("{n}",score);
  try{if(navigator.share)await navigator.share({text:x,url:u});else window.open("https://wa.me/?text="+encodeURIComponent(x+" "+u))}catch(e){}
};
})();
