/* "Download app" button: shown in a browser, never inside the installed app.
   Where the browser can install by itself it does; elsewhere the button explains the two taps it takes. */
(function(){
var ev=null,b=null,S={
en:{b:"Download app",h:"Put RGB Health on your home screen",ios:["Tap the Share button in your browser.","Choose “Add to Home Screen”, then “Add”."],and:["Open the browser menu (⋮).","Choose “Add to Home screen” or “Install app”."],pc:["Open this page in Chrome or Edge.","Click the install icon at the right end of the address bar."],x:"Got it"},
pt:{b:"Descarregar a app",h:"Ponha a RGB Health no ecrã principal",ios:["Toque no botão Partilhar do navegador.","Escolha “Adicionar ao ecrã principal” e depois “Adicionar”."],and:["Abra o menu do navegador (⋮).","Escolha “Adicionar ao ecrã principal” ou “Instalar app”."],pc:["Abra esta página no Chrome ou no Edge.","Clique no ícone de instalação, à direita na barra de endereço."],x:"Percebi"},
de:{b:"App herunterladen",h:"RGB Health auf den Startbildschirm legen",ios:["Tippen Sie im Browser auf „Teilen“.","Wählen Sie „Zum Home-Bildschirm“ und dann „Hinzufügen“."],and:["Öffnen Sie das Browsermenü (⋮).","Wählen Sie „Zum Startbildschirm hinzufügen“ oder „App installieren“."],pc:["Öffnen Sie diese Seite in Chrome oder Edge.","Klicken Sie rechts in der Adressleiste auf das Installationssymbol."],x:"Verstanden"}
}[window.BGB_LANG||"en"];
function app(){return navigator.standalone===true||["standalone","fullscreen","minimal-ui"].some(function(m){return matchMedia("(display-mode: "+m+")").matches})}
// this can fire before the page is ready, so listen straight away
addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e});
addEventListener("appinstalled",function(){ev=null;hide()});
function hide(){if(b)b.hidden=true;document.documentElement.classList.remove("getapp")}
function steps(){var u=navigator.userAgent,k=/iPhone|iPad|iPod/.test(u)||(/Mac/.test(u)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(u)?"and":"pc",d=document.getElementById("getdlg");
 if(!d){d=document.createElement("dialog");d.id="getdlg";d.setAttribute("aria-labelledby","geth");var h=document.createElement("h2");h.id="geth";h.textContent=S.h;d.appendChild(h);var o=document.createElement("ol");S[k].forEach(function(t){var l=document.createElement("li");l.textContent=t;o.appendChild(l)});d.appendChild(o);
  var x=document.createElement("button");x.type="button";x.className="btn";x.textContent=S.x;x.onclick=function(){d.close()};d.appendChild(x);d.onclick=function(e){if(e.target===d)d.close()};document.body.appendChild(d)}
 d.showModal()}
document.addEventListener("DOMContentLoaded",function(){b=document.getElementById("getapp");if(!b||app())return;
 b.querySelector("span").textContent=S.b;b.hidden=false;document.documentElement.classList.add("getapp");
 b.onclick=function(){if(!ev)return steps();var e=ev;ev=null;e.prompt();e.userChoice.then(function(r){if(r.outcome==="accepted")hide()})}});
})();
