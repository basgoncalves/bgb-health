/* "Download app" button: shown in a browser, never inside the installed app.
   Where the browser can install by itself it does; elsewhere the button explains the two taps it takes. */
(function(){
var ev=null,b=null,S={
en:{off:"You're offline. The assessment works; booking and sending need internet.",b:"Download app",h:"Put RGB Health on your home screen",ios:["Tap the Share button in your browser.","Choose “Add to Home Screen”, then “Add”."],and:["Open the browser menu (⋮).","Choose “Add to Home screen” or “Install app”."],pc:["Open this page in Chrome or Edge.","Click the install icon at the right end of the address bar."],x:"Got it",s:"Share RGB Health",m:"RGB Health - try our 2 minute assessment",c:"Link copied"},
pt:{off:"Está offline. A avaliação funciona; marcar e enviar precisam de internet.",b:"Descarregar a app",h:"Ponha a RGB Health no ecrã principal",ios:["Toque no botão Partilhar do navegador.","Escolha “Adicionar ao ecrã principal” e depois “Adicionar”."],and:["Abra o menu do navegador (⋮).","Escolha “Adicionar ao ecrã principal” ou “Instalar app”."],pc:["Abra esta página no Chrome ou no Edge.","Clique no ícone de instalação, à direita na barra de endereço."],x:"Percebi",s:"Partilhar a RGB Health",m:"RGB Health - experimenta a nossa avaliação de 2 minutos",c:"Link copiado"},
de:{off:"Sie sind offline. Der Check funktioniert; Buchen und Senden brauchen Internet.",b:"App herunterladen",h:"RGB Health auf den Startbildschirm legen",ios:["Tippen Sie im Browser auf „Teilen“.","Wählen Sie „Zum Home-Bildschirm“ und dann „Hinzufügen“."],and:["Öffnen Sie das Browsermenü (⋮).","Wählen Sie „Zum Startbildschirm hinzufügen“ oder „App installieren“."],pc:["Öffnen Sie diese Seite in Chrome oder Edge.","Klicken Sie rechts in der Adressleiste auf das Installationssymbol."],x:"Verstanden",s:"RGB Health teilen",m:"RGB Health - probier unseren 2-Minuten-Check",c:"Link kopiert"}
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
// share the app: the phone's own share menu, or the link copied where there is none
function share(){var u=new URL("./",location.href).href,o=document.getElementById("shared");
 function copy(){var p=navigator.clipboard&&navigator.clipboard.writeText(u);(p||Promise.reject()).then(function(){o.textContent=S.c},function(){o.textContent=u}).then(function(){setTimeout(function(){o.textContent=""},o.textContent===u?8000:2200)})}
 if(navigator.share)navigator.share({title:"RGB Health",text:S.m,url:u}).catch(function(e){if(e.name!=="AbortError")copy()});else copy()}
// works without internet: sw.js keeps the pages. The camera files (20 MB) are kept ahead of time only in the installed app on Wi-Fi
if("serviceWorker"in navigator&&location.protocol!=="file:")addEventListener("load",function(){navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(function(){return navigator.serviceWorker.ready}).then(function(r){if(!navigator.onLine)return;r.active.postMessage("keep");
 var n=navigator.connection;if(app()){if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();if(n&&n.type==="wifi"&&!n.saveData)r.active.postMessage("camera")}}).catch(function(){})});
function line(){var t=document.getElementById("offl");if(navigator.onLine){if(t)t.remove();return}if(t)return;t=document.createElement("p");t.id="offl";t.setAttribute("role","status");t.textContent=S.off;document.body.insertBefore(t,document.body.firstChild)}
addEventListener("online",line);addEventListener("offline",line);
document.addEventListener("DOMContentLoaded",function(){line();var h=document.getElementById("shareapp");if(h){h.setAttribute("aria-label",S.s);h.title=S.s;h.onclick=share}
b=document.getElementById("getapp");if(!b||app())return;
 b.querySelector("span").textContent=S.b;b.hidden=false;document.documentElement.classList.add("getapp");
 b.onclick=function(){if(!ev)return steps();var e=ev;ev=null;e.prompt();e.userChoice.then(function(r){if(r.outcome==="accepted")hide()})}});
})();
