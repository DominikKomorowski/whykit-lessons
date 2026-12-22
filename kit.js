// WhyKit: wspólny silnik lekcji HTML (styl „Miękki”). Opis: docs/LEKCJA_HTML.md
"use strict";
(function(){
// ---------- most do aplikacji (stała, krótka lista wiadomości; odznaki: deeper, touched) ----------
function send(msg){ try{ window.webkit.messageHandlers.wk.postMessage(msg); }catch(e){} }
let quiet=false; // true przy odtwarzaniu stanu: bez haptyki i bez zapisu
const haptic = k => { if(!quiet) send({type:"haptic", kind:k}); };

// ---------- teksty interfejsu kitu: język z <html lang> (pl domyślnie, en) ----------
const TX={
 skipped:["Test pominięty.","Quiz skipped.","Quiz übersprungen.","Quiz omitido."], yourScore:["Twój wynik z quizu.","Your quiz score.","Dein Quiz-Ergebnis.","Tu resultado en el quiz."], perfect:["Komplet.","Full marks.","Alles richtig.","Pleno."],
 good:["Dobrze. Najważniejsze już wiesz.","Well done. You've got the key ideas.","Gut gemacht. Das Wichtigste weißt du schon.","Bien hecho. Ya sabes lo más importante."], retry:["Warto jeszcze raz przejść lekcję.","It's worth going through the lesson again.","Es lohnt sich, die Lektion noch einmal durchzugehen.","Vale la pena repasar la lección otra vez."],
 ok:["Dobrze","Correct","Richtig","Correcto"], no:["Nie tym razem","Not this time","Diesmal nicht","Esta vez no"], qOf:["Pytanie {n} z {t}","Question {n} of {t}","Frage {n} von {t}","Pregunta {n} de {t}"],
 report:["Zgłoś błąd w lekcji","Report a problem","Fehler melden","Avisar de un error"], like:["Jak Ci się podobała ta lekcja?","How did you like this lesson?","Wie hat dir diese Lektion gefallen?","¿Qué te ha parecido esta lección?"],
 rating:["Ocena od 1 do 5","Rating from 1 to 5","Bewertung von 1 bis 5","Valoración del 1 al 5"], difficulty:["Trudność","Difficulty","Schwierigkeit","Dificultad"], easy:["Za łatwa","Too easy","Zu leicht","Muy fácil"], justRight:["W sam raz","Just right","Genau richtig","En su punto"],
 hard:["Za trudna","Too hard","Zu schwer","Muy difícil"], thanks:["Dziękujemy!","Thank you!","Danke!","¡Gracias!"], reportEnd:["Zgłoś błąd w tej lekcji","Report a problem in this lesson","Fehler in dieser Lektion melden","Avisar de un error en esta lección"],
 tomorrow:["Jutro","Tomorrow","Morgen","Mañana"], soon:["Wkrótce","Coming soon","Demnächst","Próximamente"], nextLesson:["Następna lekcja","Next lesson","Nächste Lektion","Siguiente lección"], share:["Udostępnij lekcję","Share this lesson","Lektion teilen","Compartir la lección"],
 done:["Lekcja ukończona","Lesson completed","Lektion beendet","Lección terminada"], behind:["Ta lekcja jest za Tobą","You've finished this lesson","Diese Lektion hast du geschafft","Ya has terminado esta lección"], quizSkipped:["Quiz pominięty.","Quiz skipped.","Quiz übersprungen.","Quiz omitido."],
 yourScore2:["Twój wynik z quizu","Your quiz score","Dein Quiz-Ergebnis","Tu resultado en el quiz"], resume:["Kontynuuj od miejsca przerwy","Continue where you left off","Dort weitermachen, wo du warst","Seguir donde lo dejaste"], again:["Przejdź jeszcze raz","Go through it again","Noch einmal durchgehen","Repasarla otra vez"],
 onlyQuiz:["Tylko quiz","Quiz only","Nur das Quiz","Solo el quiz"], factSum:["Ciekawostka i podsumowanie","Fun fact and summary","Fun Fact und Zusammenfassung","Curiosidad y resumen"], back:["Wróć","Back","Zurück","Volver"],
 pLearn:["Wykład, krok {n} z {t}","Explanation, step {n} of {t}","Erklärung, Schritt {n} von {t}","Explicación, paso {n} de {t}"], pTest:["Test, pytanie {n} z {t}","Quiz, question {n} of {t}","Quiz, Frage {n} von {t}","Quiz, pregunta {n} de {t}"],
 pStep:["Krok {n} z {t}","Step {n} of {t}","Schritt {n} von {t}","Paso {n} de {t}"], pDone:["Test zakończony","Quiz finished","Quiz beendet","Quiz terminado"], pSkip:["Test pominięty","Quiz skipped","Quiz übersprungen","Quiz omitido"], dragHint:["Przesuń palcem po rysunku","Slide your finger across the drawing","Streich mit dem Finger über die Zeichnung","Desliza el dedo por el dibujo"]};
const LI=()=>Math.max(0,["pl","en","de","es"].indexOf((document.documentElement.lang||"pl").slice(0,2).toLowerCase()));
const tr=(k,v)=>{ let s=(TX[k]||[k,k])[LI()]; for(const x in (v||{})) s=s.replace("{"+x+"}",v[x]); return s; };
// ---------- kolory i rysowanie ----------
const C={bg:"#E1E3E6",well:"#DADDE1",dark:"rgba(164,169,177,.75)",accent:"#5A8BC8",ink:"#2A3340",sub:"#5E6876",ok:"#2E9E5B",bad:"#D9473B",
  red:"#E5483D",shell:"#E8EAED",cavity:"#D3D7DC",edge:"#A9AEB6",metal:"#B7BDC5",darkpart:"#5C6470",warm:"#E7E2DA",
  water:"rgba(90,139,200,.35)",hot:"#E07A3C",cold:"#5A8BC8"};
function rr(x,y,w,h,r){ const p=new Path2D(); p.roundRect(x,y,w,h,r); return p; }
function emboss(ctx,p,color,r=4){ ctx.save(); ctx.fillStyle=color;
  ctx.shadowColor="#fff"; ctx.shadowBlur=r*1.6; ctx.shadowOffsetX=-r*.6; ctx.shadowOffsetY=-r*.6; ctx.fill(p);
  ctx.shadowColor=C.dark; ctx.shadowOffsetX=r*.6; ctx.shadowOffsetY=r*.6; ctx.fill(p); ctx.restore(); }
function inset(ctx,x,y,w,h,r){ const p=rr(x,y,w,h,r); ctx.save(); ctx.fillStyle=C.well; ctx.fill(p); ctx.clip(p);
  for(const [col,o] of [[C.dark,3],["#fff",-3]]){ const ring=new Path2D(); ring.rect(x-50,y-50,w+100,h+100); ring.addPath(rr(x,y,w,h,r));
    ctx.shadowColor=col; ctx.shadowBlur=6; ctx.shadowOffsetX=o; ctx.shadowOffsetY=o; ctx.fillStyle=C.well; ctx.fill(ring,"evenodd"); }
  ctx.restore(); }
function text(ctx,s,x,y,{size=12.5,weight=600,color=C.ink,align="left",mono=false}={}){
  ctx.font=`${weight} ${size}px ${mono?"ui-monospace,Menlo,monospace":"-apple-system,system-ui,sans-serif"}`;
  ctx.fillStyle=color; ctx.textAlign=align; ctx.textBaseline="middle"; ctx.fillText(s,x,y); }
function callout(ctx,label,px,py,qx,qy){ ctx.beginPath(); ctx.font="600 12.5px -apple-system,system-ui,sans-serif";
  const hw=ctx.measureText(label).width/2+4, side=Math.abs(qy-py)<10&&Math.abs(qx-px)>hw; // cel na wysokości podpisu: kreska z boku, nie przez litery
  if(side) ctx.moveTo(px+(qx>px?hw:-hw),py); else ctx.moveTo(px,py+(qy>py?7:-7)); ctx.lineTo(qx,qy);
  ctx.strokeStyle="rgba(94,104,118,.6)"; ctx.lineWidth=1; ctx.stroke(); ctx.beginPath(); ctx.arc(qx,qy,2.5,0,7); ctx.fillStyle=C.ink; ctx.fill();
  text(ctx,label,px,py,{align:"center",size:12.5}); }
function arrow(ctx,x1,y1,x2,y2,color=C.accent,w=2){ const a=Math.atan2(y2-y1,x2-x1); ctx.save(); ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=w; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x2,y2);
  ctx.lineTo(x2-8*Math.cos(a-.45),y2-8*Math.sin(a-.45)); ctx.lineTo(x2-8*Math.cos(a+.45),y2-8*Math.sin(a+.45)); ctx.closePath(); ctx.fill(); ctx.restore(); }
// płótno: szerokość projektowa 360, wysokość = 360 × data-h
function setup(cv){ if(typeof cv=="string") cv=document.getElementById(cv); const r=cv.getBoundingClientRect(); if(!r.width) return null; const d=window.devicePixelRatio||2;
  const H=360*parseFloat(cv.dataset.h||"0.75"); cv.style.height=(r.width*H/360)+"px";
  cv.width=Math.round(r.width*d); cv.height=Math.round(r.width*H/360*d);
  const ctx=cv.getContext("2d"); ctx.setTransform(cv.width/360,0,0,cv.width/360,0,0); ctx.clearRect(0,0,360,H); return ctx; }
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- ekrany ----------
const onShow={}, onHide={}; let screens=[], hist=[], cur=0, bar, back;
// ---------- pasek postępu: wykład | test ----------
// kinds: rodzaj każdego ekranu po kolei: "step" (wykład), "quiz" (pytanie), "after" (ciekawostka, koniec).
// Końcowy test = ostatni ciąg pytań, po którym nie ma już wykładu. Pytania w środku wykładu to zwykłe kroki.
function testRange(kinds){ let b=kinds.length; while(b>0&&kinds[b-1]=="after") b--; let a=b; while(a>0&&kinds[a-1]=="quiz") a--; return a<b?[a,b]:null; }
// phase: "all" (lekcja bez testu, jeden odcinek), "learn", "test", "after"; learn i test: wypełnienie 0–1; n z t: do VoiceOver.
function progressAt(kinds,cur){ const r=testRange(kinds);
  if(!r) return {phase:"all", n:cur+1, t:kinds.length, learn:(cur+1)/kinds.length, test:0, sizes:[kinds.length,0]};
  const [a,b]=r, sizes=[a,b-a];
  if(cur<a) return {phase:"learn", n:cur+1, t:a, learn:(cur+1)/a, test:0, sizes};
  if(cur<b) return {phase:"test", n:cur-a+1, t:b-a, learn:1, test:(cur-a+1)/(b-a), sizes};
  return {phase:"after", n:b-a, t:b-a, learn:1, test:1, sizes}; }
let kinds=[];
const kindOf=s=>s.classList.contains("quiz")?"quiz":s.id=="s-fact"||s.id=="s-end"?"after":"step";
function buildBar(){ kinds=screens.map(kindOf); const box=document.querySelector(".top .progress"), {sizes:[l,t]}=progressAt(kinds,0); box.innerHTML="";
  const seg=(cls,n)=>{ const e=el("span","seg "+cls), i=el("i"); e.style.flexGrow=n; e.append(i); box.append(e); return i; };
  bar={box, learn:seg("learn",l)}; if(t){ bar.mark=el("span","mark","?"); if(l) box.append(bar.mark); else box.prepend(bar.mark); bar.test=seg("test",t); }
  if(!l) bar.learn.parentNode.remove(); box.removeAttribute("aria-hidden"); box.setAttribute("role","img"); }
function drawBar(p,skip){ const pc=x=>Math.round(x*100)+"%"; bar.learn.style.width=pc(p.learn);
  if(bar.test){ bar.test.style.width=pc(skip?0:p.test); bar.mark.classList.toggle("on",p.phase=="test"||(p.phase=="after"&&!skip)); }
  bar.box.dataset.phase=p.phase; bar.box.setAttribute("aria-label", p.phase=="after"?tr(skip?"pSkip":"pDone"):tr({all:"pStep",learn:"pLearn",test:"pTest"}[p.phase],{n:p.n,t:p.t})); }
const idx=id=>screens.findIndex(s=>s.id==id);
function show(i,push=true){ if(push) hist.push(cur); const prev=screens[cur]; prev.hidden=true; if(onHide[prev.id]) onHide[prev.id]();
  cur=i; const s=screens[cur]; s.hidden=false; window.scrollTo(0,0);
  { const p=progressAt(kinds,cur); drawBar(p,p.phase=="after"&&(review?review.skipped||review.score==null:skipped)); } back.classList.toggle("ghost",!hist.length);
  s.querySelectorAll("input[type=range]").forEach(fill); guessBack(s);
  if(onShow[s.id]) onShow[s.id](); if(s.id=="s-end") finish(); saveSoon(); }
function next(){ const id=screens[cur].id; if(id=="s-fact"){ show(idx("s-end")); return; } show(cur+1); }

// ---------- zagadka (typ zapamiętany i przywołany później) ----------
let guess=-1;
function guessBack(s){ s.querySelectorAll(".guess-back").forEach(gb=>{ if(guess<0){ gb.hidden=true; return; }
  const q=document.getElementById("q-guess"), ok=+q.dataset.correct, t=q.querySelectorAll(".opt")[guess].textContent.trim();
  gb.hidden=false; gb.textContent=(guess==ok?gb.dataset.ok:gb.dataset.no).replace("{typ}",t); }); }

// ---------- suwaki ----------
function fill(sl){ sl.style.setProperty("--p",(sl.value-sl.min)/(sl.max-sl.min)*100+"%"); }
function bind(id,fn){ const sl=document.getElementById(id); sl.addEventListener("input",()=>{ fill(sl); fn(+sl.value); }); fill(sl); return sl; }
const toggles={};
function toggle(id,labels,fn){ const b=document.getElementById(id); let on=false; b.textContent=labels[0];
  const set=v=>{ on=!!v; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); b.textContent=labels[on?1:0]; fn(on); };
  b.addEventListener("click",()=>{ haptic("light"); set(!on); saveSoon(); });
  toggles[id]={get:()=>on, set}; return ()=>on; }
// K.setToggle("tg-x", true) ustawia przełącznik bez haptyki (odtwarzanie stanu)
function setToggle(id,v){ const t=toggles[id]; if(!t||t.get()==!!v) return; const q=quiet; quiet=true; try{ t.set(v); } finally{ quiet=q; } }


// ---------- dotyk na rysunku ----------
// Każdy rysunek: przesunięcie palcem w bok = suwak ekranu; stuknięcie = przełącznik ekranu (gdy jest jeden).
// K.hot(canvas, [{x,y,w,h, tap:fn, drag:{slider:"sl-id", axis:"x"|"y"|"rot", invert:false, cx,cy,a0,a1 (dla rot: środek i kąty w stopniach, 0°=w prawo, zgodnie z zegarem)}, pull:{axis:"y", dist:30, fn}}])
// współrzędne jak przy rysowaniu (szerokość 360). Pionowe przesunięcie poza strefami „y” przewija stronę.
const hots=new Map();
function hot(cv,list){ if(typeof cv=="string") cv=document.getElementById(cv); hots.set(cv,list);
  // hides:[id] — kontrolka chowa się wizualnie (zostaje dla VoiceOver); o SUWAKACH decyduje sliderRule() w start(); hint — krótka notka pod rysunkiem
  const card=cv.closest(".card")||cv; let box=card.nextElementSibling&&card.nextElementSibling.classList.contains("hints")?card.nextElementSibling:null;
  list.forEach(z=>{ (z.hides||[]).forEach(id=>{ const el=document.getElementById(id); if(!el||el.type=="range") return; /* suwaki: sliderRule() */ el.classList.add("sr-only"); el.setAttribute("tabindex","-1");
      const sc=el.nextElementSibling; if(sc&&sc.classList.contains("scale")) sc.classList.add("sr-only"); });
    if(z.hint){ if(!box){ box=document.createElement("div"); box.className="hints"; box.setAttribute("aria-hidden","true"); card.after(box); }
      const h=document.createElement("div"); h.className="hint"; h.textContent=z.hint; box.append(h); } }); }
// Suwak pod wykresem (decyzja Dominika 20.12, wersja 2): widoczny TYLKO, gdy jedyną interakcją z wykresem jest przeciąganie palcem.
// Gdy ekran ma inny kontroler (pokrętło = drag "rot", stuknięcie, pociągnięcie, przełącznik/przycisk), suwak chowa się wizualnie (zostaje dla VoiceOver).
function sliderRule(){
  document.querySelectorAll("main>section").forEach(sec=>{
    const ranges=[...sec.querySelectorAll("input[type=range]")]; if(!ranges.length) return;
    const cvs=[...sec.querySelectorAll("canvas")], zones=cvs.flatMap(cv=>hots.get(cv)||[]);
    const knob=d=>d&&d.axis=="rot"&&Math.abs(d.cx)<1000; // „rot” z dalekim środkiem to zwykłe przeciąganie w linii (np. dragY)
    const other=zones.some(z=>z.tap||z.pull||knob(z.drag))||!!sec.querySelector("button.chip");
    if(!other) return;
    ranges.forEach(el=>{ el.classList.add("sr-only"); el.setAttribute("tabindex","-1");
      const sc=el.nextElementSibling; if(sc&&sc.classList.contains("scale")) sc.classList.add("sr-only"); });
    const dragHint=zones.some(z=>z.drag&&z.hint);
    if(!dragHint&&cvs[0]){ const card=cvs[0].closest(".card")||cvs[0];
      let box=card.nextElementSibling&&card.nextElementSibling.classList.contains("hints")?card.nextElementSibling:null;
      if(!box){ box=document.createElement("div"); box.className="hints"; box.setAttribute("aria-hidden","true"); card.after(box); }
      const h=document.createElement("div"); h.className="hint"; h.textContent=tr("dragHint"); box.prepend(h); } });
}
function local(cv,e){ const r=cv.getBoundingClientRect(), k=360/r.width; return {x:(e.clientX-r.left)*k, y:(e.clientY-r.top)*k, k}; }
function zoneAt(cv,p){ return (hots.get(cv)||[]).find(z=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h); }
function setSlider(sl,v){ v=Math.max(+sl.min,Math.min(+sl.max,v)); const st=+(sl.step||1)||1; v=Math.round(v/st)*st;
  if(+sl.value!==v){ sl.value=v; sl.dispatchEvent(new Event("input")); if(Math.round(v)%Math.max(1,Math.round((sl.max-sl.min)/20))==0) haptic("selection"); } }
// Odznaka „wszystkie rysunki poruszone”: każdy rysunek ze strefą K.hot dotknięty (stuknięcie albo przesunięcie). Most: {type:"touched", all:true}, raz na lekcję.
const touched=new Set(); let touchedSent=false;
function markTouched(cv){ if(quiet||!hots.has(cv)) return; touched.add(cv);
  if(!touchedSent&&touched.size>=hots.size){ touchedSent=true; send({type:"touched", all:true}); } }
function touchCanvas(cv){
  const sec=cv.closest("section"); let st=null;
  cv.addEventListener("touchstart",e=>{ const t=e.touches[0], z=zoneAt(cv,local(cv,t)); if(z&&((z.drag&&z.drag.axis!="x")||(z.pull&&z.pull.axis=="y"))) e.preventDefault(); },{passive:false});
  cv.addEventListener("pointerdown",e=>{ const p=local(cv,e), z=zoneAt(cv,p);
    const sl=z&&z.drag?document.getElementById(z.drag.slider):sec.querySelector("input[type=range]");
    st={p, z, sl, v0:sl?+sl.value:0, moved:false, pulled:false, id:e.pointerId}; });
  cv.addEventListener("pointermove",e=>{ if(!st||e.pointerId!==st.id) return; const p=local(cv,e), dx=p.x-st.p.x, dy=p.y-st.p.y;
    if(!st.moved && Math.hypot(dx,dy)<8) return;
    const ax=(st.z&&st.z.drag&&st.z.drag.axis)||(st.z&&st.z.pull&&st.z.pull.axis)||"x";
    if(!st.moved){ if(ax=="x" && Math.abs(dy)>Math.abs(dx)){ st=null; return; } st.moved=true; try{cv.setPointerCapture(e.pointerId);}catch(_){} }
    const d=ax=="y"?dy:dx;
    if(st.z&&st.z.pull){ if(!st.pulled && d*(st.z.pull.dist<0?-1:1)>=Math.abs(st.z.pull.dist)){ st.pulled=true; st.z.pull.fn(); } return; }
    if(st.sl&&st.z&&st.z.drag&&st.z.drag.axis=="rot"){ const g=st.z.drag; let deg=Math.atan2(p.y-g.cy,p.x-g.cx)*180/Math.PI; while(deg<g.a0-(360-(g.a1-g.a0))/2) deg+=360; while(deg>=g.a0+360-(360-(g.a1-g.a0))/2) deg-=360;
      setSlider(st.sl, +st.sl.min+(deg-g.a0)/(g.a1-g.a0)*(+st.sl.max-+st.sl.min)); return; }
    if(st.sl){ const span=+st.sl.max-+st.sl.min, inv=st.z&&st.z.drag&&st.z.drag.invert?-1:1; setSlider(st.sl, st.v0+inv*d/300*span); } });
  const end=e=>{ if(!st||e.pointerId!==st.id) return; const s=st; st=null; markTouched(cv); if(s.moved) return;
    if(s.z&&s.z.tap){ haptic("light"); s.z.tap(); return; }
    if(s.z&&s.z.pull){ s.z.pull.fn(); return; }
    const tg=sec.querySelectorAll("button[id^=tg-]"); if(tg.length==1) tg[0].click(); };
  cv.addEventListener("pointerup",end); cv.addEventListener("pointercancel",()=>{ st=null; });
}
// ---------- quiz i koniec ----------
let score=0, total=0, skipped=false, finished=false, review=null, quiz=[];
const answers={}; // id sekcji quizu -> indeks wybranej odpowiedzi
function finish(){ const el=document.getElementById("end-score"); el.innerHTML="";
  if(review){ // tylko przegląd ukończonej lekcji: pokaż stary wynik, nie wysyłaj „done”
    const p=document.createElement("p"); p.className="sub";
    if(review.skipped||review.score==null) p.textContent=tr("skipped");
    else { const s=document.createElement("div"); s.className="score"; s.textContent=`${review.score}/${review.total}`; el.append(s); p.textContent=tr("yourScore"); }
    el.append(p); return; }
  if(skipped){ const p=document.createElement("p"); p.className="sub"; p.textContent=tr("skipped"); el.append(p); }
  else { const s=document.createElement("div"); s.className="score"; s.textContent=`${score}/${total}`; const p=document.createElement("p"); p.className="sub";
    p.textContent=score==total?(el.dataset.hi||tr("perfect")):score>=Math.ceil(total*.6)?tr("good"):tr("retry"); el.append(s,p); }
  if(!finished){ finished=true; clearTimeout(saveT); send({type:"done", score:skipped?null:score, total, skipped}); haptic("success"); } }

// ---------- zapis i wznawianie (most: {type:"state", data}) ----------
// Aplikacja trzyma stan w telefonie i przy otwarciu wstrzykuje go jako window.__WK_STATE.
let saveT=0, live=false;
function collect(){ const sl={}, tg={};
  document.querySelectorAll("main input[type=range][id]").forEach(e=>sl[e.id]=+e.value);
  for(const id in toggles) if(toggles[id].get()) tg[id]=true;
  return {v:1, cur:screens[cur].id, hist:hist.map(i=>screens[i].id), sl, tg, guess, answers, skipped}; }
function saveNow(){ clearTimeout(saveT); saveT=0; if(!live||quiet||finished||review) return; send({type:"state", data:collect()}); }
function saveSoon(ms=0){ if(!live||quiet||finished||review) return; if(ms&&saveT) return; clearTimeout(saveT); saveT=setTimeout(saveNow,ms); }
function pickGuess(i){ const q=document.getElementById("q-guess"); if(!q) return; const o=q.querySelectorAll(".opt"); if(!o[i]) return; guess=i;
  o.forEach(x=>x.classList.toggle("sel",x===o[i])); const sec=q.closest("section"), nx=sec.querySelector(".next"), note=sec.querySelector(".guess-note");
  if(nx) nx.disabled=false; if(note) note.hidden=false; }
function answer(sec,i){ if(sec.id in answers) return; const qq=sec.querySelector(".q"), ok=+qq.dataset.correct, fb=sec.querySelector(".fb"), nx=sec.querySelector(".next");
  const opts=[...qq.querySelectorAll(".opt")]; if(!opts[i]) return; answers[sec.id]=i; const good=i==ok; if(good&&quiz.includes(sec)) score++;
  haptic(good?"success":"warning");
  opts.forEach((o,j)=>{ o.disabled=true; if(j==ok) o.classList.add("good"); else if(j==i) o.classList.add("badc"); });
  fb.hidden=false; fb.innerHTML=""; const h=document.createElement("b"); h.textContent=good?tr("ok"):tr("no"); fb.append(h, document.createTextNode(good?fb.dataset.ok:fb.dataset.no));
  nx.disabled=false; }
function restore(st){ if(!st||st.v!==1||idx(st.cur)<0) return false; quiet=true;
  try{
    for(const id in (st.sl||{})){ const e=document.getElementById(id); if(e&&e.type=="range"){ e.value=st.sl[id]; e.dispatchEvent(new Event("input")); } }
    for(const id in (st.tg||{})) if(st.tg[id]) setToggle(id,true);
    if(typeof st.guess=="number"&&st.guess>=0) pickGuess(st.guess);
    for(const id in (st.answers||{})){ const sec=document.getElementById(id); if(sec&&sec.classList.contains("quiz")) answer(sec,+st.answers[id]); }
    skipped=!!st.skipped;
    hist=(st.hist||[]).map(idx).filter(i=>i>=0); show(idx(st.cur),false);
  } finally{ quiet=false; }
  return true; }
// ---------- ocena lekcji i „Zgłoś błąd” (most: {type:"rating", stars, difficulty}, {type:"report", screen}) ----------
let rate={stars:null, difficulty:null}, rateSent="", again=false;
function sendRating(){ if(rate.stars==null&&rate.difficulty==null) return; const k=JSON.stringify(rate); if(k==rateSent) return;
  rateSent=k; send({type:"rating", stars:rate.stars, difficulty:rate.difficulty}); }
function report(){ haptic("light"); send({type:"report", screen:again?"again":(screens[cur]||{}).id||""}); }
const FLAG='<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M3 19V2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 2.5h10.5l-2.4 4 2.4 4H3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
function feedbackUI(){
  const top=document.querySelector(".top"), close=document.getElementById("close");
  if(top&&!document.getElementById("report")){ const b=document.createElement("button"); b.className="round flag"; b.id="report";
    b.setAttribute("aria-label",tr("report")); b.innerHTML=FLAG; b.addEventListener("click",report);
    if(close&&close.parentNode==top) top.insertBefore(b,close); else top.append(b); }
  const fin=document.getElementById("finish"); if(!fin||document.getElementById("rate")) return;
  const box=el("div","well rate"); box.id="rate";
  box.append(el("p","rate-q",tr("like")));
  const stars=el("div","stars"); stars.setAttribute("role","radiogroup"); stars.setAttribute("aria-label",tr("rating"));
  const sb=[1,2,3,4,5].map(n=>{ const b=el("button","star","★"); b.setAttribute("role","radio"); b.setAttribute("aria-checked","false");
    b.setAttribute("aria-label",n+" / 5"); b.addEventListener("click",()=>{ haptic("selection"); rate.stars=n;
      sb.forEach((x,j)=>{ x.classList.toggle("on",j<n); x.setAttribute("aria-checked",j==n-1); }); thanks.hidden=false; }); stars.append(b); return b; });
  box.append(stars, el("p","rate-q",tr("difficulty")));
  const row=el("div","diff"), opts=[["easy",tr("easy")],["ok",tr("justRight")],["hard",tr("hard")]];
  const db=opts.map(([v,l])=>{ const b=el("button","chip",l); b.setAttribute("aria-pressed","false");
    b.addEventListener("click",()=>{ haptic("selection"); rate.difficulty=v; db.forEach(x=>{ const on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on); }); thanks.hidden=false; });
    row.append(b); return b; });
  const thanks=el("p","note rate-thanks",tr("thanks")); thanks.hidden=true; thanks.setAttribute("role","status");
  box.append(row, thanks);
  const rep=el("button","linkish",tr("reportEnd")); rep.id="report-end"; rep.addEventListener("click",report);
  fin.before(box, rep);
  onHide["s-end"]=sendRating; }

// ---------- koniec lekcji: „Jutro: …” i „Udostępnij” ----------
// window.__WK_NEXT={title,category,when:"tomorrow"|"soon"|"next"} wstrzykuje aplikacja (brak = bez karty).
const CAT_ICON={ // proste kształty bez emoji, rysowane kreską w kolorze akcentu
  kuchnia:'<path d="M5 11h14v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M3 11h18M9 7.5c0-1.5 1.5-1.5 1.5-3M13.5 7.5c0-1.5 1.5-1.5 1.5-3"/>',
  dom:'<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10v9.5h11V10M10.5 19.5v-5h3v5"/>',
  elektronika:'<path d="M13 3 6 13.5h5.5L10.5 21 18 10.5h-5.5z"/>',
  transport:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6"/>',
  ubrania:'<path d="M9 4 4 7l2 4 2-1v10h8V10l2 1 2-4-5-3a3 3 0 0 1-6 0z"/>',
  "świat":'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.6 5.2 3.6 8.5s-1 6.1-3.6 8.5M12 3.5C9.4 5.9 8.4 8.7 8.4 12s1 6.1 3.6 8.5"/>',
  historia:'<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4 8 5 8 8.5s-8 4.5-8 8.5M16 3.5c0 4-8 5-8 8.5"/>',
  "głowa":'<path d="M9.5 20.5v-3H7.5a2 2 0 0 1-2-2v-2.5L4 11.5l1.6-2.4A7 7 0 0 1 19 9.5c0 2.6-1.2 4.3-2.5 5.4v5.6"/><path d="M11 9.5a2 2 0 0 1 4 0c0 1.3-1.5 1.6-1.5 3"/>',
  inne:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'};
function catIcon(c){ const k=(c||"").toLowerCase(), map={kitchen:"kuchnia",home:"dom",electronics:"elektronika",clothing:"ubrania",clothes:"ubrania",world:"świat",swiat:"świat",nature:"świat",history:"historia","historia wynalazku":"historia",mind:"głowa",glowa:"głowa",brain:"głowa"};
  return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(CAT_ICON[map[k]||k]||CAT_ICON.inne)+'</svg>'; }
function teaserUI(fin){ const n=window.__WK_NEXT; if(!n||typeof n.title!="string"||!n.title||document.getElementById("next-card")) return;
  const label={tomorrow:tr("tomorrow"),soon:tr("soon"),next:tr("nextLesson")}[n.when]; if(!label) return;
  const card=el("div","next-card"); card.id="next-card"; card.setAttribute("role","note");
  const ic=el("div","next-ic"); ic.innerHTML=catIcon(n.category);
  const tx=el("div","next-tx"); tx.append(el("p","next-when",label), el("p","next-title",n.title));
  if(typeof n.category=="string"&&n.category) tx.append(el("p","next-cat",n.category));
  card.append(ic,tx); const anchor=document.getElementById("rate")||fin; anchor.before(card); }
// Obrazek do udostępnienia: pierwszy rysunek ekranu s-hook (albo pierwszy narysowany), PNG, max 1000 px szerokości.
function drawn(cv){ if(!cv.width||!cv.height) return false; try{ const t=document.createElement("canvas"); t.width=t.height=24;
  const c=t.getContext("2d"); c.drawImage(cv,0,0,24,24); const d=c.getImageData(0,0,24,24).data; for(let i=3;i<d.length;i+=4) if(d[i]>8) return true; }catch(e){} return false; }
function renderHidden(sec){ // ekran nigdy nie pokazany (np. po wznowieniu): narysuj go poza widokiem; zwraca sprzątanie
  const st=sec.getAttribute("style"), w=document.querySelector("main").getBoundingClientRect().width;
  sec.style.cssText=(st||"")+`;position:absolute;left:-10000px;top:0;width:${w}px;visibility:hidden`; sec.hidden=false;
  // rysunek stały (jak przy „ogranicz ruch”), żeby nie czekać na animację
  const mm=window.matchMedia; window.matchMedia=q=>/reduce/.test(q)?{matches:true,media:q}:mm.call(window,q);
  try{ if(onShow[sec.id]) onShow[sec.id](); }catch(e){} finally{ window.matchMedia=mm; }
  return ()=>{ try{ if(onHide[sec.id]) onHide[sec.id](); }catch(e){} sec.hidden=true; if(st!=null) sec.setAttribute("style",st); else sec.removeAttribute("style"); }; }
const frames=()=>new Promise(r=>{ let n=0; const t=setTimeout(r,250); const f=()=>{ if(++n>=3){ clearTimeout(t); r(); } else requestAnimationFrame(f); }; requestAnimationFrame(f); });
async function shareImage(){ const hook=document.getElementById("s-hook"), first=hook&&hook.querySelector("canvas"); let undo=null;
  if(first&&!drawn(first)&&hook.hidden){ const q=quiet; quiet=true; try{ undo=renderHidden(hook); await frames(); } finally{ quiet=q; } }
  try{ const cv=first&&drawn(first)?first:[...document.querySelectorAll("main section canvas")].find(drawn); if(!cv) return null;
    const k=Math.min(1,1000/cv.width), o=document.createElement("canvas"); o.width=Math.round(cv.width*k); o.height=Math.round(cv.height*k);
    o.getContext("2d").drawImage(cv,0,0,o.width,o.height); return o.toDataURL("image/png"); }
  catch(e){ return null; } finally{ if(undo) undo(); } }
function shareUI(fin){ if(document.getElementById("share")) return;
  const b=el("button","btn share",tr("share")); b.id="share";
  b.insertAdjacentHTML("afterbegin",'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5v10h14V11h-1"/></svg>');
  let busy=false; b.addEventListener("click",async()=>{ if(busy) return; busy=true; haptic("light");
    try{ const img=await shareImage(); send({type:"share", image:img||"", screen:(screens[cur]||{}).id||""}); } finally{ busy=false; } });
  const anchor=document.getElementById("report-end")||fin; anchor.before(b); }
// „Głębiej”: rozwinięcie sekcji <details> (bez „Źródła”/„Sources”). Most: {type:"deeper", i: numer sekcji w lekcji}, raz na sekcję.
function deeperUI(){ let n=0; document.querySelectorAll("main details").forEach(d=>{ const sm=d.querySelector("summary");
  if(!sm||/^\s*(źródła|sources|quellen|fuentes)/iu.test(sm.textContent)) return; const i=n++; let sent=false;
  d.addEventListener("toggle",()=>{ if(d.open&&!sent&&!quiet){ sent=true; send({type:"deeper", i}); } }); }); }
// Po rozwinięciu <details> treść ma być cała widoczna nad przyciskiem „Dalej” (decyzja Dominika 20.12.2026).
function detailsScroll(){ document.querySelectorAll("main details").forEach(d=>d.addEventListener("toggle",()=>{ if(!d.open) return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ const sec=d.closest("section"), nb=sec&&sec.querySelector(".btn.next"), r=d.getBoundingClientRect();
    const limit=(nb?nb.getBoundingClientRect().top:innerHeight)-16, top=Math.max(0,r.top-70);
    const dy=Math.min(r.bottom-limit, top); if(dy>0) window.scrollBy({top:dy, behavior:reduced()?"auto":"smooth"}); })); })); }
function endExtras(){ const fin=document.getElementById("finish"); if(!fin) return; teaserUI(fin); shareUI(fin); }

function el(tag,cls,txt){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt) e.textContent=txt; return e; }
// Ekran „Ta lekcja jest za Tobą” (window.__WK_DONE = {score,total,skipped})
function againScreen(done,st){ again=true; screens.forEach(s=>s.hidden=true); drawBar(progressAt(kinds,screens.length-1),done.skipped||done.score==null); back.classList.add("ghost");
  const d=el("div","again"), title=(document.querySelector("main>section h1")||{}).textContent||"";
  d.append(el("p","tag",tr("done")), el("h2",null,tr("behind")));
  if(title) d.append(el("p","sub",title));
  const w=el("div","well center");
  if(done.skipped||done.score==null) w.append(el("p","sub",tr("quizSkipped")));
  else { w.append(el("div","score",`${done.score}/${done.total}`), el("p","sub",tr("yourScore2"))); }
  d.append(w);
  const btn=(label,cls,fn)=>{ const b=el("button","btn"+(cls?" "+cls:""),label); b.addEventListener("click",()=>{ haptic("light"); fn(); }); d.append(b); };
  const leave=()=>{ d.remove(); again=false; live=true; };
  if(st) btn(tr("resume"),"primary",()=>{ leave(); if(!restore(st)) show(0,false); });
  btn(tr("again"),st?"":"primary",()=>{ leave(); send({type:"state", data:null}); hist=[]; show(0,false); });
  if(quiz.length) btn(tr("onlyQuiz"),"",()=>{ leave(); skipped=false; hist=[]; show(screens.indexOf(quiz[0]),false); });
  if(idx("s-fact")>=0) btn(tr("factSum"),"",()=>{ d.remove(); again=false; review=done; hist=[]; show(idx("s-fact"),false); });
  btn(tr("back"),"",()=>send({type:"close"}));
  document.querySelector("main").append(d); window.scrollTo(0,0); }

function start(){
  screens=[...document.querySelectorAll("main>section")]; buildBar(); back=document.getElementById("back");
  screens.forEach((s,i)=>s.hidden=i>0);
  document.querySelectorAll("main section canvas").forEach(touchCanvas);
  sliderRule();
  document.querySelectorAll(".next").forEach(b=>b.addEventListener("click",()=>{ haptic("light"); next(); }));
  back.addEventListener("click",()=>{ if(!hist.length) return; haptic("light"); show(hist.pop(),false); });
  feedbackUI(); endExtras(); deeperUI(); detailsScroll();
  document.getElementById("close").addEventListener("click",()=>{ saveNow(); sendRating(); send({type:"close"}); });
  document.getElementById("finish").addEventListener("click",()=>{ sendRating(); send({type:"close"}); });
  document.querySelectorAll("main input[type=range]").forEach(e=>e.addEventListener("input",()=>saveSoon(300)));
  document.addEventListener("visibilitychange",()=>{ if(document.visibilityState=="hidden"){ saveNow(); sendRating(); } });
  window.addEventListener("pagehide",()=>{ saveNow(); sendRating(); });
  window.addEventListener("resize",()=>{ const f=onShow[screens[cur].id]; if(f) f(); });
  const q=document.getElementById("q-guess");
  if(q){ const nx=q.closest("section").querySelector(".next"), note=q.closest("section").querySelector(".guess-note");
    q.querySelectorAll(".opt").forEach((b,i)=>b.addEventListener("click",()=>{ haptic("selection"); pickGuess(i); saveSoon(); })); }
  const tr0=testRange(kinds); quiz=tr0?screens.slice(...tr0):[]; total=quiz.length; // numer i wynik mają tylko pytania końcowego testu
  document.querySelectorAll("section.quiz").forEach(sec=>{ const n=quiz.indexOf(sec), tag=sec.querySelector(".tag"); if(tag&&n>=0) tag.textContent=tr("qOf",{n:n+1,t:total});
    sec.querySelectorAll(".q .opt").forEach((b,i)=>b.addEventListener("click",()=>{ answer(sec,i); saveSoon(); })); });
  const qs=document.getElementById("quiz-start"), sk=document.getElementById("quiz-skip");
  if(qs) qs.addEventListener("click",()=>{ haptic("light"); skipped=false; show(screens.indexOf(quiz[0])); });
  if(sk) sk.addEventListener("click",()=>{ haptic("light"); skipped=true; show(idx("s-fact")); });
  show(0,false);
  // zrzuty: #id-ekranu?v=wartość-suwaka (bez wznawiania i bez ekranu ukończonej lekcji)
  const h=location.hash.slice(1), i=idx(h), st=window.__WK_STATE||null, done=window.__WK_DONE||null;
  if(i>0){ show(i,false); const v=new URLSearchParams(location.search).get("v");
    if(v!==null){ const sl=screens[i].querySelector("input[type=range]"); if(sl){ sl.value=v; sl.dispatchEvent(new Event("input")); } } }
  else if(done) againScreen(done,st);
  else { restore(st); live=true; }
  send({type:"ready"});
}
window.K={C,rr,emboss,inset,text,callout,arrow,setup,reduced,haptic,send,bind,toggle,setToggle,fill,hot,saveNow,onShow,onHide,start,testRange,progressAt,get guess(){return guess;}};
})();
