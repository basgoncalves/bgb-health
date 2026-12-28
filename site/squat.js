/* Three numbers from a set of squats filmed with one camera:
   depth  peak knee bend, degrees
   load   peak knee (tibiofemoral) contact load per leg, body weights, from planar mechanics:
          F = BW/2 x (1 + a/g);  M = F x (shank x sin(lean) - ankle to mid-foot);  load = M / tendon arm + F x cos(lean)
          with ankle to mid-foot 0.038 H and tendon arm 0.040 m at 1.75 m. No co-contraction and no thigh-calf support.
          Implants measure about 2 to 3 BW in bodyweight squats (instrumented-implant studies, 0.8-3.2); Glitsch 2022 models 2.6 +- 0.4.
          BioScout's force_model_v2 is not used: it was trained on running and single-leg squats and reads far above that here.
   power  mean power on the way up, watts per kg: g x rise of the centre of mass / time, over 5-95% of the rise
          left out when the phone was too slow to catch at least 4 pictures of the way up
   frames: [{t (s), y: [33 image heights], x: [33], w: [33 world points {x,y,z}]}], image points in units of picture height. */
export const G=9.80665;
const ang=(a,b,c)=>{const u=[a.x-b.x,a.y-b.y,a.z-b.z],v=[c.x-b.x,c.y-b.y,c.z-b.z];return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1]+u[2]*v[2])/(Math.hypot(...u)*Math.hypot(...v)||1))))*180/Math.PI};
const clip=(v,a,b)=>Math.min(b,Math.max(a,v)),mean=a=>a.reduce((s,v)=>s+v,0)/a.length,pct=(a,q)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.round(q*(s.length-1))]};
const knee=(w,s)=>180-ang(w[23+s],w[25+s],w[27+s]);
// centre of mass height above the ankles, segment masses from Winter (head, arms and trunk as one)
function com(y){const m=(a,b)=>(y[a]+y[b])/2,sh=m(11,12),hp=m(23,24),kn=m(25,26),an=m(27,28);return an-(.678*(hp+.626*(sh-hp))+.2*(hp+.433*(kn-hp))+.093*(kn+.433*(an-kn))+.029*an)}
function smooth(a,n){return a.map((_,i)=>{const b=a.slice(Math.max(0,i-n),i+n+1);return mean(b)})}
function even(t,cols,dt){const n=Math.floor((t[t.length-1]-t[0])/dt)+1,T=[],out=cols.map(()=>[]);let j=0;for(let i=0;i<n;i++){const x=t[0]+i*dt;while(j<t.length-2&&t[j+1]<x)j++;const f=clip((x-t[j])/((t[j+1]-t[j])||1),0,1);T.push(x);cols.forEach((c,k)=>out[k].push(c[j]+f*(c[j+1]-c[j])))}return[T,out]}
export function analyse(frames,heightM){
 if(frames.length<12)return null;const t=frames.map(f=>f.t),drop=f=>mean([0,1].map(k=>f.w[27+k].y-f.w[25+k].y)),shank=pct(frames.map(drop),.9);
 const span=f=>(f.y[27]+f.y[28])/2-f.y[0];
 const [T,S]=even(t,[frames.map(f=>(knee(f.w,0)+knee(f.w,1))/2),frames.map(f=>com(f.y)),frames.map(f=>Math.acos(clip(drop(f)/shank,0,1)))],1/30);
 const kn=smooth(S[0],1),h=smooth(S[1],1),lean=smooth(S[2],2),scale=pct(frames.map(span),.9)/(.89*heightM);   // nose to ankle is about 0.89 of body height
 const reps=[];let i=0;
 while(i<kn.length){if(kn[i]<=50){i++;continue}let a=i;while(i<kn.length&&kn[i]>=35)i++;if(i>=kn.length)break;
  if((i-a)/30<.4)continue;let b=a;for(let k=a;k<=i;k++)if(h[k]<h[b])b=k;
  let e=b;for(let k=b;k<Math.min(kn.length,i+18);k++){if(kn[k]>50&&k>i)break;if(h[k]>h[e])e=k}
  const R=h[e]-h[b],when=q=>{for(let k=b;k<e;k++)if(h[k+1]>=h[b]+q*R)return T[k]+(h[b]+q*R-h[k])/((h[k+1]-h[k])||1)/30;return T[e]},up=when(.95)-when(.05);
  reps.push({a,b,e,depth:Math.max(...kn.slice(a,i)),rise:R/scale,up,power:G*.9*R/scale/up,seen:t.filter(x=>x>T[b]&&x<T[e]).length,lean:Math.max(...lean.slice(a,i))*180/Math.PI})}
 if(!reps.length)return null;
 const hs=smooth(S[1],3),acc=smooth(hs.map((_,k)=>k<2||k>hs.length-3?0:(hs[k+2]-2*hs[k]+hs[k-2])/scale/(2/30)**2),2);
 const at=k=>{const F=.5*(1+clip(acc[k]/G,-.8,2)),d=Math.max(0,.246*heightM*Math.sin(lean[k])-.038*heightM);return F*d/(.04*heightM/1.75)+F*Math.cos(lean[k])};
 let load=mean(reps.map(p=>{let m=0;for(let k=p.a;k<=p.e;k++)m=Math.max(m,at(k));return m}));if(!(load>.5&&load<7))load=null;
 const ok=reps.filter(r=>r.seen>=4&&r.up>.15&&r.rise>.1&&r.rise<1);
 return{n:reps.length,depth:Math.round(mean(reps.map(r=>r.depth))),load:load&&Math.round(load*10)/10,power:ok.length?Math.round(mean(ok.map(r=>r.power))*10)/10:null,reps}}
