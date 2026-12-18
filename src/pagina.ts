// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Holiday Feast Planner · ara1997</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#facc1533,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#facc15}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#facc15;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#facc15;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#facc15;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#facc15;border:1.5px solid #facc15;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#facc1514;border:1px solid #facc1555;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px;text-align:left}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#facc15;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:1fr;gap:18px}
.wrap{grid-template-columns:minmax(280px,5fr) minmax(300px,7fr)}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.card{border-radius:18px}.hero{border-top:4px solid #facc15}
</style></head><body>
<header><div><h1><span class="num">ara1997</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="hero"><path d="M14 26 Q160 96 306 26" fill="none" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/><path d="M14 62 Q160 126 306 62" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="48" r="8" fill="#f87171"/><circle cx="110" cy="66" r="8" fill="#facc15"/><circle cx="160" cy="72" r="8" fill="#60a5fa"/><circle cx="210" cy="66" r="8" fill="#f472b6"/><circle cx="268" cy="48" r="8" fill="#34d399"/><circle cx="80" cy="94" r="7" fill="#facc15"/><circle cx="160" cy="106" r="7" fill="#f87171"/><circle cx="240" cy="94" r="7" fill="#60a5fa"/><rect x="34" y="150" width="252" height="9" rx="4" fill="#5b3a26"/><ellipse cx="160" cy="142" rx="52" ry="16" fill="#16202f" stroke="#facc15" stroke-width="3"/><ellipse cx="70" cy="146" rx="30" ry="11" fill="#16202f" stroke="#f87171" stroke-width="3"/><ellipse cx="250" cy="146" rx="30" ry="11" fill="#16202f" stroke="#34d399" stroke-width="3"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Holiday Feast Planner", "subtitle": "Holiday feast menu, oven schedule and leftovers planner", "hero": "Garlands over the feast table", "run": "Plan the feast", "demo": "Load demo", "result": "Feast plan", "note": "Food safety first: refrigerate leftovers within 2 hours, use within 3–4 days, reheat to 74 °C.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_guests": "Guests", "f_main": "Main dish", "f_weight_kg": "Main weight (kg)", "f_sides": "Side dishes (count)", "f_serve_hour": "Serve at (hour)", "opt_turkey": "Turkey", "opt_ham": "Ham", "opt_roast_beef": "Roast beef", "opt_nut_roast": "Nut roast", "opt_salmon": "Whole salmon", "r_recommended_kg": "Recommended main (kg)", "r_cook_min": "Oven time (min)", "r_rest_min": "Rest (min)", "r_total_oven_min": "Oven + rest (min)", "r_oven_start": "Oven start", "r_servings_from_main": "Servings from main", "r_leftover_servings": "Leftover servings", "r_sides_total_g": "Sides total (g)", "r_safe_temp_c": "Safe internal temp (°C)", "r_warnings": "Warnings", "w_leftover_safety": "Leftovers: refrigerate within 2 hours (1 hour above 32 °C), shallow containers, eat within 3–4 days or freeze.", "w_reheat": "Reheat leftovers to 74 °C throughout, only once; when in doubt, throw it out.", "w_small_main": "This main looks small for the guest count: add a second main or generous sides.", "w_lots_leftovers": "Plenty of leftovers planned: line up containers and freezer space before the feast.", "w_oven_crowd": "Many sides compete for oven space: schedule them around the main or use the stovetop."}, "pt": {"title": "Holiday Feast Planner", "subtitle": "Planejador de festa: cardápio, agenda do forno e sobras", "hero": "Guirlandas sobre a mesa da festa", "run": "Planejar a festa", "demo": "Carregar demo", "result": "Plano da festa", "note": "Segurança alimentar primeiro: refrigere as sobras em até 2 horas, use em 3–4 dias, reaqueça a 74 °C.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_guests": "Convidados", "f_main": "Prato principal", "f_weight_kg": "Peso do principal (kg)", "f_sides": "Acompanhamentos (qtd)", "f_serve_hour": "Servir às (hora)", "opt_turkey": "Peru", "opt_ham": "Presunto", "opt_roast_beef": "Rosbife", "opt_nut_roast": "Assado de castanhas", "opt_salmon": "Salmão inteiro", "r_recommended_kg": "Principal recomendado (kg)", "r_cook_min": "Tempo de forno (min)", "r_rest_min": "Descanso (min)", "r_total_oven_min": "Forno + descanso (min)", "r_oven_start": "Início do forno", "r_servings_from_main": "Porções do principal", "r_leftover_servings": "Porções de sobra", "r_sides_total_g": "Acompanhamentos total (g)", "r_safe_temp_c": "Temperatura interna segura (°C)", "r_warnings": "Alertas", "w_leftover_safety": "Sobras: refrigere em até 2 horas (1 hora acima de 32 °C), potes rasos, coma em 3–4 dias ou congele.", "w_reheat": "Reaqueça as sobras a 74 °C por inteiro, uma única vez; na dúvida, descarte.", "w_small_main": "O principal parece pequeno para os convidados: adicione um segundo principal ou acompanhamentos generosos.", "w_lots_leftovers": "Muitas sobras planejadas: prepare potes e espaço no freezer antes da festa.", "w_oven_crowd": "Muitos acompanhamentos disputam o forno: agende ao redor do principal ou use o fogão."}, "es": {"title": "Holiday Feast Planner", "subtitle": "Planificador de fiesta: menú, horario del horno y sobras", "hero": "Guirnaldas sobre la mesa de la fiesta", "run": "Planificar la fiesta", "demo": "Cargar demo", "result": "Plan de la fiesta", "note": "Seguridad alimentaria primero: refrigera las sobras en 2 horas, úsalas en 3–4 días, recalienta a 74 °C.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_guests": "Invitados", "f_main": "Plato principal", "f_weight_kg": "Peso del principal (kg)", "f_sides": "Acompañamientos (cant.)", "f_serve_hour": "Servir a las (hora)", "opt_turkey": "Pavo", "opt_ham": "Jamón", "opt_roast_beef": "Rosbif", "opt_nut_roast": "Asado de nueces", "opt_salmon": "Salmón entero", "r_recommended_kg": "Principal recomendado (kg)", "r_cook_min": "Tiempo de horno (min)", "r_rest_min": "Reposo (min)", "r_total_oven_min": "Horno + reposo (min)", "r_oven_start": "Inicio del horno", "r_servings_from_main": "Porciones del principal", "r_leftover_servings": "Porciones sobrantes", "r_sides_total_g": "Acompañamientos total (g)", "r_safe_temp_c": "Temperatura interna segura (°C)", "r_warnings": "Avisos", "w_leftover_safety": "Sobras: refrigera en 2 horas (1 hora sobre 32 °C), recipientes bajos, come en 3–4 días o congela.", "w_reheat": "Recalienta las sobras a 74 °C por completo, una sola vez; ante la duda, deséchalas.", "w_small_main": "El principal parece pequeño para los invitados: añade un segundo principal o acompañamientos generosos.", "w_lots_leftovers": "Muchas sobras planificadas: prepara recipientes y espacio en el congelador antes de la fiesta.", "w_oven_crowd": "Muchos acompañamientos compiten por el horno: prográmalos alrededor del principal o usa la estufa."}};
var FIELDS=[{"id": "guests", "type": "number", "options": null, "default": 10}, {"id": "main", "type": "select", "options": ["turkey", "ham", "roast_beef", "nut_roast", "salmon"], "default": "turkey"}, {"id": "weight_kg", "type": "number", "options": null, "default": 5.5}, {"id": "sides", "type": "number", "options": null, "default": 4}, {"id": "serve_hour", "type": "number", "options": null, "default": 19}];
var lang=localStorage.getItem("ara1997-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type=fd.type==="text"?"text":"number";if(fd.type!=="text")inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):x;}).join(" ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="number"?Number(v):v;});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/feast",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1997-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
