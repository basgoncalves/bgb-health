/* Health assessment: nine questions, an optional squat check with the camera, and a report as a PDF.
   Answers are kept only in this browser. The camera picture is analysed here and never stored or sent. */
(function(){
var S=window.RGB_TEXT,$=function(i){return document.getElementById(i)},app=$("app"),st=$("lights"),L=[].slice.call(st.querySelectorAll(".l")),ans=[],i=0,KEY="rgb_check",saved=null;
document.querySelectorAll("[data-t]").forEach(function(e){var v=e.getAttribute("data-t").split(".").reduce(function(a,k){return a[k]},S);if(typeof v==="string")e.textContent=v});
document.title=S.tq+" · RGB Health";
try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.a&&o.a.length===9)saved=o}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}
function sum(a){var s=[0,0,0];a.forEach(function(v,k){s[k%3]+=v});return s}
function lit(a){var s=sum(a);L.forEach(function(l,k){l.style.setProperty("--a",.1+.9*s[k]/9)})}
function mix(s){var c=s.map(function(v){return 38+217*v/9}),M=Math.max.apply(0,c);return c.map(function(v){return Math.round((130+110*M/255)*Math.pow(v/M,1.8))})}
function dark(c){return .2126*Math.pow(c[0]/255,2.2)+.7152*Math.pow(c[1]/255,2.2)+.0722*Math.pow(c[2]/255,2.2)<.18}
function name(c){var M=Math.max.apply(0,c),m=Math.min.apply(0,c),d=M-m;if(d/M<.2)return M>190?"white":"grey";
 var h=M===c[0]?((c[1]-c[2])/d+6)%6:M===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;h*=60;
 return h<14||h>=345?"red":h<44?"orange":h<72?"yellow":h<155?"green":h<200?"cyan":h<250?"blue":h<290?"violet":"pink"}
function mode(m,f){app.setAttribute("data-mode",m);["quiz","offer","cam","result"].forEach(function(k){$(k).hidden=k!==m});if(f){$(f).focus({preventScroll:true});window.scrollTo(0,0)}}
// questions
function ask(first){var q=S.q[i],b=$("opts");$("num").textContent=(i+1)+" "+S.of+" 9";$("num").className="k"+i%3;$("qh").textContent=q[0];b.textContent="";st.classList.remove("one");
 $("back").hidden=i===0;$("last").hidden=!(i===0&&saved);
 q.slice(1).forEach(function(o){var e=document.createElement("button");e.type="button";e.className="opt k"+i%3;e.textContent=o[0];if(ans[i]===o[1])e.classList.add("was");
  e.onclick=function(){if(b.dataset.busy)return;b.dataset.busy=1;e.classList.add("hit");ans[i]=o[1];lit(ans);setTimeout(function(){delete b.dataset.busy;i++;if(i<9)ask();else mode("offer","oh")},300)};b.appendChild(e)});
 lit(ans);mode("quiz",first?null:"qh")}
$("back").onclick=function(){if(i>0){i--;ask()}};
$("last").onclick=function(){result()};
$("skip").onclick=function(){finish(null)};
$("again").onclick=function(){ans=[];i=0;ask()};
function finish(cam){saved={a:ans.slice(),cam:cam,t:Date.now()};save();count();result()}
// report
function areas(){return[0,1,2].map(function(k){var ix=[k,k+3,k+6],a=saved.a,hi=ix.filter(function(x){return a[x]===3})[0],lo=ix.reduce(function(p,x){return a[x]<a[p]?x:p});
 return{good:hi===undefined?"":S.fb[hi][0],tip:a[lo]===3?S.keep:lo===0&&a[0]===2?S.long:S.fb[lo][1]}})}
function camText(){return saved.cam?saved.cam.d>=90?S.over:S.under:""}
function lead(s){var M=Math.max.apply(0,s),m=Math.min.apply(0,s);return m>=8?S.all:M===m?S.level:S.best+": "+S.lc.filter(function(x,k){return s[k]===M}).join(S.and)+". "+S.turn+": "+S.lc[s.indexOf(m)]+"."}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function result(){var s=sum(saved.a),c=mix(s),css="rgb("+c+")",u=$("areas");lit(saved.a);$("mix").style.background=css;app.style.setProperty("--mine",css);app.style.setProperty("--on",dark(c)?"#fff":"#0c0d11");
 $("rh").textContent=S.you+" "+S.c[name(c)]+".";$("rp").textContent=lead(s);u.textContent="";
 areas().forEach(function(a,k){var li=el("li","k"+k),h=el("div","ah"),b=el("i"),f=el("u");h.appendChild(el("b","",S.n[k]));f.style.width=Math.max(4,s[k]/9*100)+"%";b.appendChild(f);h.appendChild(b);li.appendChild(h);
  if(a.good){var g=el("p");g.appendChild(el("small","",S.well));g.appendChild(document.createTextNode(a.good));li.appendChild(g)}
  var t=el("p");t.appendChild(el("small","",S.next));t.appendChild(document.createTextNode(a.tip));li.appendChild(t);u.appendChild(li)});
 $("camres").hidden=!saved.cam;if(saved.cam){$("camdeg").textContent=saved.cam.d+"°";$("camtxt").textContent=S.deg+". "+camText()+" "+S.est}
 mode("result","rh");setTimeout(function(){st.classList.add("one")},60)}
// camera check
var stream=null,run=0;
function stop(){run++;if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$("v").srcObject=null}
var B=new URL("../../../bioscout-web/assets/",location.href).href,lm=null;
async function model(){if(lm)return lm;var m=await import(B+"vendor/vision_bundle.mjs"),f=await m.FilesetResolver.forVisionTasks(B+"vendor/wasm");
 var o=function(d){return{baseOptions:{modelAssetPath:B+"pose_landmarker_full.task",delegate:d},runningMode:"VIDEO",numPoses:1}};
 try{lm=await m.PoseLandmarker.createFromOptions(f,o("GPU"))}catch(e){lm=await m.PoseLandmarker.createFromOptions(f,o("CPU"))}return lm}
function bend(w,a,b,c){var u=["x","y","z"].map(function(k){return w[a][k]-w[b][k]}),v=["x","y","z"].map(function(k){return w[c][k]-w[b][k]}),d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
 return 180-Math.acos(Math.max(-1,Math.min(1,d/Math.hypot.apply(0,u)/Math.hypot.apply(0,v))))*180/Math.PI}
var LINES=[[11,12],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];
$("addcam").onclick=async function(){var v=$("v"),cv=$("cv"),x=cv.getContext("2d"),me=++run,reps=[],peak=0,down=false,ok=0,buf=[],lastT=-1,was=0,t0=0;
 $("camsay").textContent=S.load;$("camn").textContent="";$("camfin").hidden=true;$("camskip").textContent=S.cn;x.clearRect(0,0,cv.width,cv.height);mode("cam","camsay");
 function end(){stop();finish({d:Math.round(reps.reduce(function(a,b){return a+b},0)/reps.length),n:reps.length})}
 $("camfin").onclick=end;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"user",width:{ideal:640},height:{ideal:480}}});
  if(me!==run)return stop();v.srcObject=stream;await v.play();cv.width=v.videoWidth;cv.height=v.videoHeight;$("frame").style.aspectRatio=v.videoWidth+"/"+v.videoHeight;var M=await model()}
 catch(e){if(me===run){stop();$("camsay").textContent=S.err}return}
 if(me!==run)return;
 (function loop(){if(me!==run)return;requestAnimationFrame(loop);if(v.currentTime===lastT||v.readyState<2)return;lastT=v.currentTime;
  var r=M.detectForVideo(v,performance.now()),p=r.landmarks[0],w=r.worldLandmarks[0];x.clearRect(0,0,cv.width,cv.height);
  var see=function(k){return p[k].visibility>.5&&p[k].y<1.02&&p[k].y>-.02&&p[k].x>-.02&&p[k].x<1.02},lf=p&&[23,25,27].every(see),rt=p&&[24,26,28].every(see);
  if(!lf&&!rt){ok=Math.max(0,ok-1);if(!ok)$("camsay").textContent=S.fit;return}
  x.lineCap="round";[["#0c0d11",9],["#5b8cff",5]].forEach(function(s){x.strokeStyle=s[0];x.lineWidth=s[1]*cv.width/600;x.beginPath();LINES.forEach(function(l){x.moveTo(p[l[0]].x*cv.width,p[l[0]].y*cv.height);x.lineTo(p[l[1]].x*cv.width,p[l[1]].y*cv.height)});x.stroke()});
  if(ok<8){ok++;if(ok===8){$("camsay").textContent=S.sq;$("camn").textContent=S.cnt+": "+reps.length+" / 3"}else return}
  var A=[];if(lf)A.push(bend(w,23,25,27));if(rt)A.push(bend(w,24,26,28));
  // median of three frames takes out single bad frames; on slow devices frames are too far apart for that and would cut the deepest point
  var now=performance.now(),raw=A.reduce(function(a,b){return a+b},0)/A.length;buf.push(raw);if(buf.length>3)buf.shift();
  var a=now-was<90?buf.slice().sort(function(a,b){return a-b})[buf.length>>1]:raw;was=now;
  if(a>50){if(!down){down=true;t0=now}peak=Math.max(peak,a)}else if(down&&a<35){down=false;if(now-t0<500){peak=0;return}reps.push(peak);peak=0;$("camn").textContent=S.cnt+": "+reps.length+" / 3";$("camfin").hidden=false;if(reps.length>=3)end()}
 })()};
$("camskip").onclick=function(){stop();finish(null)};
addEventListener("pagehide",stop);
// report as a PDF, made on this device
function lib(){return window.jspdf?Promise.resolve():new Promise(function(y,n){var s=document.createElement("script");s.src="jspdf.umd.min.js";s.onload=y;s.onerror=n;document.head.appendChild(s)})}
$("dl").onclick=async function(){var b=$("dl");b.disabled=true;b.textContent=S.dling;try{await lib();pdf();b.textContent=S.dl}catch(e){b.textContent=S.dlerr}b.disabled=false};
function pdf(){var d=new jspdf.jsPDF({unit:"mm",format:"a4"}),C=[[207,56,43],[20,117,74],[35,79,198]],s=sum(saved.a),c=mix(s),y=22,X=18,W=174;
 function tx(t,x,yy,z,f,col,w){d.setFont("helvetica",f||"normal").setFontSize(z).setTextColor.apply(d,col||[20,22,26]);var l=w?d.splitTextToSize(t,w):[t];d.text(l,x,yy);return yy+l.length*z*.42}
 var G=[95,100,110];
 tx("RGB Health",X,y,11,"bold");tx(new Date(saved.t).toLocaleDateString(window.BGB_LOCALE||"en-GB",{day:"numeric",month:"long",year:"numeric"}),X,y+5.5,10,"",G);
 d.setFillColor(c[0],c[1],c[2]).setDrawColor(200,203,210).circle(174,32,17,"FD");
 tx(S.title,X,46,24,"bold");y=tx(lead(s),X,55,11.5,"",null,130)+7;
 areas().forEach(function(a,k){d.setDrawColor(205,208,214).line(X,y,X+W,y);var t=y+7.5;tx(S.n[k],X,t,13,"bold",C[k]);d.setFillColor(232,234,238).rect(X,t+3,42,2.6,"F");d.setFillColor.apply(d,C[k]).rect(X,t+3,Math.max(1.7,42*s[k]/9),2.6,"F");
  var z=t;if(a.good){tx(S.well,70,z,9,"",G);z=tx(a.good,70,z+4.6,11,"",null,122)+2.4}tx(S.next,70,z,9,"",G);z=tx(a.tip,70,z+4.6,11,"",null,122);y=Math.max(z,t+9)+2});
 if(saved.cam){d.setDrawColor(205,208,214).line(X,y,X+W,y);var t=y+7.5;tx(S.cam,X,t,13,"bold");tx(saved.cam.d+"°",70,t+1.5,18,"bold",C[2]);y=tx(S.deg+". "+camText()+" "+S.est,92,t-1,11,"",null,100)+5}
 var lo=s.indexOf(Math.min.apply(0,s));d.setDrawColor(20,22,26).setLineWidth(.6).line(X,y,X+W,y);d.setLineWidth(.2);y=tx(S.plan+": "+S.n[lo],X,y+10,15,"bold",C[lo])+3;
 S.w[lo].forEach(function(x,k){d.setDrawColor.apply(d,C[lo]).setLineWidth(.4).circle(X+2.4,y-1.3,2.4,"S");tx(S.day+" "+(k+1),X+9,y,11,"bold");y=tx(x,X+26,y,11,"",null,146)+4.2});
 tx(S.note,X,281,9,"",G,W);d.save(S.file+".pdf")}
// counts finished assessments (no answers are sent)
function count(){if(location.protocol==="file:"||navigator.doNotTrack==="1")return;try{fetch("https://gfzqvaumziuiwfrwhhes.supabase.co/rest/v1/page_views",{method:"POST",keepalive:true,headers:{apikey:"sb_publishable_NxmiKUulD7hNH6CkUsEwIA_ki8EDWyC","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({page:"v2-check-done",source:"direct",device:matchMedia("(max-width:760px)").matches?"mobile":"desktop"})}).catch(function(){})}catch(e){}}
ask(true);
})();
