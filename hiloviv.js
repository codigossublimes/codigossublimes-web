/* Hilo de oro vivo: acompaña toda la página, se ramifica, se trenza, hace espirales y se vuelve a unir */
(()=>{
if(window.HV)return;window.HV=1;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PAGES=['index','sistema','codigos-percepcion','organizaciones','territorios','retiros','frutos','app','coleccion','diplomado','inversion','jose-y-mar','terremoto'];
const page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const pi=Math.max(0,PAGES.indexOf(page)),TAU=Math.PI*2,GOLD='246,227,168',TURQ='105,218,206';
const cv=document.createElement('canvas');cv.className='hv';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
const g=cv.getContext('2d');let W=0,H=0,D=1,motifs=[],docH=0,seed=pi*1.7+.4;
const TYPES=['ramifica','trenza','espiral','cosmos','abanico','ramifica3'];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const main=y=>W*.5+W*.3*Math.sin(y/520+seed)*Math.cos(y/1330+seed*2);
function build(){
 W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;
 docH=Math.max(document.documentElement.scrollHeight,H*2);motifs=[];
 let y=H*.4,k=0;while(y<docH){y+=360+((k*137+pi*53)%260);const L=1000+((k*211+pi*97)%420);const t=TYPES[(pi*2+k*5+(k>>1))%TYPES.length];
  motifs.push(mk(t,y,y+L,k));y+=L;k++}
}
function mk(type,y0,y1,k){const S=[];const N=110,A=W*(type==='espiral'?.2:.32);
 const strands={ramifica:3,ramifica3:5,trenza:3,espiral:2,cosmos:1,abanico:7}[type];
 for(let j=0;j<strands;j++){const P=[];
  for(let i=0;i<=N;i++){const u=i/N,y=y0+(y1-y0)*u,e=Math.pow(Math.sin(Math.PI*u),.9),m=main(y);let x=m,yy=y,c=(j-(strands-1)/2);
   if(type==='ramifica'||type==='ramifica3'){x=m+e*A*c*(strands>3?.55:1)*(1+.18*Math.sin(u*9+j));yy=y-e*Math.abs(c)*22}
   else if(type==='trenza'){x=m+e*A*.5*Math.sin(u*TAU*4+j*TAU/3)}
   else if(type==='espiral'){const th=u*TAU*4+j*Math.PI;x=m+e*A*Math.sin(th);yy=y+e*A*.55*(Math.cos(th)-1)}
   else if(type==='cosmos'){const th=u*TAU*3;x=m+e*W*.15*Math.sin(th);yy=y+e*W*.08*(Math.cos(th)-1)}
   else if(type==='abanico'){const f=c/3;x=m+e*A*f*1.1;yy=y-e*(1-Math.abs(f))*160*Math.sin(Math.PI*Math.min(1,u*1.6))}
   P.push([x,yy])}
  S.push(P)}
 const st=[];if(type==='cosmos'){let r=(k*9301+pi*49297+7)%233280;const R=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<340;i++){const arm=i%3,t=Math.pow(R(),.7);st.push([arm,t,(R()-.5)*.5,R(),R()<.18?2:R()<.5?1:0])}}
 return{type,y0,y1,S,k,st,cy:(y0+y1)/2,cx:main((y0+y1)/2)}}
let sy=0,start=performance.now(),vis=true;
function draw(ms){
 sy=scrollY;const head=sy+H*.62-0;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
 const grd=g.createLinearGradient(0,0,0,H*.64);grd.addColorStop(0,`rgba(${GOLD},.06)`);grd.addColorStop(.6,`rgba(${GOLD},.55)`);grd.addColorStop(1,`rgba(255,246,214,.95)`);
 const grt=g.createLinearGradient(0,0,0,H*.64);grt.addColorStop(0,`rgba(${TURQ},.05)`);grt.addColorStop(.6,`rgba(${TURQ},.5)`);grt.addColorStop(1,`rgba(${TURQ},.9)`);
 g.lineCap='round';g.lineJoin='round';
 // hilo principal entre motivos (donde no hay nada, el hilo es uno solo)
 g.beginPath();let first=true;for(let y=Math.max(0,sy-20);y<=head;y+=14){const sx=main(y),syy=y-sy;first?g.moveTo(sx,syy):g.lineTo(sx,syy);first=false}
 g.strokeStyle=grd;g.lineWidth=1.3;g.stroke();
 let tip=null;
 motifs.forEach(m=>{if(m.y1<sy-300||m.y0>head+40)return;
  m.S.forEach((P,j)=>{g.beginPath();let st=false,lx,ly;
   for(let i=0;i<P.length;i++){const[x,y]=P[i];if(y>head)break;const yy=y-sy;if(yy<-60){continue}st?g.lineTo(x,yy):(g.moveTo(x,yy),st=true);lx=x;ly=yy}
   g.strokeStyle=(j%2&&m.S.length>2)?grt:grd;g.lineWidth=(m.S.length>2&&j===(m.S.length-1)/2)?1.4:1;g.stroke()});
  // peldaños de la hélice y anillos en las puntas de las ramas
  const u=clamp((head-m.y0)/(m.y1-m.y0));
  if(m.type==='cosmos'&&u>.12){const e=clamp((u-.12)/.55),ee=e*e*(3-2*e),R0=Math.min(W*.46,170)*ee,cx=m.cx+W*.0,cy=m.cy-sy,T=RM?0:ms/9000;
   if(cy>-R0-40&&cy<H+R0){
    const core=g.createRadialGradient(cx,cy,0,cx,cy,R0*.35);core.addColorStop(0,'rgba(255,246,214,.9)');core.addColorStop(1,`rgba(${GOLD},0)`);g.fillStyle=core;g.fillRect(cx-R0*.4,cy-R0*.4,R0*.8,R0*.8);
    const N=Math.floor(m.st.length*ee);for(let i=0;i<N;i++){const q=m.st[i],th=q[1]*Math.PI*3.4+q[0]*TAU/3+T*(1.2-q[1]*.8),rr=R0*(.08+q[1]*.92);const px=cx+Math.cos(th+q[2])*rr,py=cy+Math.sin(th+q[2])*rr*.62+q[2]*rr*.2;
     g.fillStyle=q[4]===2?'rgba(255,246,214,.95)':q[4]?`rgba(${TURQ},.75)`:`rgba(${GOLD},.7)`;const sz=q[4]===2?2:1.2;g.fillRect(px,py,sz,sz)}
    for(let o=0;o<3;o++){g.strokeStyle=`rgba(${o%2?TURQ:GOLD},.22)`;g.lineWidth=.6;g.beginPath();g.ellipse(cx,cy,R0*(.45+o*.28),R0*(.45+o*.28)*.62,-.3,0,TAU);g.stroke();
     const a=T*5*(1.4-o*.4)+o*2.1;g.fillStyle=o%2?`rgba(${TURQ},.95)`:'#fff6d6';g.beginPath();g.arc(cx+Math.cos(a)*R0*(.45+o*.28)*Math.cos(-.3)-Math.sin(a)*R0*(.45+o*.28)*.62*Math.sin(-.3),cy+Math.cos(a)*R0*(.45+o*.28)*Math.sin(-.3)+Math.sin(a)*R0*(.45+o*.28)*.62*Math.cos(-.3),2.2+o*.4,0,TAU);g.fill()}}}
  if((m.type==='ramifica'||m.type==='ramifica3'||m.type==='abanico')&&u>.35&&u<.97){const mid=Math.floor(m.S[0].length*.5);const r=clamp((u-.35)/.35);
   m.S.forEach((P,j)=>{if(j===(m.S.length-1)/2)return;const p=P[mid];if(p[1]>head)return;const yy=p[1]-sy;
    for(let q=0;q<3;q++){const rr=(5+q*7)*r*(m.type==='abanico'?.8:1);g.strokeStyle=`rgba(${q%2?TURQ:GOLD},${.55-q*.13})`;g.lineWidth=.7;g.beginPath();g.arc(p[0],yy,rr+(RM?0:Math.sin((ms/1000)*1.6+q)*1.2),0,TAU);g.stroke()}
    for(let s=0;s<8;s++){const a=s/8*TAU+ms/4000,rr=16*r;g.fillStyle=`rgba(${GOLD},.7)`;g.fillRect(p[0]+rr*Math.cos(a),yy+rr*Math.sin(a),1.3,1.3)}})}
 });
 // cabeza luminosa
 const hx=main(head),hy=H*.62;
 const R=g.createRadialGradient(hx,hy,0,hx,hy,26);R.addColorStop(0,'rgba(255,246,214,.95)');R.addColorStop(.25,`rgba(${GOLD},.5)`);R.addColorStop(1,`rgba(${GOLD},0)`);
 g.fillStyle=R;g.fillRect(hx-30,hy-30,60,60);g.fillStyle='#fff6d6';g.beginPath();g.arc(hx,hy,2.4,0,TAU);g.fill();
 // cada hilo suelto en movimiento: chispas que suben
 if(!RM)for(let i=0;i<5;i++){const t=((ms/1800+i*.2)%1),yy=hy-t*H*.3,xx=main(sy+yy)+Math.sin(t*8+i)*6;g.fillStyle=`rgba(${GOLD},${.5*(1-t)})`;g.fillRect(xx,yy,1.4,1.4)}
 // en la portada el hilo propio manda; este aparece después
 const hl=document.getElementById('hilo');cv.style.opacity=hl?clamp((H-hl.getBoundingClientRect().bottom)/(H*.5)):1;
}
let raf=0,last=-1;
function loop(ms){if(vis&&(sy!==scrollY||!RM)){draw(ms)}raf=requestAnimationFrame(loop)}
build();draw(0);addEventListener('resize',()=>{build();draw(performance.now())});
document.addEventListener('visibilitychange',()=>{vis=!document.hidden});
setTimeout(()=>{if(document.documentElement.scrollHeight!==docH){build()}},2500);
addEventListener('load',()=>setTimeout(build,600));
requestAnimationFrame(loop);
})();
