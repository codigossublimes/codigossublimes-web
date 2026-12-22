/* Experiencia: visuales cuánticos que se crean al bajar (sin repetirse en una página), flores propias por página,
   fotos sombreadas con revelados distintos, efectos de texto variados y modo día/noche. */
(()=>{
if(window.EXP)return;window.EXP=1;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const PAGES=['index','sistema','codigos-percepcion','organizaciones','territorios','retiros','frutos','app','coleccion','diplomado','inversion','jose-y-mar','terremoto'];
const page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const pi=Math.max(0,PAGES.indexOf(page));
const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const GOLD='246,227,168',TURQ='105,218,206',ORO='212,175,106';
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
/* ====== VISUALES: cada uno se dibuja según p (0→1) y respira con t ====== */
const V={
 chladni(o){const m=o.m||3,n=o.n||5,P=[],R=rnd(7+m*13+n);
  for(let i=0;i<150;i++)for(let j=0;j<150;j++){const x=i/75-1,y=j/75-1;if(x*x+y*y>1)continue;const f=Math.cos(n*Math.PI*x)*Math.cos(m*Math.PI*y)-Math.cos(m*Math.PI*x)*Math.cos(n*Math.PI*y);if(Math.abs(f)<.07)P.push([x*96,y*96,R()])}
  P.sort((a,b)=>a[2]-b[2]);return(g,p,t)=>{const N=P.length*p|0;for(let i=0;i<N;i++){const q=P[i],j=Math.sin(t*3+q[2]*40)*.6;g.fillStyle=`rgba(${i%3?GOLD:TURQ},.8)`;g.fillRect(q[0]+j,q[1]-j,1.15,1.15)}}},
 phyllo(o){const k=o.k||2.39996;return(g,p,t)=>{const N=720*p|0;for(let i=1;i<N;i++){const r=3.55*Math.sqrt(i),a=i*k+t*.06;g.fillStyle=`rgba(${i%5?GOLD:TURQ},${.35+.5*(1-i/720)})`;g.beginPath();g.arc(r*Math.cos(a),r*Math.sin(a),.7+i/720*1.8,0,TAU);g.fill()}}},
 harmonografo(o){const a=o.a||[2,3.01,1.5],P=[];for(let i=0;i<5200;i++){const t=i*.03,d=Math.exp(-t*.012);P.push([d*(Math.sin(a[0]*t)+Math.sin(a[1]*t+1)*.6)*58,d*(Math.sin(a[1]*t+2)+Math.sin(a[2]*t)*.6)*58])}
  return(g,p,t)=>{const N=P.length*p|0;g.lineWidth=.45;g.strokeStyle=`rgba(${GOLD},.75)`;g.beginPath();for(let i=0;i<N;i++)i?g.lineTo(...P[i]):g.moveTo(...P[i]);g.stroke();if(N>2){g.fillStyle='#fff6d6';g.beginPath();g.arc(P[N-1][0],P[N-1][1],1.6,0,TAU);g.fill()}}},
 lorenz(){const P=[];let x=.1,y=0,z=0;for(let i=0;i<7000;i++){const dx=10*(y-x),dy=x*(28-z)-y,dz=x*y-8/3*z;x+=dx*.0055;y+=dy*.0055;z+=dz*.0055;P.push([x,y,z-25])}
  return(g,p,t)=>{const N=P.length*p|0,c=Math.cos(t*.3),s=Math.sin(t*.3);g.lineWidth=.5;
   for(let i=1;i<N;i++){const a=P[i-1],b=P[i];g.strokeStyle=`rgba(${i%2000<1000?GOLD:TURQ},.7)`;g.beginPath();g.moveTo((a[0]*c+a[1]*s)*2.6,-a[2]*2.5);g.lineTo((b[0]*c+b[1]*s)*2.6,-b[2]*2.5);g.stroke()}}},
 dejong(o){const A=o.A||[-2.24,-2.65,-1.45,-0.63],P=[];let x=.1,y=.1;for(let i=0;i<16000;i++){const nx=Math.sin(A[0]*y)-Math.cos(A[1]*x),ny=Math.sin(A[2]*x)-Math.cos(A[3]*y);x=nx;y=ny;if(i>20)P.push([x*40,y*40])}
  return(g,p,t)=>{const N=P.length*p|0,k=1+.02*Math.sin(t);g.fillStyle=`rgba(${GOLD},.38)`;for(let i=0;i<N;i++){if(i%7==0)g.fillStyle=`rgba(${TURQ},.4)`;g.fillRect(P[i][0]*k,P[i][1]*k,.8,.8)}}},
 rosa(o){const k=o.k||5,d=o.d||1;return(g,p,t)=>{g.lineWidth=.6;for(let L=0;L<3;L++){const R=92-L*24,pp=clamp(p*1.5-L*.25),N=360*pp|0;g.strokeStyle=`rgba(${L%2?TURQ:GOLD},.8)`;g.beginPath();for(let i=0;i<=N;i++){const th=i/360*TAU*d+t*.08*(L%2?-1:1),r=R*Math.cos(k*th/d);i?g.lineTo(r*Math.cos(th),r*Math.sin(th)):g.moveTo(r*Math.cos(th),r*Math.sin(th))}g.stroke()}}},
 espiro(o){const R=o.R||70,r=o.r||23,d=o.d||48,P=[];for(let i=0;i<4000;i++){const t=i*.04;P.push([(R-r)*Math.cos(t)+d*Math.cos((R-r)/r*t),(R-r)*Math.sin(t)-d*Math.sin((R-r)/r*t)])}
  return(g,p,t)=>{const N=P.length*p|0;g.rotate(t*.05);g.lineWidth=.4;g.strokeStyle=`rgba(${TURQ},.75)`;g.beginPath();for(let i=0;i<N;i++)i?g.lineTo(P[i][0]*1.2,P[i][1]*1.2):g.moveTo(P[i][0]*1.2,P[i][1]*1.2);g.stroke()}},
 florvida(){const C=[[0,0]];for(let r=1;r<=3;r++)for(let k=0;k<6*r;k++){const a=k/(6*r)*TAU,hx=r*Math.cos(a),hy=r*Math.sin(a);C.push([hx*0,hy*0,r,a])}
  const pts=[[0,0]];for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){if(Math.abs(q+r)>3||(!q&&!r))continue;pts.push([(q+r/2)*30,r*26])}
  pts.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));
  return(g,p,t)=>{g.rotate(t*.03);g.lineWidth=.55;pts.forEach((c,i)=>{const pp=clamp(p*pts.length*.85-i*.6,0,1);if(!pp)return;g.strokeStyle=`rgba(${i%2?TURQ:GOLD},.8)`;g.beginPath();g.arc(c[0],c[1],30,0,TAU*pp);g.stroke()})}},
 yantra(){return(g,p,t)=>{g.lineWidth=.6;for(let k=0;k<9;k++){const pp=clamp(p*10-k*.9),R=92*Math.pow(.86,k),up=k%2?1:-1;if(!pp)continue;g.strokeStyle=`rgba(${k%2?TURQ:GOLD},.85)`;g.beginPath();const pts=[0,1,2].map(i=>{const a=-Math.PI/2*up+i*TAU/3+Math.sin(t*.3)*.08*(k%2?1:-1);return[R*Math.cos(a),R*Math.sin(a)]});
   for(let s=0;s<3;s++){const a=pts[s],b=pts[(s+1)%3],f=clamp(pp*3-s);if(f>0){g.moveTo(a[0],a[1]);g.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f)}}g.stroke()}
   g.strokeStyle=`rgba(${GOLD},.5)`;[96,102].forEach(r=>{g.beginPath();g.arc(0,0,r,0,TAU*p);g.stroke()})}},
 toro(){return(g,p,t)=>{const a=t*.25,ca=Math.cos(a),sa=Math.sin(a),tilt=1.05,ct=Math.cos(tilt),st=Math.sin(tilt);g.lineWidth=.5;const U=26,Vn=14,pr=(x,y,z)=>{let X=x*ca+z*sa,Z=-x*sa+z*ca,Y=y*ct-Z*st,Z2=y*st+Z*ct;const f=170/(170+Z2);return[X*f,Y*f]};
   for(let i=0;i<U*p;i++){const u=i/U*TAU;g.strokeStyle=`rgba(${i%2?TURQ:GOLD},.7)`;g.beginPath();for(let j=0;j<=Vn*2;j++){const v=j/(Vn*2)*TAU,x=(60+22*Math.cos(v))*Math.cos(u),y=22*Math.sin(v),z=(60+22*Math.cos(v))*Math.sin(u),q=pr(x,y,z);j?g.lineTo(...q):g.moveTo(...q)}g.stroke()}}},
 moire(){return(g,p,t)=>{const off=14*Math.sin(t*.4),N=34*p|0;g.lineWidth=.5;[[-off-10,GOLD],[off+10,TURQ]].forEach(([cx,c])=>{g.strokeStyle=`rgba(${c},.7)`;for(let i=1;i<=N;i++){g.beginPath();g.arc(cx,0,i*2.9,0,TAU);g.stroke()}})}},
 interferencia(){const S=96,c=document.createElement('canvas');c.width=c.height=S;const cg=c.getContext('2d'),im=cg.createImageData(S,S);
  return(g,p,t)=>{const d=im.data;for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x=(i/S*2-1)*100,y=(j/S*2-1)*100,r=Math.hypot(x,y);let v=0;if(r<100*p){v=Math.cos(.55*Math.hypot(x+34,y)-t*2.2)+Math.cos(.55*Math.hypot(x-34,y)-t*2.2);v=Math.pow((v+2)/4,3)}
   const o=(j*S+i)*4,k=clamp(v);d[o]=105+(246-105)*k;d[o+1]=218+(227-218)*k;d[o+2]=206+(168-206)*k;d[o+3]=k*210*clamp((100-r)/25)}cg.putImageData(im,0,0);g.drawImage(c,-100,-100,200,200)}},
 estrellas(o){const L=o.L||[[5,2],[7,3],[9,4],[12,5]];return(g,p,t)=>{g.lineWidth=.6;L.forEach(([n,k],i)=>{const pp=clamp(p*L.length*.9-i*.7);if(!pp)return;const R=92-i*17,rot=t*.07*(i%2?-1:1);g.strokeStyle=`rgba(${i%2?TURQ:GOLD},.8)`;g.beginPath();const M=Math.floor(n*pp)+1;for(let s=0;s<=M&&s<=n;s++){const a=rot+s*k*TAU/n-Math.PI/2;s?g.lineTo(R*Math.cos(a),R*Math.sin(a)):g.moveTo(R*Math.cos(a),R*Math.sin(a))}g.stroke()})}},
 fibonacci(){const ph=1.618034,P=[];for(let i=0;i<=900;i++){const th=i/900*4.4*Math.PI,r=1.25*Math.pow(ph,2*th/Math.PI);P.push([r*Math.cos(th),r*Math.sin(th)])}
  return(g,p,t)=>{g.rotate(t*.05);g.lineWidth=.6;for(let k=0;k<9;k++){const pp=clamp(p*10-k*.8);if(!pp)continue;const w=96*Math.pow(1/ph,k),h=w/ph;g.save();g.rotate(k*Math.PI/2*-1);g.strokeStyle=`rgba(${k%2?TURQ:GOLD},.55)`;g.strokeRect(-w/2,-h/2,w*pp,h*pp);g.restore()}
   const N=P.length*p|0;g.strokeStyle=`rgba(${GOLD},.95)`;g.lineWidth=.9;g.beginPath();for(let i=0;i<N;i++)i?g.lineTo(P[i][0],P[i][1]):g.moveTo(P[i][0],P[i][1]);g.stroke()}},
 onda(){return(g,p,t)=>{g.lineWidth=.7;for(let n=1;n<=6;n++){const y=-78+n*24,W=cl=>cl;g.beginPath();const M=Math.floor(120*p);for(let i=0;i<=M;i++){const x=-90+i/120*180,u=i/120,psi=Math.sin(n*Math.PI*u)*Math.cos(t*(.8+n*.25)),dens=psi*psi;i?g.lineTo(x,y-dens*20*(n>3?.8:1)):g.moveTo(x,y)}g.strokeStyle=`rgba(${n%2?GOLD:TURQ},.85)`;g.stroke();g.fillStyle=`rgba(${n%2?GOLD:TURQ},.07)`;g.lineTo(-90+M/120*180,y);g.lineTo(-90,y);g.fill()}}},
 sierpinski(){const P=[],R=rnd(11),v=[[0,-90],[78,45],[-78,45]];let x=0,y=0;for(let i=0;i<9000;i++){const q=v[(R()*3)|0];x=(x+q[0])/2;y=(y+q[1])/2;if(i>10)P.push([x,y])}
  return(g,p,t)=>{const N=P.length*p|0,c=Math.cos(t*.12),s=Math.sin(t*.12);for(let i=0;i<N;i++){g.fillStyle=`rgba(${i%3?GOLD:TURQ},.7)`;g.fillRect(P[i][0]*c-P[i][1]*s,P[i][0]*s+P[i][1]*c,1,1)}}},
 bloch(){return(g,p,t)=>{const a=t*.35,ca=Math.cos(a),sa=Math.sin(a);g.lineWidth=.5;const R=86;
   for(let i=0;i<8*p;i++){const th=i/8*Math.PI;g.strokeStyle=`rgba(${GOLD},.6)`;g.beginPath();g.ellipse(0,0,Math.abs(Math.cos(th+a)*R),R,0,0,TAU);g.stroke()}
   for(let i=-3;i<=3;i++){const y=i/4*R,rr=Math.sqrt(R*R-y*y);if(Math.abs(i)/4>p*1.2)continue;g.strokeStyle=`rgba(${TURQ},.6)`;g.beginPath();g.ellipse(0,y,rr,rr*.28,0,0,TAU);g.stroke()}
   if(p>.3){g.strokeStyle=`rgba(${GOLD},.9)`;g.lineWidth=1;const th=1+.5*Math.sin(t*.5),ph=t*1.4,vx=Math.sin(th)*Math.cos(ph),vy=Math.cos(th),vz=Math.sin(th)*Math.sin(ph),X=(vx*ca+vz*sa)*R,Y=-vy*R*.9;g.beginPath();g.moveTo(0,0);g.lineTo(X,Y);g.stroke();g.fillStyle='#fff6d6';g.beginPath();g.arc(X,Y,3,0,TAU);g.fill()}}},
 cristal(){const S=[],R=rnd(31);(function br(x,y,a,l,d){if(d>4||l<3)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;S.push([x,y,x2,y2,d]);br(x2,y2,a-.9,l*.5,d+1);br(x2,y2,a+.9,l*.5,d+1);br(x2,y2,a,l*.62,d+1)})(0,0,-Math.PI/2,30,0);
  const arms=[];for(let k=0;k<6;k++){const c=Math.cos(k*TAU/6),s=Math.sin(k*TAU/6);S.forEach(q=>arms.push([q[0]*c-q[1]*s,q[0]*s+q[1]*c,q[2]*c-q[3]*s,q[2]*s+q[3]*c,q[4]]))}arms.sort((a,b)=>a[4]-b[4]);
  return(g,p,t)=>{const N=arms.length*p|0,c=Math.cos(t*.08),s=Math.sin(t*.08);g.lineWidth=.6;for(let i=0;i<N;i++){const q=arms[i];g.strokeStyle=`rgba(${q[4]%2?TURQ:GOLD},.85)`;g.beginPath();g.moveTo(q[0]*c-q[1]*s,q[0]*s+q[1]*c);g.lineTo(q[2]*c-q[3]*s,q[2]*s+q[3]*c);g.stroke()}}},
 ondas(){return(g,p,t)=>{const N=10*p|0;g.lineWidth=.6;for(let i=0;i<N;i++){const r=((i*10+t*9)%100);g.strokeStyle=`rgba(${i%2?TURQ:GOLD},${.8*(1-r/100)})`;g.beginPath();g.arc(0,0,r*.95,0,TAU);g.stroke()}
   g.fillStyle='#fff6d6';g.beginPath();g.arc(0,0,2.5*p,0,TAU);g.fill()}},
 helice(){return(g,p,t)=>{const N=70*p|0;for(let i=0;i<N;i++){const u=i/70,y=-88+u*176,ph=u*TAU*2.2+t*1.2,x1=34*Math.sin(ph),x2=-x1,z=Math.cos(ph);g.strokeStyle=`rgba(${GOLD},.35)`;g.lineWidth=.5;g.beginPath();g.moveTo(x1,y);g.lineTo(x2,y);g.stroke();
   g.fillStyle=`rgba(${GOLD},${.55+.4*z})`;g.beginPath();g.arc(x1,y,2.2+z*.9,0,TAU);g.fill();g.fillStyle=`rgba(${TURQ},${.55-.4*z})`;g.beginPath();g.arc(x2,y,2.2-z*.9,0,TAU);g.fill()}}}
};
const VNAMES=[['chladni',{m:3,n:5}],['phyllo',{}],['harmonografo',{}],['lorenz',{}],['dejong',{}],['rosa',{k:5}],['espiro',{}],['florvida',{}],['yantra',{}],['toro',{}],['moire',{}],['interferencia',{}],['estrellas',{}],['fibonacci',{}],['onda',{}],['sierpinski',{}],['bloch',{}],['cristal',{}],['ondas',{}],['helice',{}],['chladni',{m:2,n:7}],['rosa',{k:7}],['dejong',{A:[1.641,1.902,.316,1.525]}],['harmonografo',{a:[3,2.02,5]}],['espiro',{R:80,r:17,d:52}]];
/* ====== FOTOS: cada una con su propio revelado y siempre sombreada ====== */
const IMG=[
 ['atardecer-monte-1','iris'],['obra-colibri','cortina'],['guitarra-3','enfoque'],['teatro-frida','diagonal'],['obra-ovalo','persianas'],['guitarra-6','caida'],['bahia','iris'],['guitarra-1','diagonal'],
 ['obra-animales','enfoque'],['guitarra-5','cortina'],['atardecer-monte-2','persianas'],['guitarra-7','iris'],['obra-quetzal','diagonal'],['guitarra-2','cortina'],['guitarra-4','enfoque'],['espiral','persianas']];
const NOT=['Detalle de obra original','Detalle de guitarra joya original','Atardecer','Escena','Detalle de obra'];
/* ====== separadores: visual / foto alternados, sin repetir dentro de la página ====== */
const items=[];
const secs=[...document.querySelectorAll('main > section')].filter((s,i)=>i>0&&i%2===1);
const vo=(pi*5)%VNAMES.length,io=(pi*3)%IMG.length;let vi=0,ii=0;
const vis=[];
function mkVisual(spec,idx){const d=document.createElement('div');d.className='vx '+(idx%3==0?'c':idx%3==1?'l':'r');d.setAttribute('aria-hidden','true');
 const cv=document.createElement('canvas');d.appendChild(cv);const[name,opt]=spec;
 const o={...opt};if(name==='chladni'&&!opt.m){o.m=2+pi%4;o.n=5+pi%3}if(name==='rosa'&&!opt.k)o.k=3+pi%6;
 const draw=V[name](o);return{el:d,cv,g:cv.getContext('2d'),draw,p:RM?1:0,S:0,vis:false,tag:name}}
function mkFoto(spec,idx){const[n,fx]=spec;const f=document.createElement('figure');f.className='ip ip-'+fx+(idx%2?' r':' l');
 const im=new Image();im.loading='lazy';im.decoding='async';im.alt=NOT[IMG.findIndex(s=>s[0]===n)%NOT.length]||'';im.src=base+'img/galeria/'+n+'.webp';f.appendChild(im);
 im.addEventListener('contextmenu',e=>e.preventDefault());im.draggable=false;return{el:f,foto:true,p:RM?1:0,vis:false}}
secs.forEach((s,k)=>{let it;if(k%2===0){it=mkVisual(VNAMES[(vo+vi*7)%VNAMES.length],k);vi++}else{it=mkFoto(IMG[(io+ii*5)%IMG.length],k);ii++}s.before(it.el);items.push(it)});
/* ====== galería de la colección: todas las guitarras y obras, cada una con su aparición ====== */
if(page==='coleccion'){const M=document.querySelector('main');const secs2=[...M.children].filter(x=>x.tagName==='SECTION');
 const GL=['guitarra-1','guitarra-2','guitarra-3','guitarra-4','guitarra-5','guitarra-6','guitarra-7','obra-colibri','obra-ovalo','obra-animales','obra-quetzal'];
 const sec=document.createElement('section');sec.className='gx';sec.setAttribute('aria-label','Guitarras joya y detalles de obra');
 const tr=document.createElement('div');tr.className='gx-tr';
 GL.forEach((n,i)=>{const f=document.createElement('figure');f.className='gx-f';f.style.setProperty('--d',(i%4)*.12+'s');const im=new Image();im.loading='lazy';im.decoding='async';im.draggable=false;im.alt=n.startsWith('guitarra')?'Detalle de guitarra joya original':'Detalle de obra original';im.src=base+'img/galeria/'+n+'.webp';im.addEventListener('contextmenu',e=>e.preventDefault());f.appendChild(im);tr.appendChild(f)});
 sec.appendChild(tr);(secs2[1]||secs2[0]).after(sec);
 const go=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');go.unobserve(x.target)}}),{threshold:.25});tr.querySelectorAll('.gx-f').forEach(f=>go.observe(f))}
/* ====== flores propias de cada página ====== */
const hero=document.querySelector('.sb-hero');
const SHAPES=['hoja','gota','aguja','corazon','lobulo','onda','lazo','espiral','pluma','rombo','tulipan','flecha','trebol'];
const NP=[5,8,6,9,7,12,10,13,16,8,21,11,24];
const FL={shape:SHAPES[pi%13],n:NP[pi%13],layers:3+pi%3,ap:pi%4,ex:(pi*3+1)%4,rot:(pi%2?-1:1)*(.04+.02*(pi%4))};
function petal(g,s,L,W){g.beginPath();const m=g.moveTo.bind(g),b=g.bezierCurveTo.bind(g);
 switch(s){
  case'hoja':m(0,0);b(W,-L*.25,W,-L*.75,0,-L);b(-W,-L*.75,-W,-L*.25,0,0);break;
  case'gota':m(0,0);b(W*.5,-L*.1,W*1.3,-L*.7,0,-L);b(-W*1.3,-L*.7,-W*.5,-L*.1,0,0);break;
  case'aguja':m(0,0);b(W*.5,-L*.4,W*.2,-L*.8,W*.1,-L);b(-W*.1,-L*.8,-W*.5,-L*.4,0,0);break;
  case'corazon':m(0,0);b(W*1.1,-L*.3,W*1.2,-L*.95,W*.2,-L*.92);b(0,-L*.88,0,-L*.88,0,-L*.84);b(0,-L*.88,0,-L*.88,-W*.2,-L*.92);b(-W*1.2,-L*.95,-W*1.1,-L*.3,0,0);break;
  case'lobulo':m(0,0);b(W*.4,-L*.2,W*.5,-L*.45,0,-L*.45);g.arc(0,-L*.72,L*.28,Math.PI/2,Math.PI*2.5,true);break;
  case'onda':m(0,0);b(W*1.2,-L*.2,-W*.8,-L*.6,W*.3,-L);b(-W*.6,-L*.7,W*.9,-L*.35,0,0);break;
  case'lazo':m(0,0);b(W*1.4,-L*.3,W*1.4,-L*1.05,0,-L*.55);b(-W*1.4,-L*1.05,-W*1.4,-L*.3,0,0);break;
  case'espiral':m(0,0);b(W*1.5,-L*.1,W*1.2,-L*.9,-W*.3,-L);b(W*.4,-L*.6,W*.2,-L*.3,0,0);break;
  case'pluma':m(0,0);g.lineTo(0,-L);for(let i=1;i<7;i++){const y=-L*i/7.5;m(0,y);g.lineTo(W*(1-i/8),y-L*.12);m(0,y);g.lineTo(-W*(1-i/8),y-L*.12)}break;
  case'rombo':m(0,0);g.lineTo(W,-L*.45);g.lineTo(0,-L);g.lineTo(-W,-L*.45);g.closePath();break;
  case'tulipan':m(-W*.5,0);b(-W*1.3,-L*.5,-W*.7,-L*.9,0,-L);b(W*.7,-L*.9,W*1.3,-L*.5,W*.5,0);g.closePath();break;
  case'flecha':m(0,0);g.lineTo(W*.9,-L*.6);g.lineTo(W*.25,-L*.55);g.lineTo(0,-L);g.lineTo(-W*.25,-L*.55);g.lineTo(-W*.9,-L*.6);g.closePath();break;
  default:g.arc(0,-L*.3,L*.2,0,TAU);g.moveTo(-W*.9+L*.2,-L*.6);g.arc(-W*.9,-L*.6,L*.2,0,TAU);g.moveTo(W*.9+L*.2,-L*.6);g.arc(W*.9,-L*.6,L*.2,0,TAU);g.moveTo(0,0);g.lineTo(0,-L*.3);
 }}
let fcv,fg,fS=0,fdpr=1,fvis=true,frun=false,hh=1;
if(hero&&!document.getElementById('hilo')){
 fcv=document.createElement('canvas');fcv.className='pe-hero';fcv.setAttribute('aria-hidden','true');hero.prepend(fcv);fg=fcv.getContext('2d');
 /* foto sombreada de fondo, distinta en cada página */
 const BGS=['atardecer-monte-1','teatro-frida','bahia','atardecer-monte-2','espiral','atardecer-monte-1','bahia','teatro-frida','atardecer-monte-2','espiral','bahia','atardecer-monte-1','teatro-frida'];
 const bg=document.createElement('div');bg.className='ph-bg';bg.setAttribute('aria-hidden','true');bg.style.backgroundImage=`url(${base}img/galeria/${BGS[pi%13]}.webp)`;bg.dataset.z=pi%3;hero.prepend(bg);
 const T0=performance.now(),start=T0;
 const layers=[];for(let l=0;l<FL.layers;l++)layers.push({n:FL.n*(l==2?2:1),len:92-l*(60/FL.layers)*1.1,w:.24+.08*((l+pi)%3),sp:(l%2?-1:1)*(FL.rot+l*.02),ph:l*.37});
 const aps=['brotar','giro','cascada','respiro'],exs=['cierra','dispersa','gira','cae'];
 function frame(ms){const w=fcv.clientWidth;if(w!==fS){fS=w;fdpr=Math.min(devicePixelRatio||1,1.6);fcv.width=fcv.height=Math.round(fS*fdpr)}
  const hr=hero.getBoundingClientRect();hh=hr.height;const so=RM?0:clamp(-hr.top/(hh*.85));const op=RM?1:clamp((ms-start)/3200);
  const c=fS*fdpr/2,T=RM?0:ms/1000;fg.setTransform(1,0,0,1,0,0);fg.clearRect(0,0,fcv.width,fcv.height);fg.translate(c,c);fg.scale(c/100*.95,c/100*.95);fg.globalCompositeOperation='lighter';
  const ap=FL.ap,ex=FL.ex;
  layers.forEach((Ly,li)=>{const n=Ly.n;let grow=1,rotx=0,al=1,ty=0,scale=1;const lu=Math.min(1,9/n);
   // aparición
   const o=ease(clamp(op*1.25-li*.1));
   if(ap==0)grow=o;else if(ap==1){grow=Math.min(1,o*1.3);rotx=(1-o)*3.2}else if(ap==2){grow=1}else{grow=ease(clamp(op*2-li*.35))}
   // salida
   if(ex==0){grow*=1-so*.75;al=1-so}else if(ex==1){scale=1+so*.7;al=1-so}else if(ex==2){rotx+=so*1.6*(li%2?-1:1);scale=1-so*.5;al=1-so*.9}else{ty=so*60;al=1-so}
   if(al<=.01)return;al*=lu;
   for(let i=0;i<n;i++){let gi=grow;if(ap==2){gi=ease(clamp(op*3.2-i/n*2.2-li*.1))}if(gi<=.01)continue;
    const L=Ly.len*(1+.05*Math.sin(T*.7+li))*gi*scale,W=L*Ly.w;fg.save();fg.translate(0,ty);fg.rotate(i/n*TAU+Ly.ph+T*Ly.sp+rotx);
    const gr=fg.createLinearGradient(0,0,0,-L);gr.addColorStop(0,'rgba(212,175,106,0)');gr.addColorStop(.55,li%2?`rgba(${TURQ},${.13*al})`:`rgba(${GOLD},${.12*al})`);gr.addColorStop(1,`rgba(${TURQ},${.02*al})`);
    petal(fg,FL.shape,L,W);fg.fillStyle=gr;fg.fill();fg.lineWidth=.35;fg.strokeStyle=li%2?`rgba(${TURQ},${.34*al})`:`rgba(${GOLD},${.3*al})`;fg.stroke();fg.restore()}});
  if(fvis&&!RM)requestAnimationFrame(frame);else frun=false}
 const go=()=>{if(!frun){frun=true;requestAnimationFrame(frame)}};go();
 new IntersectionObserver(e=>{fvis=e[0].isIntersecting;if(fvis)go()}).observe(hero)}
/* ====== bucle de visuales y fotos ====== */
const ob=new IntersectionObserver(es=>es.forEach(e=>{const it=items.find(x=>x.el===e.target);if(it){it.vis=e.isIntersecting;if(e.isIntersecting)run()}}),{rootMargin:'80px'});
items.forEach(i=>ob.observe(i.el));
let running=false;
function sizeV(it){const w=it.cv.clientWidth;if(w===it.S)return;it.S=w;const d=Math.min(devicePixelRatio||1,1.5);it.cv.width=it.cv.height=Math.round(w*d);it.d=d}
function frameV(ms){const vh=innerHeight;let any=false;const t=RM?0:ms/1000;
 items.forEach(it=>{if(!it.vis)return;const r=it.el.getBoundingClientRect(),p=RM?1:clamp((vh*.92-r.top)/(vh*.62));
  if(it.foto){it.el.style.setProperty('--p',ease(p).toFixed(3));it.el.style.setProperty('--y',((r.top+r.height/2-vh/2)*-.06).toFixed(1)+'px');return}
  any=true;sizeV(it);const g=it.g,c=it.S*it.d/2;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,it.cv.width,it.cv.height);g.translate(c,c);g.scale(c/100*.96,c/100*.96);g.lineCap='round';g.save();it.draw(g,ease(p),t);g.restore()});
 if(items.some(i=>i.vis)&&!RM)requestAnimationFrame(frameV);else running=false}
function run(){if(!running){running=true;requestAnimationFrame(frameV)}}
if(RM){requestAnimationFrame(frameV)}
/* ====== textos: cada título y párrafo aparece de una manera ====== */
const FX=['blur','sube','lados','zoom','giro','espacio','cae','brillo'];
let hi=pi;document.querySelectorAll('h1,h2').forEach(h=>{if(!h.querySelector('.sb-w'))return;h.classList.add('fx-'+FX[hi++%FX.length])});
let pj=pi;document.querySelectorAll('main p.sb-p, main blockquote.sb-p').forEach(p=>{const k=(pj++)%5;if(k)p.classList.add('pp'+k)});
/* lectura que se ilumina: un párrafo largo por página */
const ps=[...document.querySelectorAll('main p')].filter(p=>p.textContent.length>140&&!p.closest('.hl,form,nav,footer'));
if(ps.length&&!RM){const p=ps[Math.min(ps.length-1,pi%3)],ws=[];const tw=document.createTreeWalker(p,4),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
 ns.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=document.createElement('span');s.className='lw';s.textContent=w;ws.push(s);f.append(s)});n.replaceWith(f)});
 p.classList.add('leer');p.classList.remove('sb-p','pp1','pp2','pp3','pp4');p.style.opacity=1;p.style.filter='none';
 const upd=()=>{const r=p.getBoundingClientRect(),k=clamp((innerHeight*.85-r.top)/(innerHeight*.55+r.height*.4)),N=ws.length*k;ws.forEach((s,i)=>s.classList.toggle('on',i<N))};
 addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd()}
/* ====== modo día / noche ====== */
const H=document.documentElement;let dia=false;try{dia=localStorage.getItem('cs-modo')==='dia'}catch(e){}
const btn=document.createElement('button');btn.className='mo-btn';btn.type='button';
const ico=d=>d?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const apply=()=>{H.classList.toggle('dia',dia);btn.innerHTML=ico(dia)+'<span>'+(dia?'Noche':'Día')+'</span>';btn.setAttribute('aria-label',dia?'Cambiar a modo noche':'Cambiar a modo día');btn.setAttribute('aria-pressed',dia)};
btn.addEventListener('click',()=>{dia=!dia;try{localStorage.setItem('cs-modo',dia?'dia':'noche')}catch(e){}apply()});
document.body.append(btn);apply();
})();
