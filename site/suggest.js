/* Test period: a floating button under the language menu. What people write goes to the staff page, with the page it was written on. */
(function(){
var S={en:{b:"Suggest an improvement",h:"What should we improve?",p:"Write it as you notice it. Please leave out names and health details.",s:"Send",x:"Close",w:"Sending…",k:"Thank you. We got it.",e:"It didn't send. Check your connection and try again."},
pt:{b:"Sugerir uma melhoria",h:"O que devemos melhorar?",p:"Escreva assim que reparar. Por favor, não inclua nomes nem dados de saúde.",s:"Enviar",x:"Fechar",w:"A enviar…",k:"Obrigado. Recebemos a sua sugestão.",e:"Não foi enviado. Verifique a ligação e tente de novo."},
de:{b:"Verbesserung vorschlagen",h:"Was sollen wir verbessern?",p:"Schreiben Sie es auf, sobald es Ihnen auffällt. Bitte keine Namen oder Gesundheitsdaten.",s:"Senden",x:"Schließen",w:"Wird gesendet…",k:"Danke, ist angekommen.",e:"Das wurde nicht gesendet. Prüfen Sie die Verbindung und versuchen Sie es noch einmal."}}[window.BGB_LANG||"en"];
var K="rgb_suggest",d=null,b=document.createElement("button");b.id="sug";b.type="button";b.title=S.b;b.setAttribute("aria-label",S.b);
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H11l-5 4.5V16H4z"/><path d="M12 7v6M9 10h6"/></svg>';
function draft(v){try{if(v===undefined)return sessionStorage.getItem(K)||"";sessionStorage.setItem(K,v)}catch(e){return""}}
// which screen it is about: the page, and in the assessment also the step; never the answers
function where(){var p=(location.pathname.split("/").pop()||"index.html").replace(".html","")||"index",a=document.getElementById("app"),m=a&&a.getAttribute("data-mode"),n=document.getElementById("num");
 if(p==="check"&&m)p+=" / "+m+(m==="quiz"&&n?" "+parseInt(n.textContent,10):"");
 if(p==="book")for(var i=1;i<5;i++){var s=document.getElementById("st"+i);if(s&&!s.hidden)p+=" / step "+i}return p.slice(0,60)}
function open(){if(!d){d=document.createElement("dialog");d.id="sugdlg";d.setAttribute("aria-labelledby","sugh");
  d.innerHTML='<form><h2 id="sugh"></h2><p></p><textarea id="sugt" rows="5" required minlength="3" maxlength="1000" aria-labelledby="sugh"></textarea><p id="sugm" role="status"></p><button class="btn" type="submit"></button><button class="txt" type="button"></button></form>';
  var f=d.firstChild,t=f.querySelector("textarea"),m=f.querySelector("#sugm"),s=f.querySelector(".btn");f.querySelector("h2").textContent=S.h;f.querySelector("p").textContent=S.p;s.textContent=S.s;f.querySelector(".txt").textContent=S.x;
  f.querySelector(".txt").onclick=function(){d.close()};d.onclick=function(e){if(e.target===d)d.close()};t.oninput=function(){draft(t.value);m.textContent=""};
  f.onsubmit=async function(e){e.preventDefault();var v=t.value.trim(),ok=false;if(v.length<3)return;s.disabled=true;m.textContent=S.w;
   try{var r=await fetch("https://gfzqvaumziuiwfrwhhes.supabase.co/rest/v1/suggestions",{method:"POST",headers:{apikey:"sb_publishable_NxmiKUulD7hNH6CkUsEwIA_ki8EDWyC","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({message:v,page:where(),lang:window.BGB_LANG||"en",device:matchMedia("(max-width:760px)").matches?"mobile":"desktop"})});ok=r.ok}catch(x){}
   s.disabled=false;m.textContent=ok?S.k:S.e;if(ok){t.value="";draft("")}};
  document.body.appendChild(d);t.value=draft()}
 d.querySelector("#sugm").textContent="";d.showModal();d.querySelector("textarea").focus()}
b.onclick=open;
// sits right under the language menu (or under the download button on phones) and keeps that place while the page scrolls
function place(){var y=0;["lang","getapp"].forEach(function(i){var e=document.getElementById(i);if(e&&!e.hidden&&(i==="lang"||innerWidth<=760))y=Math.max(y,e.getBoundingClientRect().bottom+scrollY)});b.style.top=Math.min(y||110,innerHeight*.4)+8+"px"}
function go(){document.body.appendChild(b);place();addEventListener("resize",place);addEventListener("load",place);if(document.fonts)document.fonts.ready.then(place)}
if(document.readyState==="complete")go();else document.addEventListener("DOMContentLoaded",function(){setTimeout(go,0)});
})();
