/* Home page: texts, and the three lights that switch on and off. */
(function(){var S=window.RGB_TEXT,L=[].slice.call(document.querySelectorAll("#lights .l")),on=[1,1,1],me=document.getElementById("me");
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
L.forEach(function(l,k){l.onclick=function(){on[k]=on[k]?0:1;l.setAttribute("aria-pressed",!!on[k]);l.style.setProperty("--a",on[k]);
 me.style.color=on[0]||on[1]||on[2]?"#0c0d11":"#f4f5f7";
 document.getElementById("say").textContent=S.off[on.map(function(v,j){return v?"":j}).join("")]}});
})();
