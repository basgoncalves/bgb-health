/* Health assessment: nine questions, an optional squat check with the camera, and a report as a PDF.
   Answers are kept only in this browser. The camera picture is analysed here and never stored or sent. */
(function(){
var S=window.RGB_TEXT,$=function(i){return document.getElementById(i)},app=$("app"),st=$("lights"),L=[].slice.call(st.querySelectorAll(".l")),ans=[],pick=[],iss=[[],[],[]],area=0,i=0,KEY="rgb_check3",saved=null;
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
document.title=S.tq+" · RGB Health";
try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.a&&o.a.length===9)saved=o}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}
function sum(a){var s=[0,0,0];a.forEach(function(v,k){s[k%3]+=v});return s}
function lit(a){glow(sum(a).map(function(v){return .1+.9*v/9}))}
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
// questions
function ask(first){var q=S.q[i],b=$("opts");$("num").textContent=(i+1)+" "+S.of+" 10";$("num").className="k"+i%3;$("qh").textContent=q[0];b.textContent="";st.classList.remove("one");
 $("back").hidden=i===0;$("last").hidden=!(i===0&&saved);
 L.forEach(function(l){l.disabled=true;l.removeAttribute("aria-pressed")});
 q.slice(1).forEach(function(o,n){var e=document.createElement("button");e.type="button";e.className="opt k"+i%3;e.textContent=o[0];if(pick[i]===n)e.classList.add("was");
  e.onclick=function(){if(b.dataset.busy)return;b.dataset.busy=1;e.classList.add("hit");ans[i]=o[1];pick[i]=n;lit(ans);setTimeout(function(){delete b.dataset.busy;i++;i<9?ask():issues()},300)};b.appendChild(e)});
 lit(ans);mode("quiz",first?null:"qh")}
$("back").onclick=function(){if(i>0){i--;ask()}};
$("last").onclick=function(){result()};
$("skip").onclick=function(){finish(null)};
$("again").onclick=function(){ans=[];pick=[];iss=[[],[],[]];i=0;ask()};
// question 10: the circles become the menu, one list of complaints per area
function issues(){st.classList.remove("one");mode("issues","ih");L.forEach(function(l,k){l.disabled=false});show(0)}
function show(k){area=k;glow([0,1,2].map(function(j){return j===k?1:.28}));var u=$("chips");u.textContent="";u.className="k"+k;$("ia").textContent=S.n[k]+(k===2?S.iah:"");$("ia").className="k"+k;
 L.forEach(function(l,j){l.setAttribute("aria-pressed",j===k)});badge();
 S.iss[k].forEach(function(x,n){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=x;b.setAttribute("aria-pressed",iss[k].indexOf(n)>=0);
  b.onclick=function(){var p=iss[k].indexOf(n);p<0?iss[k].push(n):iss[k].splice(p,1);b.setAttribute("aria-pressed",p<0);badge()};u.appendChild(b)})}
function badge(){L.forEach(function(l,j){l.querySelector("em").textContent=iss[j].length||""})}
L.forEach(function(l,k){l.onclick=function(){show(k)}});
$("iback").onclick=function(){i=8;ask()};
$("igo").onclick=function(){$("cw2").hidden=!iss[2].length;lit(ans);L.forEach(function(l){l.disabled=true;l.removeAttribute("aria-pressed")});mode("offer","oh")};
function finish(cam){saved={a:ans.slice(),j:pick[8],x:iss,cam:cam,t:Date.now()};save();count();result()}
// report
function areas(){return[0,1,2].map(function(k){var ix=[k,k+3,k+6],a=saved.a,hi=ix.filter(function(x){return a[x]===3})[0],lo=ix.reduce(function(p,x){return a[x]<a[p]?x:p});
 return{good:hi===undefined?"":S.fb[hi][0],tip:a[lo]===3?S.keep:lo===0&&a[0]===2?S.long:lo===8?S.job[saved.j]:S.fb[lo][1],
 said:(k===2&&saved.x[2].length?S.pre:"")+saved.x[k].slice().sort().map(function(n){return S.iss[k][n]}).join(", ")+(saved.x[k].length?".":"")+(k===0&&saved.x[0].indexOf(2)>=0&&saved.x[0].indexOf(3)>=0?" "+S.snore:"")+(k===2&&saved.x[2].length?" "+S.hurt:"")}})}
// reference ranges [low, high, scale start, scale end]
// depth: BioScout's healthy-adult band (src/assess.js). load: Glitsch 2022, 2.6 +- 0.4 BW; knee-implant studies about 2 to 3.
// power: rising from a chair as fast as possible, mean +- SD at 18-29 years 6.6 +- 1.7 (men), 6.8 +- 1.4 (women), Campitelli et al., PMC10209912
var REF=[[100,130,50,150],[2,3,0,5],[5,8,0,14]];
// sleep and protein are answered as ranges, so the user is drawn as a span: [question, reference, span per score 0-3]
// sleep: 7-9 h for adults, National Sleep Foundation 2015. protein: EFSA 0.83 g/kg a day, about 58 g at 70 kg, or two to three portions of 20 to 30 g
var RNG=[{q:0,r:[7,9,4,12],u:[[4,6],[6,7],[9,12],[7,9]]},{q:4,r:[2,3,0,4],u:[[0,.2],[.2,.8],[.9,1.1],[2,4]]}];
function rng(k){var R=RNG[k],v=saved.a[R.q],o=S.q[R.q].slice(1).filter(function(x){return x[1]===v})[0];return{title:S.rt[k],val:o[0],ref:S.ref+": "+S.rr[k],r:R.r,u:R.u[v]}}
function scale(r,u){var p=function(x){return Math.max(0,Math.min(100,(x-r[2])/(r[3]-r[2])*100))},b=el("div","scale"),z=el("i");z.style.left=p(r[0])+"%";z.style.width=p(r[1])-p(r[0])+"%";b.appendChild(z);
 if(u!=null){var o=el(u.length?"s":"u");o.style.left=p(u.length?u[0]:u)+"%";if(u.length)o.style.width=p(u[1])-p(u[0])+"%";b.appendChild(o)}return b}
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
function nums(){var c=saved.cam,f=function(v){return v==null?"–":v.toLocaleString(window.BGB_LOCALE||"en-GB")};return[c.depth,c.load,c.power].map(function(v,k){return[S.m[k],f(v),v==null?"":S.mu[k],v==null?S.slow:S.mt[k],S.ref+": "+REF[k][0]+" "+S.to+" "+REF[k][1]+(k?" "+S.mu[k]:"°"),v]})}
function lead(s){var M=Math.max.apply(0,s),m=Math.min.apply(0,s);return m>=8?S.all:M===m?S.level:S.best+": "+S.lc.filter(function(x,k){return s[k]===M}).join(S.and)+". "+S.turn+": "+S.lc[s.indexOf(m)]+"."}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function result(){var s=sum(saved.a),c=mix(s),css="rgb("+c+")",u=$("areas");lit(saved.a);$("mix").style.background=css;$("me").style.color=dark(c)?"#fff":"#0c0d11";app.style.setProperty("--mine",css);app.style.setProperty("--on",dark(c)?"#fff":"#0c0d11");
 $("rh").textContent=S.you+" "+S.c[name(c)]+".";$("rp").textContent=lead(s);u.textContent="";
 areas().forEach(function(a,k){var li=el("li","k"+k),h=el("div","ah"),b=el("i"),f=el("u");h.appendChild(el("b","",S.n[k]));f.style.width=Math.max(4,s[k]/9*100)+"%";b.appendChild(f);h.appendChild(b);li.appendChild(h);
  if(a.said){var q=el("p");q.appendChild(el("small","",S.said));q.appendChild(document.createTextNode(a.said));li.appendChild(q)}
  if(a.good){var g=el("p");g.appendChild(el("small","",S.well));g.appendChild(document.createTextNode(a.good));li.appendChild(g)}
  var t=el("p");t.appendChild(el("small","",S.next));t.appendChild(document.createTextNode(a.tip));li.appendChild(t);if(k<2){var x=rng(k),h2=el("div","rng"),r1=el("p","rv");r1.appendChild(el("span","",x.title));r1.appendChild(el("b","",x.val));h2.appendChild(r1);h2.appendChild(scale(x.r,x.u));h2.appendChild(el("p","ref",x.ref));li.appendChild(h2)}u.appendChild(li)});
 var sr=$("srcs");sr.textContent=S.srct+": ";srcs().forEach(function(x,k,all){sr.appendChild(document.createTextNode(x[0]+", "));var a=el("a","",x[1]);a.href=x[2];a.target="_blank";a.rel="noopener";sr.appendChild(a);sr.appendChild(document.createTextNode(k<all.length-1?"; ":""))});
 $("camres").hidden=!saved.cam;if(saved.cam){var g=$("nums");g.textContent="";nums().forEach(function(n,k){var d=el("div"),R=REF[k];d.appendChild(el("h3","",n[0]));var v=el("p","val",n[1]);v.appendChild(el("span",n[2]==="°"?"deg":"",n[2]));d.appendChild(v);d.appendChild(el("p","",n[3]));d.appendChild(scale(R,n[5]));d.appendChild(el("p","ref",n[4]));g.appendChild(d)})}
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
function stop(){run++;if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$("v").srcObject=null}
var B=new URL("../../bioscout-web/assets/",location.href).href,lm=null;
async function model(){if(lm)return lm;var m=await import(B+"vendor/vision_bundle.mjs"),f=await m.FilesetResolver.forVisionTasks(B+"vendor/wasm");
 var o=function(d){return{baseOptions:{modelAssetPath:B+"pose_landmarker_full.task",delegate:d},runningMode:"VIDEO",numPoses:1}};
 try{lm=await m.PoseLandmarker.createFromOptions(f,o("GPU"))}catch(e){lm=await m.PoseLandmarker.createFromOptions(f,o("CPU"))}return lm}
var LINES=[[11,12],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];
function bend(w,h,k,a){var u=["x","y","z"].map(function(c){return w[h][c]-w[k][c]}),v=["x","y","z"].map(function(c){return w[a][c]-w[k][c]}),d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
 return 180-Math.acos(Math.max(-1,Math.min(1,d/Math.hypot.apply(0,u)/Math.hypot.apply(0,v))))*180/Math.PI}
try{$("ht").value=localStorage.getItem("rgb_height")||""}catch(e){}
$("addcam").onclick=function(){var h=+$("ht").value;if(!(h>=120&&h<=220)){$("hterr").hidden=false;$("ht").setAttribute("aria-invalid","true");$("ht").focus();return}
 $("hterr").hidden=true;$("ht").removeAttribute("aria-invalid");try{localStorage.setItem("rgb_height",h)}catch(e){}camera(h/100)};
async function camera(height){var v=$("v"),cv=$("cv"),x=cv.getContext("2d"),me=++run,F=[],reps=0,down=false,ok=0,lastT=-1,stopAt=0,t0=0,top=0,M,A;
 $("camsay").textContent=S.load;$("camn").textContent="";$("cue").textContent="";$("camfin").hidden=true;$("camskip").textContent=S.cn;x.clearRect(0,0,cv.width,cv.height);mode("cam","camsay");
 function end(){if(me!==run)return;stop();$("cue").textContent="";$("camsay").textContent=S.calc;var r=null;try{r=A.analyse(F,height)}catch(e){}
  if(r)finish({n:r.n,depth:r.depth,load:r.load,power:r.power});else{$("camsay").textContent=S.err2;$("camn").textContent="";$("camfin").textContent=S.retry;$("camfin").hidden=false;$("camfin").onclick=function(){camera(height)}}}
 $("camfin").textContent=S.fin;$("camfin").onclick=end;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}});
  if(me!==run)return stop();v.srcObject=stream;await v.play();cv.width=v.videoWidth;cv.height=v.videoHeight;$("frame").style.aspectRatio=v.videoWidth+"/"+v.videoHeight;A=await import("./squat.js?v=60f65a71");M=await model()}
 catch(e){if(me===run){stop();$("camsay").textContent=S.err}return}
 if(me!==run)return;
 (function loop(){if(me!==run)return;requestAnimationFrame(loop);if(v.currentTime===lastT||v.readyState<2)return;lastT=v.currentTime;
  if(stopAt&&lastT>stopAt)return end();
  var r=M.detectForVideo(v,performance.now()),p=r.landmarks[0],w=r.worldLandmarks[0];x.clearRect(0,0,cv.width,cv.height);
  var see=function(k){return p[k].visibility>.5&&p[k].y<1.02&&p[k].y>-.02&&p[k].x>-.02&&p[k].x<1.02},lf=p&&[23,25,27].every(see),rt=p&&[24,26,28].every(see);
  if(!lf&&!rt){ok=Math.max(0,ok-1);if(!ok){$("camsay").textContent=S.fit;$("cue").textContent=""}return}
  x.lineCap="round";[["#0c0d11",9],["#5b8cff",5]].forEach(function(s){x.strokeStyle=s[0];x.lineWidth=s[1]*cv.width/600;x.beginPath();LINES.forEach(function(l){x.moveTo(p[l[0]].x*cv.width,p[l[0]].y*cv.height);x.lineTo(p[l[1]].x*cv.width,p[l[1]].y*cv.height)});x.stroke()});
  if(ok<8){ok++;if(ok<8)return;$("camsay").textContent=S.sq;$("cue").textContent=S.down;$("camn").textContent=reps+" / 3"}
  F.push({t:lastT,y:p.map(function(q){return q.y}),w:w.map(function(q){return{x:q.x,y:q.y,z:q.z}})});
  var a=(bend(w,23,25,27)+bend(w,24,26,28))/2;
  if(a>50){if(!down){down=true;t0=lastT;top=0}top=Math.max(top,a);if(top>75&&a>top-12)$("cue").textContent=S.up}
  else if(down&&a<35){down=false;if(lastT-t0>=.4){reps++;$("camn").textContent=reps+" / 3";$("camfin").hidden=false}$("cue").textContent=reps<3?S.down:"";if(reps>=3)stopAt=lastT+.7}
 })()}
$("camskip").onclick=function(){stop();finish(null)};
addEventListener("pagehide",stop);
// report as a PDF, made on this device
function lib(){return window.jspdf?Promise.resolve():new Promise(function(y,n){var s=document.createElement("script");s.src="jspdf.umd.min.js";s.onload=y;s.onerror=n;document.head.appendChild(s)})}
$("dl").onclick=async function(){var b=$("dl");b.disabled=true;b.textContent=S.dling;try{await lib();pdf();b.textContent=S.dl}catch(e){b.textContent=S.dlerr}b.disabled=false};
function pdf(){var d=new jspdf.jsPDF({unit:"mm",format:"a4"}),C=[[207,56,43],[20,117,74],[35,79,198]],s=sum(saved.a),c=mix(s),y=22,X=18,W=174;
 function tx(t,x,yy,z,f,col,w){d.setFont("helvetica",f||"normal").setFontSize(z).setTextColor.apply(d,col||[20,22,26]);var l=w?d.splitTextToSize(t,w):[t];d.text(l,x,yy);return yy+l.length*z*.42}
 d.setProperties({title:S.title,keywords:"rgbhealth:"+bsLink().split("#rgb=")[1]});   // read back by BioScout (src/rgbpdf.js)
 var G=[95,100,110];
 tx("RGB Health",X,y,11,"bold");tx(new Date(saved.t).toLocaleDateString(window.BGB_LOCALE||"en-GB",{day:"numeric",month:"long",year:"numeric"}),X,y+5.5,10,"",G);
 d.setFillColor(c[0],c[1],c[2]).setDrawColor(200,203,210).circle(174,32,17,"FD");
 tx(S.title,X,46,24,"bold");y=tx(lead(s),X,55,11.5,"",null,130)+7;
 areas().forEach(function(a,k){d.setDrawColor(205,208,214).line(X,y,X+W,y);var t=y+7.5;tx(S.n[k],X,t,13,"bold",C[k]);d.setFillColor(232,234,238).rect(X,t+3,42,2.6,"F");d.setFillColor.apply(d,C[k]).rect(X,t+3,Math.max(1.7,42*s[k]/9),2.6,"F");
  var z=t;if(a.said){tx(S.said,70,z,9,"",G);z=tx(a.said,70,z+4.6,11,"",null,122)+2.4}if(a.good){tx(S.well,70,z,9,"",G);z=tx(a.good,70,z+4.6,11,"",null,122)+2.4}tx(S.next,70,z,9,"",G);z=tx(a.tip,70,z+4.6,11,"",null,122);if(k<2){var x=rng(k),r=x.r,mm=function(v){return X+44*(v-r[2])/(r[3]-r[2])},yy=tx(x.title+": "+x.val,X,t+12,8.5,"bold",null,46);d.setFillColor(232,234,238).rect(X,yy-1.5,44,2.6,"F");d.setFillColor.apply(d,C[k].map(function(c){return Math.round(c+(255-c)*.5)})).rect(mm(r[0]),yy-1.5,mm(r[1])-mm(r[0]),2.6,"F");d.setDrawColor(20,22,26).setLineWidth(.5).rect(mm(x.u[0]),yy-2.2,Math.max(1,mm(x.u[1])-mm(x.u[0])),4,"S");d.setLineWidth(.2);z=Math.max(z,tx(x.ref,X,yy+6,8.5,"",G,46))}
  y=Math.max(z,t+9)+2});
 if(saved.cam){d.setDrawColor(205,208,214).line(X,y,X+W,y);var t=y+7;nums().forEach(function(n,k){var x=X+k*59;tx(n[0],x,t,10.5,"bold");tx(n[1],x,t+9,20,"bold",C[2]);var w=d.getTextWidth(n[1]);tx(n[2],x+w+(n[2]==="°"?0:1.5),t+9,n[2]==="°"?20:10,"bold",C[2]);var q=tx(n[3],x,t+14.5,9,"",G,54);tx(n[4],x,t+22.5,9,"bold",null,56)});y=t+30}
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
document.addEventListener("change",function(e){if(e.target.id!=="lang")return;try{sessionStorage.setItem("rgb_place",JSON.stringify({m:app.getAttribute("data-mode"),i:i,a:ans,p:pick,x:iss,k:area,y:scrollY,f:F.map(function(q){return $(q).value}),g:$("cg").checked,o:!$("cf").hidden}))}catch(x){}},true);
var pl=null;try{pl=JSON.parse(sessionStorage.getItem("rgb_place"));sessionStorage.removeItem("rgb_place")}catch(e){}
if(!pl)ask(true);else{ans=pl.a;pick=pl.p;iss=pl.x;i=pl.i;F.forEach(function(q,n){$(q).value=pl.f[n]});$("cg").checked=pl.g;$("cf").hidden=!pl.o;$("sport").setAttribute("aria-expanded",pl.o);
 if(pl.m==="result"&&saved){result();setTimeout(function(){window.scrollTo(0,pl.y)},50)}else if(pl.m==="quiz")ask(true);else{issues();show(pl.k);if(pl.m!=="issues")$("igo").onclick()}}
})();
