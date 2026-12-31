/* Health assessment: one page of questions per area, one page of complaints, an optional squat check with the camera, and a report as a PDF.
   Answers are kept only in this browser. The camera picture is analysed here and never stored or sent. */
(function(){
var S=window.RGB_TEXT,$=function(i){return document.getElementById(i)},app=$("app"),st=$("lights"),L=[].slice.call(st.querySelectorAll(".l")),ans=[],pick=[],meal=null,iss=[[],[],[]],i=0,KEY="rgb_check3",saved=null;
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
document.title=S.tq+" · RGB Health";
try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.a&&o.a.length===9)saved=o}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}
function sum(a){var s=[0,0,0];a.forEach(function(v,k){s[k%3]+=v});return s}
function lit(a){glow(sum(a).map(function(v){return .1+.9*v/9}))}
// while answering, every answer lights its circle a step, a better one a bigger step; the report shows the score alone
function step(){var n=[0,0,0],s=sum(ans);ORD.forEach(function(o,k){n[k]=o.filter(done).length/o.length});glow(n.map(function(v,k){return .08+.52*v+.4*s[k]/9}))}
function done(k){return k==="M"?meal!=null:pick[k]!=null}
function glow(v){L.forEach(function(l,k){l.style.setProperty("--a",v[k])});$("me").style.color=.3*v[0]+.59*v[1]+.11*v[2]>.45?"#0c0d11":"#f4f5f7"}
// one position for both the map and the colour: level scores sit in the middle, a stronger area pulls towards its circle
var P=[[50,32],[32,63],[68,63]],C=[50,52.7];
function pull(s){var p=s.map(function(v){return Math.pow(v,2.5)}),T=p[0]+p[1]+p[2];return p.map(function(v){return T?v/T:1/3})}
function spot(s){var w=pull(s),m=C.slice();P.forEach(function(q,k){m[0]+=w[k]*1.5*(q[0]-C[0]);m[1]+=w[k]*1.5*(q[1]-C[1])});return m}
// near the middle the colour is white like the map there, and it gets stronger with the distance; brightness follows the best score
function mix(s){var w=pull(s),m=spot(s),f=Math.pow(Math.min(1,Math.max(0,(Math.hypot(m[0]-C[0],m[1]-C[1])-4)/12)),1.6),M=Math.max.apply(0,w),n=Math.min.apply(0,w),V=255*(.55+.45*Math.min(1,Math.max.apply(0,s)/7));return w.map(function(v){return Math.round(V*(1-.96*f*(M>n?(M-v)/(M-n):0)))})}
function dark(c){return .2126*Math.pow(c[0]/255,2.2)+.7152*Math.pow(c[1]/255,2.2)+.0722*Math.pow(c[2]/255,2.2)<.18}
function name(c){var M=Math.max.apply(0,c),m=Math.min.apply(0,c),d=M-m;if(d/M<.2)return M>210?"white":"grey";
 var h=M===c[0]?((c[1]-c[2])/d+6)%6:M===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;h*=60;
 return h<14||h>=345?"red":h<44?"orange":h<72?"yellow":h<155?"green":h<200?"cyan":h<250?"blue":h<290?"violet":"pink"}
function mode(m,f){app.setAttribute("data-mode",m);["quiz","issues","offer","cam","result"].forEach(function(k){$(k).hidden=k!==m});if(f){$(f).focus({preventScroll:true});window.scrollTo(0,0)}}
// one page per area. Question k belongs to area k%3; "M" is the number of meals: asked and reported, not scored
var ORD=[[0,3,6],["M",4,1,7],[2,5,8]];
function ask(first){var b=$("opts");$("num").textContent=(i+1)+" "+S.of+" 4";$("num").className="k"+i;$("qh").textContent=S.n[i];b.textContent="";b.className="k"+i;st.classList.remove("one");
 $("back").hidden=i===0;$("last").hidden=!(i===0&&saved);L.forEach(function(l){l.disabled=true;l.removeAttribute("aria-pressed")});
 ORD[i].forEach(function(k){var M=k==="M",q=M?S.mq:S.q[k],f=el("fieldset","qq"),d=el("div","qo");f.appendChild(el("legend","",q[0]));
  q.slice(1).forEach(function(o,n){var l=el("label"),r=el("input");r.type="radio";r.name="q"+k;r.checked=(M?meal:pick[k])===n;
   r.onchange=function(){if(M)meal=n;else{ans[k]=o[1];pick[k]=n}step();next(true)};l.appendChild(r);l.appendChild(el("span","",M?o:o[0]));d.appendChild(l)});
  f.appendChild(d);b.appendChild(f)});
 step();next(false);mode("quiz",first?null:"qh")}
// a question appears once the one before it is answered; the answered ones stay and can be changed
function next(move){var open=true,neu=null,F=$("opts").children;ORD[i].forEach(function(k,n){if(open&&F[n].hidden)neu=F[n];if(open||!F[n].hidden)F[n].hidden=!open;if(!done(k))open=false});
 if(open&&$("qgo").hidden)neu=$("qgo");$("qgo").hidden=!open;
 if(move&&neu){neu.classList.add("neu");neu.scrollIntoView({block:neu.id?"end":"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}}
$("qgo").onclick=function(){i++;i<3?ask():issues()};
$("back").onclick=function(){if(i>0){i--;ask()}};
$("last").onclick=function(){result()};
$("skip").onclick=function(){finish(null)};
$("again").onclick=function(){ans=[];pick=[];meal=null;iss=[[],[],[]];i=0;ask()};
// last page: what bothers you, all three areas together
function issues(){st.classList.remove("one");var u=$("chips");u.textContent="";step();
 S.iss.forEach(function(list,k){var g=el("div","ig k"+k),h=el("h3","",S.n[k]),d=el("div","ic");h.id="ig"+k;g.setAttribute("role","group");g.setAttribute("aria-labelledby",h.id);g.appendChild(h);
  list.forEach(function(x,n){var b=el("button","chip",x);b.type="button";b.setAttribute("aria-pressed",iss[k].indexOf(n)>=0);
   b.onclick=function(){var p=iss[k].indexOf(n);p<0?iss[k].push(n):iss[k].splice(p,1);b.setAttribute("aria-pressed",p<0)};d.appendChild(b)});g.appendChild(d);u.appendChild(g)});
 mode("issues","ih")}
$("iback").onclick=function(){i=2;ask()};
$("igo").onclick=function(){$("cw2").hidden=!iss[2].length;lit(ans);L.forEach(function(l){l.disabled=true;l.removeAttribute("aria-pressed")});mode("offer","oh")};
function finish(cam){saved={a:ans.slice(),j:pick[8],n:meal,x:iss,cam:cam,t:Date.now()};save();count();result()}
// report
function areas(){return[0,1,2].map(function(k){var ix=[k,k+3,k+6],a=saved.a,hi=ix.filter(function(x){return a[x]===3})[0],lo=ix.reduce(function(p,x){return a[x]<a[p]?x:p});
 return{good:hi===undefined?"":S.fb[hi][0],tip:a[lo]===3?S.keep:lo===0&&a[0]===2?S.long:lo===8?S.job[saved.j]:S.fb[lo][1],
 said:(k===1&&saved.n!=null?S.ml[saved.n]+(saved.x[1].length?" ":""):"")+(k===2&&saved.x[2].length?S.pre:"")+saved.x[k].slice().sort().map(function(n){return S.iss[k][n]}).join(", ")+(saved.x[k].length?".":"")+(k===0&&saved.x[0].indexOf(2)>=0&&saved.x[0].indexOf(3)>=0?" "+S.snore:"")+(k===2&&saved.x[2].length?" "+S.hurt:"")}})}
// reference ranges [low, high, scale start, scale end]
// depth: BioScout's healthy-adult band (src/assess.js). load: Glitsch 2022, 2.6 +- 0.4 BW; knee-implant studies about 2 to 3.
// power: rising from a chair as fast as possible, mean +- SD at 18-29 years 6.6 +- 1.7 (men), 6.8 +- 1.4 (women), Campitelli et al., PMC10209912
var REF=[[100,130,50,150],[2,3,0,5],[5,8,0,14]];
// sleep and protein are answered as ranges, so the user is drawn as a span: [question, reference, span per score 0-3]
// sleep: 7-9 h for adults, National Sleep Foundation 2015. protein: EFSA 0.83 g/kg a day, about 58 g at 70 kg, or two to three portions of 20 to 30 g
var RNG=[{q:0,r:[7,9,4,12],u:[[4,6],[6,7],[9,12],[7,9]]},{q:4,r:[2,3,0,4],u:[[0,.2],[.2,.8],[.9,1.1],[2,4]]}];
function rng(k){var R=RNG[k],v=saved.a[R.q],o=S.q[R.q].slice(1).filter(function(x){return x[1]===v})[0];return{title:S.rt[k],val:o[0],ref:S.ref+": "+S.rr[k],zone:S.rr[k].replace(/ \(.*/,""),ok:v===3,r:R.r,u:R.u[v]}}
// one picture for every number: you stand on the line, and the lit zone is where healthy adults are
var ICON='<svg viewBox="0 0 48 44" aria-hidden="true"><circle cx="24" cy="8" r="7"/><path d="M6 11c1 9 8 14 18 14s17-5 18-14M24 25v16"/></svg>';
function pos(r,x){return Math.max(0,Math.min(100,(x-r[2])/(r[3]-r[2])*100))}
function row(c,at,x){var d=el("div","gl "+c),a=el("i"),e=el("i");a.style.flexGrow=at;e.style.flexGrow=100-at;d.appendChild(a);d.appendChild(x);d.appendChild(e);return d}
function gauge(title,val,unit,ok,ref,r,u){var g=el("div","gauge");g.appendChild(el("h3","",title));if(u!=null){
  var w=u.length?u:[u,u],m=(pos(r,w[0])+pos(r,w[1]))/2,v=el("b","gv",val);if(unit)v.appendChild(el("small",unit==="°"?"deg":"",unit));if(ok){var o=el("u","ok","✓");o.setAttribute("aria-hidden","true");v.appendChild(o)}g.appendChild(row("you",m,v))}
 var b=el("div","gb"),z=el("i","gz");b.setAttribute("aria-hidden","true");z.style.left=pos(r,r[0])+"%";z.style.width=pos(r,r[1])-pos(r,r[0])+"%";b.appendChild(z);b.appendChild(el("i","gt"));
 if(u!=null){var s=el("i",u.length?"gs":"gd");s.style.left=u.length?pos(r,w[0])+"%":"clamp(8px,"+m+"%,calc(100% - 8px))";if(u.length)s.style.width=pos(r,w[1])-pos(r,w[0])+"%";b.appendChild(s);var f=el("span","gf");f.style.left="clamp(12px,"+m+"%,calc(100% - 12px))";f.innerHTML=ICON;b.appendChild(f)}
 g.appendChild(b);var t=el("span");t.appendChild(document.createTextNode(S.hr+" "));t.appendChild(el("b","",ref));g.appendChild(row("ref",pos(r,(r[0]+r[1])/2),t));return g}
var SRC=[["National Sleep Foundation 2015","https://pubmed.ncbi.nlm.nih.gov/29073412/"],["EFSA","https://www.efsa.europa.eu/en/press/news/120209"],["BioScout","https://basgoncalves.github.io/bioscout-web/"],["Glitsch et al. 2022","https://doi.org/10.3390/app12010255"],["Campitelli et al.","https://pmc.ncbi.nlm.nih.gov/articles/PMC10209912"]];
function srcs(){return SRC.slice(0,saved.cam?5:2).map(function(x,k){return[[S.n[0],S.prot].concat(S.m)[k]].concat(x)})}
// the three circles with the person placed by the scores
function map(w){var c=document.createElement("canvas"),x=c.getContext("2d"),u=w/100,s=sum(saved.a);c.width=w;c.height=Math.round(95*u);
 x.globalCompositeOperation="screen";["#ff3b30","#00d26a","#2f6bff"].forEach(function(f,k){x.fillStyle=f;x.beginPath();x.arc(P[k][0]*u,P[k][1]*u,32*u,0,7);x.fill()});x.globalCompositeOperation="source-over";
 var font=function(z){x.font="700 "+z*u+"px Archivo,system-ui,sans-serif"};x.fillStyle="#0c0d11";x.textAlign="center";x.textBaseline="middle";font(4.6);[[50,7.5],[23,80],[77,80]].forEach(function(q,k){x.fillText(S.n[k],q[0]*u,q[1]*u)});
 var m=spot(s);
 x.fillStyle="#fff";x.strokeStyle="#0c0d11";x.lineWidth=.9*u;x.beginPath();x.arc(m[0]*u,m[1]*u,9.5*u,0,7);x.fill();x.stroke();
 x.save();x.translate(m[0]*u,(m[1]-6.6)*u);x.scale(.2*u,.2*u);x.fillStyle="#0c0d11";x.beginPath();x.arc(0,8,7,0,7);x.fill();x.lineWidth=7;x.lineCap="round";x.stroke(new Path2D("M-18 11c1 9 8 14 18 14s17-5 18-14M0 25v16"));x.restore();
 font(3.6);x.fillStyle="#0c0d11";x.fillText(S.me,m[0]*u,(m[1]+5.6)*u);return c}
// the three squat numbers: [title, value, unit, explanation]
function nums(){var c=saved.cam,f=function(v){return v==null?"–":v.toLocaleString(window.BGB_LOCALE||"en-GB")};return[c.depth,c.load,c.power].map(function(v,k){return[S.m[k],f(v),v==null?"":S.mu[k],v==null?S.slow:S.mt[k],S.ref+": "+REF[k][0]+" "+S.to+" "+REF[k][1]+(k?" "+S.mu[k]:"°"),v,REF[k][0]+" "+S.to+" "+REF[k][1]+(k?"":"°"),v!=null&&v>=REF[k][0]&&v<=REF[k][1]]})}
function lead(s){var M=Math.max.apply(0,s),m=Math.min.apply(0,s);return m>=8?S.all:M===m?S.level:S.best+": "+S.lc.filter(function(x,k){return s[k]===M}).join(S.and)+". "+S.turn+": "+S.lc[s.indexOf(m)]+"."}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function result(){var s=sum(saved.a),c=mix(s),css="rgb("+c+")",u=$("areas");lit(saved.a);$("mix").style.background=css;$("me").style.color=dark(c)?"#fff":"#0c0d11";app.style.setProperty("--mine",css);app.style.setProperty("--on",dark(c)?"#fff":"#0c0d11");
 $("rh").textContent=S.you+" "+S.c[name(c)]+".";$("rp").textContent=lead(s);u.textContent="";
 areas().forEach(function(a,k){var li=el("li","k"+k),h=el("div","ah"),b=el("i"),d=el("details","fold");h.appendChild(el("b","",S.n[k]));b.setAttribute("aria-hidden","true");for(var j=0;j<9;j++)b.appendChild(el("u",j<s[k]?"on":""));h.appendChild(b);h.appendChild(el("span","",s[k]+"/9"));li.appendChild(h);
  if(k<2){var x=rng(k);li.appendChild(gauge(x.title,x.val,"",x.ok,x.zone,x.r,x.u))}
  d.appendChild(el("summary","",S.tips));[[S.said,a.said],[S.well,a.good],[S.next,a.tip]].forEach(function(q){if(!q[1])return;var p=el("p");p.appendChild(el("small","",q[0]));p.appendChild(document.createTextNode(q[1]));d.appendChild(p)});li.appendChild(d);u.appendChild(li)});
 var sr=$("srcs");sr.textContent=S.srct+": ";srcs().forEach(function(x,k,all){sr.appendChild(document.createTextNode(x[0]+", "));var a=el("a","",x[1]);a.href=x[2];a.target="_blank";a.rel="noopener";sr.appendChild(a);sr.appendChild(document.createTextNode(k<all.length-1?"; ":""))});
 var X=$("numx");X.textContent="";$("abt").open=$("where").open=false;$("camres").hidden=!saved.cam;if(saved.cam){var g=$("nums");g.textContent="";nums().forEach(function(n,k){var c=gauge(n[0],n[1],n[2],n[7],n[6],REF[k],n[5]);if(n[5]==null)c.insertBefore(el("p","",S.slow),c.children[1]);g.appendChild(c);var p=el("p");p.appendChild(el("small","",n[0]));p.appendChild(document.createTextNode(S.mt[k]));X.appendChild(p)})}
 $("bs").href=bsLink();$("bsc").textContent=S.bsc;$("bsl").hidden=true;
 var mp=$("map"),pic=map(900);pic.setAttribute("role","img");pic.setAttribute("aria-label",S.wh+". "+lead(s));mp.textContent="";mp.appendChild(pic);
 mode("result","rh");setTimeout(function(){st.classList.add("one")},60)}
// hand the result to a profile in BioScout: it travels in the part of the link after #, which is not sent to any server.
// read there by src/rgbimport.js (v 1)
function bsLink(){var s=sum(saved.a),c=saved.cam,o={v:1,t:saved.t,h:$("rh").textContent,p:$("rp").textContent,s:s,k:areas().map(function(a){return[a.said,a.good,a.tip]}),r:[0,1].map(function(k){var x=rng(k);return[x.title,x.val,x.ref]}),m:c?{n:c.n,depth:c.depth,load:c.load,power:c.power}:null},b="";
 new TextEncoder().encode(JSON.stringify(o)).forEach(function(x){b+=String.fromCharCode(x)});
 return new URL("../../bioscout-web/",location.href).href+"#rgb="+btoa(b).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
$("bsc").onclick=async function(){var u=$("bs").href,l=$("bsl");try{await navigator.clipboard.writeText(u);this.textContent=S.bsd}catch(e){l.textContent=S.bse+" "+u;l.hidden=false;getSelection().selectAllChildren(l)}};
// camera check
var stream=null,run=0;
// a voice reads the instructions and counts, with a short tone on each turn; the button on the picture switches it off
var snd=true,ac=null,said="",saidAt=0;try{snd=localStorage.getItem("rgb_voice")!=="0"}catch(e){}
function speak(t,force){if(!snd||!window.speechSynthesis||!t)return;var n=Date.now();if(!force&&t===said&&n-saidAt<9000)return;said=t;saidAt=n;try{var y=window.speechSynthesis,l=window.BGB_LOCALE||"en-GB",u=new SpeechSynthesisUtterance(t),V=y.getVoices(),f=function(q){return V.filter(function(v){return v.lang.replace("_","-").toLowerCase().indexOf(q.toLowerCase())===0})[0]},o=f(l)||f(l.slice(0,2));u.lang=l;if(o)u.voice=o;u.rate=1.05;y.cancel();y.speak(u)}catch(e){}}
function tone(h){if(!snd||!ac)return;try{var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=h;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.22)}catch(e){}}
function sndUI(){var b=$("snd");b.setAttribute("aria-pressed",snd);b.setAttribute("aria-label",snd?S.son:S.soff);b.title=snd?S.son:S.soff}
$("snd").onclick=function(){snd=!snd;said="";try{localStorage.setItem("rgb_voice",snd?"1":"0")}catch(e){}if(!snd&&window.speechSynthesis)speechSynthesis.cancel();sndUI();if(snd)speak($("cue").textContent||$("camsay").textContent,true)};
if(window.speechSynthesis)speechSynthesis.getVoices();
var url=null;
function stop(){run++;if(window.speechSynthesis)speechSynthesis.cancel();$("v").onended=null;if(url){$("v").pause();$("v").removeAttribute("src");$("v").load();URL.revokeObjectURL(url);url=null}if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$("v").srcObject=null}
var B=new URL("../../bioscout-web/assets/",location.href).href,lm=null;
async function model(){if(lm)return lm;var m=await import(B+"vendor/vision_bundle.mjs"),f=await m.FilesetResolver.forVisionTasks(B+"vendor/wasm");
 var o=function(d){return{baseOptions:{modelAssetPath:B+"pose_landmarker_full.task",delegate:d},runningMode:"VIDEO",numPoses:1}};
 try{lm=await m.PoseLandmarker.createFromOptions(f,o("GPU"))}catch(e){lm=await m.PoseLandmarker.createFromOptions(f,o("CPU"))}return lm}
var LINES=[[11,12],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];
function bend(w,h,k,a){var u=["x","y","z"].map(function(c){return w[h][c]-w[k][c]}),v=["x","y","z"].map(function(c){return w[a][c]-w[k][c]}),d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
 return 180-Math.acos(Math.max(-1,Math.min(1,d/Math.hypot.apply(0,u)/Math.hypot.apply(0,v))))*180/Math.PI}
try{$("ht").value=localStorage.getItem("rgb_height")||""}catch(e){}
function tall(){var h=+$("ht").value;if(!(h>=120&&h<=220)){$("hterr").hidden=false;$("ht").setAttribute("aria-invalid","true");$("ht").focus();return 0}
 $("hterr").hidden=true;$("ht").removeAttribute("aria-invalid");try{localStorage.setItem("rgb_height",h)}catch(e){}return h/100}
$("addcam").onclick=function(){var h=tall();if(!h)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}camera(h)};
$("addvid").onclick=function(){if(tall())$("vf").click()};
$("vf").onchange=function(){var f=this.files[0];this.value="";if(f)camera(tall(),f)};
document.addEventListener("visibilitychange",function(){if(url){if(document.hidden)$("v").pause();else $("v").play().catch(function(){})}});
async function camera(height,file){var nf=0,cost=0,v=$("v"),cv=$("cv"),x=cv.getContext("2d"),me=++run,F=[],reps=0,down=false,ok=0,lastT=-1,stopAt=0,t0=0,top=0,M,A;
 sndUI();$("snd").hidden=!!file;$("frame").classList.toggle("file",!!file);$("camsay").textContent=S.load;if(!file)speak(S.load,true);$("camn").textContent="";$("cue").textContent="";$("camfin").hidden=true;$("camskip").textContent=S.cn;x.clearRect(0,0,cv.width,cv.height);mode("cam","camsay");
 function end(){if(me!==run)return;stop();$("cue").textContent="";$("camsay").textContent=S.calc;var r=null;try{r=A.analyse(F,height)}catch(e){}
  if(r){if(!file)speak(S.vdone,true);finish({n:r.n,depth:r.depth,load:r.load,power:r.power})}else{$("camsay").textContent=S.err2;if(!file)speak(S.err2,true);$("camn").textContent="";$("camfin").textContent=S.retry;$("camfin").hidden=false;$("camfin").onclick=function(){camera(height,file)}}}
 $("camfin").textContent=S.fin;$("camfin").onclick=end;
 if(file){try{A=await import("./squat.js?v=60f65a71");M=await model();if(me!==run)return;url=URL.createObjectURL(file);v.src=url;v.playbackRate=1;v.onended=end;await v.play();if(!v.videoWidth)throw 0;cv.width=v.videoWidth;cv.height=v.videoHeight;$("frame").style.aspectRatio=v.videoWidth+"/"+v.videoHeight;$("camsay").textContent=S.vread}
  catch(e){if(me===run){stop();$("camsay").textContent=M?S.verr:S.err}return}}
 else try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}});
  if(me!==run)return stop();v.srcObject=stream;await v.play();cv.width=v.videoWidth;cv.height=v.videoHeight;$("frame").style.aspectRatio=v.videoWidth+"/"+v.videoHeight;A=await import("./squat.js?v=60f65a71");M=await model()}
 catch(e){if(me===run){stop();$("camsay").textContent=S.err}return}
 if(me!==run)return;
 (function loop(){if(me!==run)return;requestAnimationFrame(loop);if(v.currentTime===lastT||v.readyState<2)return;lastT=v.currentTime;
  if(stopAt&&lastT>stopAt)return end();
  var q0=performance.now(),r=M.detectForVideo(v,q0),p=r.landmarks[0],w=r.worldLandmarks[0];x.clearRect(0,0,cv.width,cv.height);
  if(file&&++nf>3){cost+=performance.now()-q0;if(nf%6===0)v.playbackRate=Math.max(.25,Math.min(1,28/(cost/(nf-3)+6)))}   // a slow phone plays the video slower, so no frames are lost
  var see=function(k){return p[k].visibility>.5&&p[k].y<1.02&&p[k].y>-.02&&p[k].x>-.02&&p[k].x<1.02},lf=p&&[23,25,27].every(see),rt=p&&[24,26,28].every(see);
  if(!lf&&!rt){ok=Math.max(0,ok-1);if(!ok&&!file){$("camsay").textContent=S.fit;speak(S.fit);$("cue").textContent=""}return}
  x.lineCap="round";[["#0c0d11",9],["#5b8cff",5]].forEach(function(s){x.strokeStyle=s[0];x.lineWidth=s[1]*cv.width/600;x.beginPath();LINES.forEach(function(l){x.moveTo(p[l[0]].x*cv.width,p[l[0]].y*cv.height);x.lineTo(p[l[1]].x*cv.width,p[l[1]].y*cv.height)});x.stroke()});
  if(ok<8){ok++;if(ok<8)return;if(!file){$("camsay").textContent=S.sq;$("cue").textContent=S.down;speak(S.sq)}$("camn").textContent=reps+" / 3"}
  F.push({t:lastT,y:p.map(function(q){return q.y}),w:w.map(function(q){return{x:q.x,y:q.y,z:q.z}})});
  var a=(bend(w,23,25,27)+bend(w,24,26,28))/2;
  if(a>50){if(!down){down=true;t0=lastT;top=0}top=Math.max(top,a);if(!file&&top>75&&a>top-12&&$("cue").textContent!==S.up){$("cue").textContent=S.up;tone(880);speak(S.up,true)}}
  else if(down&&a<35){down=false;if(lastT-t0>=.4){reps++;$("camn").textContent=reps+" / 3";$("camfin").hidden=false}if(!file){$("cue").textContent=reps<3?S.down:"";tone(523);speak(reps+(reps<3?". "+S.down:"."),true)}if(reps>=3)stopAt=lastT+.7}
 })()}
$("camskip").onclick=function(){stop();finish(null)};
addEventListener("pagehide",stop);
// report as a PDF, made on this device
function lib(){return window.jspdf?Promise.resolve():new Promise(function(y,n){var s=document.createElement("script");s.src="jspdf.umd.min.js";s.onload=y;s.onerror=n;document.head.appendChild(s)})}
$("dl").onclick=async function(){var b=$("dl");b.disabled=true;b.textContent=S.dling;try{await lib();pdf();b.textContent=S.dl}catch(e){b.textContent=S.dlerr}b.disabled=false};
function pdf(){var d=new jspdf.jsPDF({unit:"mm",format:"a4"}),C=[[207,56,43],[20,117,74],[35,79,198]],s=sum(saved.a),c=mix(s),y=22,X=18,W=174;
 function tx(t,x,yy,z,f,col,w){d.setFont("helvetica",f||"normal").setFontSize(z).setTextColor.apply(d,col||[20,22,26]);var l=w?d.splitTextToSize(t,w):[t];d.text(l,x,yy);return yy+l.length*z*.42}
 // the same picture as on screen: grey zone = healthy adults, coloured mark = you
 function pg(x,w,yy,r,u,col){var m=function(v){return x+w*pos(r,v)/100};d.setFillColor(214,217,223).rect(m(r[0]),yy-1,m(r[1])-m(r[0]),6,"F");d.setFillColor(150,155,166).rect(m(r[0]),yy+4.2,m(r[1])-m(r[0]),.8,"F");d.setDrawColor(120,125,136).setLineWidth(.25).line(x,yy+2,x+w,yy+2);d.setFillColor.apply(d,col);if(u!=null){if(u.length)d.rect(m(u[0]),yy+1,Math.max(1,m(u[1])-m(u[0])),2,"F");else d.circle(m(u),yy+2,1.6,"F")}d.setLineWidth(.2)}
 d.setProperties({title:S.title,keywords:"rgbhealth:"+bsLink().split("#rgb=")[1]});   // read back by BioScout (src/rgbpdf.js)
 var G=[95,100,110];
 tx("RGB Health",X,y,11,"bold");tx(new Date(saved.t).toLocaleDateString(window.BGB_LOCALE||"en-GB",{day:"numeric",month:"long",year:"numeric"}),X,y+5.5,10,"",G);
 d.setFillColor(c[0],c[1],c[2]).setDrawColor(200,203,210).circle(174,32,17,"FD");
 tx(S.title,X,46,24,"bold");y=tx(lead(s),X,55,11.5,"",null,130)+7;
 areas().forEach(function(a,k){d.setDrawColor(205,208,214).line(X,y,X+W,y);var t=y+7.5;tx(S.n[k],X,t,13,"bold",C[k]);d.setFillColor(232,234,238).rect(X,t+3,42,2.6,"F");d.setFillColor.apply(d,C[k]).rect(X,t+3,Math.max(1.7,42*s[k]/9),2.6,"F");
  var z=t;if(a.said){tx(S.said,70,z,9,"",G);z=tx(a.said,70,z+4.6,11,"",null,122)+2.4}if(a.good){tx(S.well,70,z,9,"",G);z=tx(a.good,70,z+4.6,11,"",null,122)+2.4}tx(S.next,70,z,9,"",G);z=tx(a.tip,70,z+4.6,11,"",null,122);if(k<2){var x=rng(k),r=x.r,yy=tx(x.val,X,tx(x.title,X,t+12,8.5,"",G,46)+.6,9.5,"bold",C[k],46);pg(X,44,yy-1,r,x.u,C[k]);z=Math.max(z,tx(S.hr+": "+S.rr[k],X,yy+9.5,8.5,"",G,46))}
  y=Math.max(z,t+9)+2});
 if(saved.cam){d.setDrawColor(205,208,214).line(X,y,X+W,y);var t=y+7;nums().forEach(function(n,k){var x=X+k*59;tx(n[0],x,t,10.5,"bold");tx(n[1],x,t+9,20,"bold",C[2]);var w=d.getTextWidth(n[1]);tx(n[2],x+w+(n[2]==="°"?0:1.5),t+9,n[2]==="°"?20:10,"bold",C[2]);var q=tx(n[3],x,t+14.5,9,"",G,54);pg(x,48,t+22,REF[k],n[5],C[2]);tx(S.hr+": "+n[6]+(k?" "+S.mu[k]:""),x,t+31,8.5,"",G,56)});y=t+38}
 if(y+58>266){tx(S.note,X,281,9,"",G,W);d.addPage();y=20}
 d.setDrawColor(205,208,214).line(X,y,X+W,y);tx(S.wh,X,y+8,13,"bold");tx(S.wp,X,y+14.5,10,"",G,62);d.addImage(map(900).toDataURL("image/png"),"PNG",100,y+3,56,53.2);y+=60;
 var sl=S.srct+": "+srcs().map(function(x){return x[0]+", "+x[1]}).join("; ");tx(sl,X,272,8.5,"",G,W);
 var lo=s.indexOf(Math.min.apply(0,s));if(y>198){tx(S.note,X,281,9,"",G,W);d.addPage();y=20}d.setDrawColor(20,22,26).setLineWidth(.6).line(X,y,X+W,y);d.setLineWidth(.2);y=tx(S.plan+": "+S.n[lo],X,y+10,15,"bold",C[lo])+3;
 S.w[lo].forEach(function(x,k){d.setDrawColor.apply(d,C[lo]).setLineWidth(.4).circle(X+2.4,y-1.3,2.4,"S");tx(S.day+" "+(k+1),X+9,y,11,"bold");y=tx(x,X+26,y,11,"",null,146)+4.2});
 tx(S.note,X,281,9,"",G,W);d.save(S.file+".pdf")}
// sport-specific assessment: a short message to the team; the answers above are not sent with it
$("sport").onclick=function(){var f=$("cf");f.hidden=!f.hidden;$("sport").setAttribute("aria-expanded",!f.hidden);if(!f.hidden){f.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});$("cs").focus({preventScroll:true})}};
$("cf").onsubmit=async function(e){e.preventDefault();var b=$("csend");b.disabled=true;$("cmsg").textContent=S.sending;var ok=false;
 try{var r=await fetch("https://gfzqvaumziuiwfrwhhes.supabase.co/rest/v1/contact_requests",{method:"POST",headers:{apikey:"sb_publishable_NxmiKUulD7hNH6CkUsEwIA_ki8EDWyC","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({sport:$("cs").value.trim(),name:$("cn").value.trim(),email:$("ce").value.trim(),message:$("ct").value.trim()||null,consent_gdpr:$("cg").checked})});ok=r.ok}catch(x){}
 b.disabled=false;$("cmsg").textContent=ok?S.sent:S.senterr;if(ok)$("cf").reset()};
// counts finished assessments (no answers are sent)
function count(){if(location.protocol==="file:"||navigator.doNotTrack==="1")return;try{fetch("https://gfzqvaumziuiwfrwhhes.supabase.co/rest/v1/page_views",{method:"POST",keepalive:true,headers:{apikey:"sb_publishable_NxmiKUulD7hNH6CkUsEwIA_ki8EDWyC","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({page:"check-done",source:"direct",device:matchMedia("(max-width:760px)").matches?"mobile":"desktop"})}).catch(function(){})}catch(e){}}
// changing language reloads the page: keep the place and the answers for that one reload, in this tab only
var F=["cs","cn","ce","ct","ht"];
document.addEventListener("change",function(e){if(e.target.id!=="lang")return;try{sessionStorage.setItem("rgb_place",JSON.stringify({m:app.getAttribute("data-mode"),i:i,a:ans,p:pick,n:meal,x:iss,y:scrollY,f:F.map(function(q){return $(q).value}),g:$("cg").checked,o:!$("cf").hidden}))}catch(x){}},true);
var pl=null;try{pl=JSON.parse(sessionStorage.getItem("rgb_place"));sessionStorage.removeItem("rgb_place")}catch(e){}
if(!pl)ask(true);else{ans=pl.a;pick=pl.p;iss=pl.x;meal=pl.n;i=Math.min(pl.i,2);F.forEach(function(q,n){$(q).value=pl.f[n]});$("cg").checked=pl.g;$("cf").hidden=!pl.o;$("sport").setAttribute("aria-expanded",pl.o);
 if(pl.m==="result"&&saved){result();setTimeout(function(){window.scrollTo(0,pl.y)},50)}else if(pl.m==="quiz")ask(true);else{issues();if(pl.m!=="issues")$("igo").onclick()}}
})();
