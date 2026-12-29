/* Home page: texts, and the three lights that switch on and off. */
(function(){var S=window.RGB_TEXT,L=[].slice.call(document.querySelectorAll("#lights .l")),on=[1,1,1],me=document.getElementById("me"),say=document.getElementById("say"),used=false;
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
function says(){return on[0]&&on[1]&&on[2]?S.sub:S.off[on.map(function(v,j){return v?"":j}).join("")]}
L.forEach(function(l,k){l.onclick=function(){stop();me.classList.remove('gone');me.setAttribute('aria-pressed','true');on[k]=on[k]?0:1;l.setAttribute("aria-pressed",!!on[k]);l.style.setProperty("--a",on[k]);
 me.style.color=on[0]||on[1]||on[2]?"#0c0d11":"#f4f5f7";say.textContent=says()}});
// the person in the middle can be tapped too
function you(){stop();var g=me.classList.toggle("gone");me.setAttribute("aria-pressed",!g);say.textContent=g?S.noyou:says()}
me.classList.add("tap");me.setAttribute("role","button");me.setAttribute("tabindex","0");me.setAttribute("aria-pressed","true");me.setAttribute("aria-label",S.me);me.onclick=you;
me.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();you()}};

/* Opening: the person walks from the edge into the white (Day 1 to Day 30), then a finger taps each circle once.
   The first real tap ends both. Nothing moves for people who ask for less motion. */
var b=me.querySelector("b"),box=document.getElementById("lights"),walk=null,hop=null,T=[],f=null;
function later(fn,ms){T.push(setTimeout(fn,ms))}
function stop(){if(used)return;used=true;T.forEach(clearTimeout);if(walk)walk.cancel();if(hop)hop.cancel();b.textContent=S.me;me.classList.remove("trip");if(f)f.remove();L.forEach(function(l,k){l.style.setProperty("--a",on[k])})}
if(!me.animate||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
function day(n){b.textContent=S.day+" "+n}
var WAIT=1100,GO=3600;
me.classList.add("trip");day(1);
walk=me.animate([{left:"29%",top:"44%"},{left:"36%",top:"50%",offset:.4},{left:"50%",top:"55%"}],{duration:GO,delay:WAIT,easing:"ease-in-out",fill:"backwards"});
hop=me.querySelector("svg").animate([{transform:"none"},{transform:"translateY(-9%) rotate(-5deg)"},{transform:"none"},{transform:"translateY(-9%) rotate(5deg)"},{transform:"none"}],{duration:900,delay:WAIT,iterations:GO/900});
(function tick(){if(used)return;var p=walk.effect.getComputedTiming().progress;if(walk.playState==="finished"){arrive();return}day(1+Math.round(29*(p||0)));requestAnimationFrame(tick)})();
function arrive(){day(30);hop=me.querySelector("svg").animate([{transform:"scale(1)"},{transform:"scale(1.22)"},{transform:"scale(1)"}],{duration:600,easing:"ease-out"});
 later(function(){b.textContent=S.me;me.classList.remove("trip")},2600);later(function(){tap(0)},3200)}
var P=[["70%","20%"],["22%","66%"],["80%","62%"]],ORDER=[2,1,0];
function tap(n){if(n>2){f.remove();f=null;return}var k=ORDER[n];
 if(!f){f=document.createElement("div");f.id="finger";f.setAttribute("aria-hidden","true");f.innerHTML='<i></i><svg viewBox="0 0 32 40"><path d="M10 21V6.500a3.500 3.500 0 0 1 7 0V17l8.500 2.200a4 4 0 0 1 3 4.300L27.500 31a7 7 0 0 1-7 6h-4.700a7 7 0 0 1-5.800-3L3.700 24.700a2.900 2.900 0 0 1 4.500-3.600z"/></svg>';box.appendChild(f)}
 f.style.left=P[k][0];f.style.top=P[k][1];f.className="";void f.offsetWidth;f.className="go";
 later(function(){L[k].style.setProperty("--a",.12)},750);later(function(){L[k].style.setProperty("--a",1)},1750);later(function(){tap(n+1)},2700)}
})();
