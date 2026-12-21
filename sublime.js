/* Capa sublime: patrones de densidad de probabilidad + textos animados */
(()=>{
const q=matchMedia('(prefers-reduced-motion:reduce)').matches, B=document.body;
const fix=()=>{if(B.getAttribute('data-theme'))B.removeAttribute('data-theme')};fix();
new MutationObserver(fix).observe(B,{attributes:true,attributeFilter:['data-theme']});
const fact=n=>n<2?1:n*fact(n-1);
function lag(k,a,x){let p=1,c=1+a-x;if(!k)return 1;for(let i=1;i<k;i++)[p,c]=[c,((2*i+1+a-x)*c-(i+a)*p)/(i+1)];return c}
function leg(l,m,x){let pmm=1,s=Math.sqrt(1-x*x);for(let i=1;i<=m;i++)pmm*=(2*i-1)*s;if(l==m)return pmm;let p1=x*(2*m+1)*pmm;for(let k=m+2;k<=l;k++)[pmm,p1]=[p1,((2*k-1)*x*p1-(k+m-1)*pmm)/(k-m)];return p1}
const cache={};
function orb(n,l,m,S){const key=[n,l,m,S].join();if(cache[key])return cache[key];
 const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),im=g.createImageData(S,S),V=new Float32Array(S*S),R=n*n*1.55+5;let M=0;
 for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x=(i/S*2-1)*R,z=(j/S*2-1)*R,r=Math.hypot(x,z)+1e-6,rho=2*r/n;
  let v=Math.exp(-rho/2)*rho**l*lag(n-l-1,2*l+1,rho)*leg(l,m,z/r);v*=v;V[j*S+i]=v;if(v>M)M=v}
 for(let t=0;t<S*S;t++){const v=Math.pow(V[t]/M,.36),o=t*4;let a,b,u,A,C;
  if(v<.5){u=v*2;A=[4,70,78];C=[60,205,192]}else{u=(v-.5)*2;A=[60,205,192];C=[250,224,150]}
  im.data[o]=A[0]+(C[0]-A[0])*u;im.data[o+1]=A[1]+(C[1]-A[1])*u;im.data[o+2]=A[2]+(C[2]-A[2])*u;im.data[o+3]=Math.min(1,v*2.3)*255}
 g.putImageData(im,0,0);return cache[key]=c}
const O=[[2,1,0],[3,2,0],[3,1,0],[4,3,0],[3,2,1],[4,2,0],[4,3,1],[2,0,0],[4,1,0],[5,3,1],[3,2,2],[4,2,1],[5,2,0],[5,4,1],[3,0,0],[4,3,2]];
let seed=0;for(const ch of location.pathname.split('/').pop()||'index.html')seed+=ch.charCodeAt(0);
/* patrón en el encabezado de cada página */
const hero=document.querySelector('.sb-codigos header,.hero,[class$="-hero"],[class*="-hero "]')||document.querySelector('main > section, main > header, body > section, body > header');
if(hero){hero.classList.add('sb-hero');const c=document.createElement('canvas');c.className='sb-patron';c.setAttribute('aria-hidden','true');hero.prepend(c);
 const g=c.getContext('2d');let W,H,T=[],on=true;
 function ini(){W=c.width=hero.clientWidth;H=c.height=hero.clientHeight;const s=W<700?130:230,cols=Math.ceil(W/s),rows=Math.ceil(H/s);T=[];
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const k=seed+x*5+y*11;T.push({x:(x+.5)*W/cols,y:(y+.5)*H/rows,s:s*1.02,a:O[k%O.length],b:O[(k+5)%O.length],f:(x*.7+y*1.3)})}}
 function draw(t){if(on||!t){g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(const p of T){const w=q?0:.5+.5*Math.sin(t*.00028+p.f),dx=(p.x/W-.5)*2,dy=(p.y/H-.5)*2,edge=Math.min(1,.16+.6*(dx*dx*.8+dy*dy*.6)),z=p.s*(1+.06*Math.sin(t*.0004+p.f));
   for(const [o,al] of [[p.a,1-w],[p.b,w]]){g.globalAlpha=al*edge*.72;g.drawImage(orb(...o,110),p.x-z/2,p.y-z/2,z,z)}}}
  if(!q)requestAnimationFrame(draw)}
 ini();draw(0);new ResizeObserver(()=>{if(hero.clientWidth!=W||Math.abs(hero.clientHeight-H)>40){ini();if(q)draw(0)}}).observe(hero);
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hero);}
/* separadores */
const secs=[...document.querySelectorAll('main > section')];
secs.forEach((s,i)=>{if(i<2||i%2)return;const d=document.createElement('div');d.className='sb-sep';d.setAttribute('aria-hidden','true');
 for(let k=0;k<7;k++){const c=document.createElement('canvas');c.width=c.height=90;c.style.setProperty('--i',k);c.getContext('2d').drawImage(orb(...O[(seed+i+k*3)%O.length],90),0,0);d.append(c)}
 s.before(d)});
/* luz que sigue al cursor */
document.querySelectorAll('.eco-card,.benefit-card,.pricing-card,.ref-card,.caso-caja,.faq-item,[class*="-card"]:not([class*="-card-"])').forEach(e=>{e.classList.add('sb-luz');
 e.addEventListener('pointermove',v=>{const b=e.getBoundingClientRect();e.style.setProperty('--mx',v.clientX-b.left+'px');e.style.setProperty('--my',v.clientY-b.top+'px')})});
/* textos */
if(!q&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sb-vis');io.unobserve(e.target)}}),{threshold:.05});
 document.querySelectorAll('h1,h2').forEach(h=>{if(h.closest('nav,footer,.sb-qg')||h.querySelector('[id],svg,button,input'))return;
  let i=0;const tw=document.createTreeWalker(h,4),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=document.createElement('span');s.className='sb-w';s.style.setProperty('--i',Math.min(i++,28));s.textContent=w;f.append(s)});n.replaceWith(f)});
  io.observe(h)});
 document.querySelectorAll('main p, main blockquote').forEach(p=>{if(p.closest('.sb-qg,form,[aria-live]'))return;p.classList.add('sb-p');io.observe(p)});
}
const b=document.createElement('div');b.className='sb-prev';b.textContent='Vista previa, no publicada';B.append(b);
})();
/* Sólidos platónicos, pirámide, espirales y polígonos flotando */
(()=>{
const q=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas');
c.className='sb-solidos';c.setAttribute('aria-hidden','true');document.body.append(c);
const g=c.getContext('2d'),p=(1+Math.sqrt(5))/2,s=[-1,1];
function solid(V){const m=Math.max(...V.map(v=>Math.hypot(...v)));V=V.map(v=>v.map(x=>x/m));let d=9,E=[];
 const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 V.forEach((a,i)=>V.forEach((b,j)=>{if(j>i)d=Math.min(d,D(a,b))}));
 V.forEach((a,i)=>V.forEach((b,j)=>{if(j>i&&D(a,b)<d*1.01)E.push([a,b])}));return E}
const cube=[],ico=[],dod=[];
for(const a of s)for(const b of s){for(const z of s){cube.push([a,b,z]);dod.push([a,b,z])}
 ico.push([0,a,b*p],[a,b*p,0],[b*p,0,a]);dod.push([0,a/p,b*p],[a/p,b*p,0],[b*p,0,a/p])}
const flat=n=>Array.from({length:n},(_,i)=>{const f=k=>[Math.cos(k/n*6.2832),Math.sin(k/n*6.2832),0];return[f(i),f(i+1)]});
const sp=Array.from({length:110},(_,i)=>{const f=k=>{const t=k*.13,r=.06*Math.exp(t*.19);return[r*Math.cos(t),r*Math.sin(t),0]};return[f(i),f(i+1)]});
const t4=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],oc=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const P=[[-1,.7,-1],[1,.7,-1],[1,.7,1],[-1,.7,1]],T=[0,-1,0],pir=[];P.forEach((v,i)=>pir.push([v,P[(i+1)%4]],[v,T]));
const rom=[[[0,-1,0],[.65,0,0]],[[.65,0,0],[0,1,0]],[[0,1,0],[-.65,0,0]],[[-.65,0,0],[0,-1,0]]];
const S=[solid(ico),sp,solid(dod),flat(6),solid(oc),pir,solid(cube),rom,solid(t4),flat(8)];
const L=[[.07,.22],[.93,.38],[.06,.66],[.94,.82],[.05,1.08],[.95,1.28],[.08,1.5],[.92,1.7],[.06,1.94],[.94,2.14]];
let W,H,r;function ini(){r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r}
ini();addEventListener('resize',()=>{ini();if(q)draw(0)});
function draw(t){g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H);
 const sm=W<700,k=sm?30:62,per=H*2.3,sy=q?0:scrollY*.28;
 S.forEach((E,i)=>{const y=((L[i][1]*H-sy)%per+per)%per-H*.15;if(y<-90||y>H+90)return;
  const x=L[i][0]*W,a=t*.00016*(i%2?1:-1)+i,b=t*.00011+i*.7,ca=Math.cos(a),sa=Math.sin(a),planar=[1,3,7,9].includes(i),cb=Math.cos(planar?b*.35:b),sb=Math.sin(planar?b*.35:b);
  g.strokeStyle=i%3?'rgba(230,194,120,'+(sm?.22:.34)+')':'rgba(105,218,206,'+(sm?.24:.38)+')';g.lineWidth=1;g.beginPath();
  for(const e of E){e.forEach((v,j)=>{let X=v[0]*ca-v[2]*sa,Z=v[0]*sa+v[2]*ca,Y=v[1];if(planar){X=v[0]*ca-v[1]*sa;Y=(v[0]*sa+v[1]*ca);Z=0}
   const Y2=Y*cb-Z*sb,Z2=Y*sb+Z*cb,f=k*3/(3+Z2);g[j?'lineTo':'moveTo'](x+X*f,y+Y2*f)})}
  g.stroke()});
 if(!q)requestAnimationFrame(draw)}
draw(0);
})();

/* capas de la experiencia: estructuras de la naturaleza, pétalos, hilo de luz y música en todas las páginas */
(()=>{const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
 const k=document.createElement('link');k.rel='stylesheet';k.href=base+'naturaleza.css';document.head.append(k);const k2=document.createElement('link');k2.rel='stylesheet';k2.href=base+'experiencia.css';document.head.append(k2);
 const L=f=>{const e=document.createElement('script');e.src=base+f;document.head.append(e)};
 L('naturaleza.js');L('experiencia.js');L('hiloviv.js');if(!document.querySelector('script[src*="musica.js"]'))L('musica.js')})();
