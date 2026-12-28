/* Home page: texts, and the three lights that switch on and off. */
(function(){var S=window.RGB_TEXT,L=[].slice.call(document.querySelectorAll("#lights .l")),on=[1,1,1],me=document.getElementById("me");
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
L.forEach(function(l,k){l.onclick=function(){me.classList.remove('gone');me.setAttribute('aria-pressed','true');on[k]=on[k]?0:1;l.setAttribute("aria-pressed",!!on[k]);l.style.setProperty("--a",on[k]);
 me.style.color=on[0]||on[1]||on[2]?"#0c0d11":"#f4f5f7";
 document.getElementById("say").textContent=S.off[on.map(function(v,j){return v?"":j}).join("")]}});
// the person in the middle can be tapped too
function says(){return on[0]&&on[1]&&on[2]?S.sub:S.off[on.map(function(v,j){return v?"":j}).join("")]}
function you(){var g=me.classList.toggle("gone");me.setAttribute("aria-pressed",!g);document.getElementById("say").textContent=g?S.noyou:says()}
me.classList.add("tap");me.setAttribute("role","button");me.setAttribute("tabindex","0");me.setAttribute("aria-pressed","true");me.onclick=you;
me.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();you()}};
})();
