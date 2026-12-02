// Las normas y los textos se leen de data/normas.json (lo edita el panel /admin).
const CATS={fair:"Juego limpio",chat:"Chat",pvp:"PvP",eco:"Economía",acc:"Cuentas e identidad",base:"Bases"};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kind=s=>/perma/i.test(s)?"perm":/mute/i.test(s)?"mute":/aviso|advertencia/i.test(s)?"warn":"ban";
const chip=s=>`<span class="chip ${kind(s)}">${esc(s.replace(/\s*\(.*?\)/,""))}</span>`;
const box=(cls,t,a)=>a.length?`<div class="box ${cls}"><strong>${t}</strong>${a.map(x=>`<p>${esc(x)}</p>`).join("")}</div>`:"";
let R=[],cat="all";
function render(){
 const q=$("q").value.trim().toLowerCase();
 const out=R.map((r,i)=>[r,i+1]).filter(([r])=>(cat==="all"||r.categoria===cat)&&(!q||JSON.stringify(r).toLowerCase().includes(q)));
 $("count").textContent=out.length+(out.length===1?" norma":" normas");
 $("list").innerHTML=out.length?out.map(([r,n])=>{
  const s=r.sanciones||[];
  return `<details><summary><span class="num">${n}</span><span class="tt">${esc(r.titulo)}<small>${CATS[r.categoria]||""}</small></span>${s.length?chip(s[s.length-1]):""}</summary><div class="body"><ol class="ladder">${s.map((x,k)=>`<li><b>${k+1}°</b>${chip(x)}</li>`).join("")}</ol>${box("y","Aplica si",r.aplica||[])}${box("n","No aplica si",r.noAplica||[])}${(r.notas||[]).map(x=>`<p class="note">${esc(x)}</p>`).join("")}</div></details>`}).join(""):`<p class="empty">No hay normas que coincidan con tu búsqueda.</p>`;
}
$("chips").innerHTML=[["all","Todas"],...Object.entries(CATS)].map(([k,v])=>`<button type="button" data-c="${k}" aria-pressed="${k==="all"}">${v}</button>`).join("");
$("chips").onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;[...$("chips").children].forEach(x=>x.setAttribute("aria-pressed",x===b));render()};
$("q").oninput=render;
$("all").onclick=()=>{const d=[...document.querySelectorAll("details")];const open=d.some(x=>!x.open);d.forEach(x=>x.open=open);$("all").textContent=open?"Cerrar todas":"Abrir todas"};
$("theme").onclick=()=>{const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=dark?"light":"dark"};
fetch("data/normas.json",{cache:"no-cache"}).then(r=>r.json()).then(d=>{
 $("titulo").textContent=d.titulo||"";
 $("intro").textContent=d.intro||"";
 $("avisos").innerHTML=(d.avisos||[]).map(a=>`<li>${esc(a)}</li>`).join("");
 $("pie").innerHTML=(d.pie||[]).map(p=>`<p>${esc(p)}</p>`).join("");
 R=d.normas||[];render();
}).catch(()=>{$("list").innerHTML='<p class="empty">No se pudieron cargar las normas. Si abriste el archivo directo desde tu PC, probalo desde Netlify o con un servidor local.</p>'});
