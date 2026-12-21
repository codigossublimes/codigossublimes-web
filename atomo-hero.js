/* Portada: el átomo que respira (1s → 2p → 3d → 4f). Misma matemática que el explorador de orbitales. */
(()=>{
const hero=document.querySelector('#hero');if(!hero||document.querySelector('.at-hero'))return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,M=innerWidth<700,N=M?2300:4200;
const cv=document.createElement('canvas');cv.className='at-hero';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
const g=cv.getContext('2d');let W=0,dpr=1;
/* los cuatro orbitales se calculan en un hilo aparte para no trabar el celular */
const src=`const F=[p=>Math.exp(-p.r),p=>p.z*Math.exp(-p.r/2),p=>(3*p.z*p.z-p.r*p.r)*Math.exp(-p.r/3),p=>p.z*(5*p.z*p.z-3*p.r*p.r)*Math.exp(-p.r/4)],R=[5,12,24,38];
onmessage=e=>{const N=e.data;for(let i=0;i<4;i++){const f=F[i],r0=R[i],s=()=>{const x=(Math.random()*2-1)*r0,y=(Math.random()*2-1)*r0,z=(Math.random()*2-1)*r0;return{x,y,z,r:Math.hypot(x,y,z)}};
let m=0;for(let k=0;k<40000;k++){const v=f(s());m=Math.max(m,v*v)}
const o=[];let t=0;while(o.length<N&&t++<3e6){const p=s(),v=f(p);if(Math.random()*m<v*v)o.push([p.x/r0,p.y/r0,p.z/r0,v>=0])}
while(o.length<N)o.push(o[(Math.random()*o.length)|0]||[0,0,0,true]);
const d=o.map(p=>Math.hypot(p[0],p[1],p[2])).sort((a,b)=>a-b),mx=d[(d.length*.97)|0]||1;
const a=new Float32Array(N*4);o.forEach((p,j)=>{a[j*4]=p[0]/mx;a[j*4+1]=p[1]/mx;a[j*4+2]=p[2]/mx;a[j*4+3]=p[3]?1:0});postMessage({i,a},[a.buffer])}};`;
const C=[];let wk;
try{wk=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));wk.onmessage=e=>{C[e.data.i]=e.data.a;if(!started)start()};wk.postMessage(N)}catch(e){}
let started=false,idx=0,tPhase=0,ang=.6,last=0,vis=true;
const HOLD=6.5,MORPH=2.4,ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function size(){const w=cv.clientWidth;if(w===W)return;W=w;dpr=Math.min(devicePixelRatio||1,2);cv.width=cv.height=Math.round(w*dpr)}
function draw(now){
 size();const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(!RM){tPhase+=dt;ang+=dt*.16}
 const cur=C[idx],nxt=C[(idx+1)%4];let k=0,tgt=cur;
 if(tPhase>HOLD&&nxt){k=ease(Math.min(1,(tPhase-HOLD)/MORPH));tgt=nxt;if(tPhase>HOLD+MORPH){idx=(idx+1)%4;tPhase=0;k=0;tgt=C[idx]}}
 g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,W);g.globalCompositeOperation='lighter';
 const ca=Math.cos(ang),sa=Math.sin(ang),inc=.42+.12*Math.sin(ang*.7),ci=Math.cos(inc),si=Math.sin(inc),s0=W*.44*(1+.025*Math.sin(now/1700));
 const A=C[idx]||cur,B=tgt;if(!A)return;
 for(let i=0;i<N;i++){const j=i*4;let x0=A[j],y0=A[j+1],z0=A[j+2],ph=A[j+3];
  if(k>0&&B){x0+=(B[j]-x0)*k;y0+=(B[j+1]-y0)*k;z0+=(B[j+2]-z0)*k;if(k>.5)ph=B[j+3]}
  const x=x0*ca-y0*sa,y=x0*sa+y0*ca,z=z0*ci-y*si,dp=y*ci+z0*si;
  g.fillStyle=ph?'rgba(246,205,120,.58)':'rgba(82,222,210,.58)';const s=1.6+dp*.6+(W>500?.5:0);g.fillRect(W/2+x*s0,W/2-z*s0,s,s)}
}
function loop(now){if(vis)draw(now);requestAnimationFrame(loop)}
function start(){started=true;cv.classList.add('on');if(RM){draw(performance.now())}else requestAnimationFrame(loop)}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)last=performance.now()}).observe(cv);
addEventListener('resize',()=>{if(RM&&started)draw(performance.now())});
})();
