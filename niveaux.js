(()=>{
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,String(v))}catch(e){}};
const D={
fr:{lv:"Niv.",bn:"Continuer bonus",nt:"Nouveau thème",th:"Thème"},
en:{lv:"Lv.",bn:"Bonus continue",nt:"New theme",th:"Theme"},
es:{lv:"Nv.",bn:"Continuar extra",nt:"Nuevo tema",th:"Tema"},
pt:{lv:"Nv.",bn:"Continuar extra",nt:"Novo tema",th:"Tema"},
ar:{lv:"المستوى",bn:"متابعة إضافية",nt:"مظهر جديد",th:"المظهر"},
sw:{lv:"Ngazi",bn:"Endelea ya ziada",nt:"Mandhari mpya",th:"Mandhari"}
};
const S=()=>D[document.documentElement.lang]||D.en;
const EMO=["🌱","🐣","🍀","🌟","🦊","🐼","🚀","🎈","🍉","🦁","🌈","🎯","🐬","🔮","🎸","🦄","🍕","⚽","🐯","🦅","🎲","🦋","🍒","🪐","🧩","🐲","🥇","💎","👑","🔥"];
const badge=n=>n>=100?"🏆":EMO[(n-1)%EMO.length];
const C=n=>50*n*(n-1);
const lvl=x=>Math.min(100,Math.floor((1+Math.sqrt(1+.08*x))/2));
const TH=[
{l:1,n:"🍬",c:["#ff6b57","#ffd23f","#3ddc97","#4cc9f0","#9b5de5","#ff9f43"]},
{l:3,n:"🍭",c:["#ff8fab","#ffc8dd","#a2d2ff","#8ecae6","#cdb4db","#ffafcc"]},
{l:8,n:"⚡",c:["#00f5d4","#00bbf9","#fee440","#f15bb5","#9b5de5","#ff6b6b"]},
{l:15,n:"🥇",c:["#ffd700","#ffb703","#fb8500","#e9c46a","#f4a261","#e76f51"]},
{l:25,n:"🌊",c:["#80ffdb","#64dfdf","#48bfe3","#5390d9","#7b5cf0","#56cfe1"]},
{l:40,n:"🌌",c:["#ff4d8d","#ffb347","#ffe66d","#6a4cff","#b04cff","#4cc9f0"]},
{l:60,n:"🔥",c:["#ff0054","#ff5400","#ffbd00","#ff7b00","#e63946","#ffd60a"]}
];
let xp=+LS("bp_xp")||0,tk=+LS("bp_ct")||0,ti=+LS("bp_th")||0;
const lv=()=>lvl(xp);

const st=document.createElement("style");
st.textContent="#lvr{order:1;flex-basis:100%;display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px}#lvt{font-style:normal;white-space:nowrap}#lvb{flex:1;height:8px;background:#fff6e022;border-radius:6px;overflow:hidden;display:block;text-decoration:none}#lvf{display:block;height:100%;width:2%;background:#3ddc97;transition:width .3s;text-decoration:none}#lvtoast{position:fixed;top:calc(env(safe-area-inset-top,0px) + 70px);left:50%;transform:translateX(-50%);background:#ffd23f;color:#0e2a2f;padding:10px 16px;border-radius:14px;text-align:center;font-size:15px;z-index:8;pointer-events:none;transition:opacity .4s;opacity:0;max-width:90%}";
document.head.appendChild(st);

const bar=document.querySelector(".bar");bar.style.flexWrap="wrap";
const row=document.createElement("div");row.id="lvr";
row.innerHTML='<i id="lvt"></i><u id="lvb"><s id="lvf"></s></u>';
bar.insertBefore(row,bar.firstChild);

const bt=document.createElement("button");bt.className="b3";
document.querySelector(".box").insertBefore(bt,$("bShare"));

function applyTheme(){
  if(!TH[ti]||TH[ti].l>lv())ti=0;
  TH[ti].c.forEach((x,k)=>COLS[k]=x);
}
function chip(){
  const l=lv(),a=C(l),b=C(l+1),f=l>=100?1:(xp-a)/(b-a);
  $("lvt").textContent=S().lv+" "+l+" "+badge(l);
  $("lvf").style.width=Math.max(2,Math.round(f*100))+"%";
  bt.textContent="🎨 "+S().th+" "+TH[ti].n;
}
function toast(lines){
  let t=$("lvtoast");
  if(!t){t=document.createElement("div");t.id="lvtoast";document.body.appendChild(t)}
  t.textContent="";
  lines.forEach(x=>{const d=document.createElement("div");d.textContent=x;t.appendChild(d)});
  t.style.opacity=1;clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,3500);
}
function addXP(d){
  const o=lv();xp+=d;LS("bp_xp",xp);const n=lv();
  if(n>o){
    const ls=[];
    for(let k=o+1;k<=n;k++){
      ls.push("🎉 "+S().lv+" "+k+" "+badge(k));
      if(k%5===0){tk++;ls.push("🎁 +1 "+S().bn)}
      const t=TH.findIndex(x=>x.l===k);
      if(t>0){ti=t;LS("bp_th",ti);ls.push("🎨 "+S().nt+" "+TH[t].n)}
    }
    LS("bp_ct",tk);applyTheme();
    toast(ls.slice(-4));msg="🎉 "+S().lv+" "+n;msgT=90;
    for(let i=0;i<24;i++)burst(Math.random()*8|0,Math.random()*8|0,COLS[i%6]);
    beep(880);vib(60);
  }
  chip();
}

bt.onclick=()=>{
  const l=lv();let i=ti;
  do{i=(i+1)%TH.length}while(TH[i].l>l);
  ti=i;LS("bp_th",ti);applyTheme();chip();
};

/* Les points gagnés à chaque pose deviennent de l’expérience */
const op=window.place;
window.place=function(){const b=score;op.apply(this,arguments);const d=score-b;if(d>0)addXP(d)};

/* Continuer bonus quand le Continuer gratuit est déjà utilisé */
const oe=window.endGame;
window.endGame=function(){
  oe.apply(this,arguments);
  setTimeout(()=>{
    if(usedC&&tk>0){const b=$("bCont");b.style.display="block";b.textContent="🎁 "+L.cont.split(" (")[0]+" ×"+tk}
  },700);
};
const oc=$("bCont").onclick;
$("bCont").onclick=()=>{if(usedC&&tk>0){tk--;LS("bp_ct",tk)}oc()};

const ot=window.tr;
window.tr=function(){ot.apply(this,arguments);chip()};

applyTheme();chip();resize();
})();
