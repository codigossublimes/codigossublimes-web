/* Estructuras de la naturaleza (hiperboloides, catenarias, árboles-columna, helicoides, paraboloides hiperbólicos, espirales, panales)
   dibujadas por la luz, pétalos de geometría y hilo de luz en todas las páginas. */
(()=>{
if(window.NAT)return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const f=n=>(+n).toFixed(1);
const A=(d,c='')=>`<path class="na ${c}" pathLength="1" d="${d}"/>`;
const pol=(p,z)=>'M'+p.map(q=>f(q[0])+' '+f(q[1])).join('L')+(z?'Z':'');
const ell=(cx,cy,rx,ry)=>`M${f(cx-rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx+rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx-rx)} ${f(cy)}Z`;
const seg=(a,b,c='')=>A(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`,c);
const FORMS={
 catenaria(){let t=A('M6 136H194');
  for(let k=0;k<5;k++){const W=86-k*15,H=118-k*21,a=W/1.15,c=Math.cosh(W/a)-1,p=[];
   for(let i=0;i<=40;i++){const x=-W+2*W*i/40;p.push([100+x,136-H*(1-(Math.cosh(x/a)-1)/c)])}
   t+=A(pol(p),k%2?'t':'')}
  return t},
 hiperboloide(){const cx=100,R=46,ry=9,y0=22,y1=130,ph=2,n=22;
  let t=A(ell(cx,y0,R,ry))+A(ell(cx,y1,R,ry))+A(ell(cx,76,R*Math.cos(ph/2),ry*Math.cos(ph/2)),'t');
  for(const s of[1,-1])for(let i=0;i<n;i++){const a=i/n*2*Math.PI,b=a+s*ph;
   t+=seg([cx+R*Math.cos(a),y0+ry*Math.sin(a)],[cx+R*Math.cos(b),y1+ry*Math.sin(b)],s>0?'':'t')}
  return t},
 arbol(){const L=[];(function r(x,y,a,l,d){const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l,cx=(x+x2)/2+Math.cos(a+1.57)*l*.12,cy=(y+y2)/2+Math.sin(a+1.57)*l*.12;
   (L[d]=L[d]||[]).push(`M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}`);
   if(d<4){r(x2,y2,a-.46,l*.74,d+1);r(x2,y2,a+.46,l*.74,d+1);if(!d)r(x2,y2,a+.05,l*.8,d+1)}})(100,146,-Math.PI/2,38,0);
  return A('M72 146H128')+L.map((p,d)=>p.map(q=>A(q,d>2?'t':'')).join('')).join('')},
 helicoide(){let t=A(ell(100,132,36,7))+A(ell(100,18,36,7),'t');const P=[[],[]];
  for(let i=0;i<=80;i++){const u=i/80,y=132-114*u,ph=u*2*Math.PI*2.5;P[0].push([100+36*Math.sin(ph),y]);P[1].push([100+36*Math.sin(ph+Math.PI),y])}
  t+=A(pol(P[0]))+A(pol(P[1]));
  for(let i=2;i<80;i+=3)t+=seg(P[0][i],P[1][i],'t');return t},
 paraboloide(){const P0=[22,122],P1=[178,132],P2=[172,38],P3=[28,76],L=(a,b,s)=>[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s];
  let t=A(pol([P0,P1,P2,P3],1));
  for(let i=1;i<14;i++){const s=i/14;t+=seg(L(P0,P1,s),L(P3,P2,s))+seg(L(P0,P3,s),L(P1,P2,s),'t')}
  return t},
 nautilo(){const cx=108,cy=78,b=.26,pt=th=>{const r=1.4*Math.exp(b*th);return[cx+r*Math.cos(th),cy+r*Math.sin(th)]},p=[];
  for(let i=0;i<=220;i++)p.push(pt(i/220*4.6*Math.PI));
  let t=A(pol(p));
  for(let th=2*Math.PI;th<4.6*Math.PI;th+=Math.PI/3)t+=seg(pt(th),pt(th-2*Math.PI),'t');
  return t},
 panal(){const R=17,dx=Math.sqrt(3)*R,C=[];
  for(let q=-2;q<=2;q++)for(let r=-2;r<=2;r++){if(Math.abs(q+r)>2)continue;C.push([100+dx*(q+r/2),75+1.5*R*r,Math.abs(q)+Math.abs(r)+Math.abs(q+r)])}
  return C.sort((a,b)=>a[2]-b[2]).map(([x,y,d])=>{const p=[];for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3;p.push([x+R*Math.cos(a),y+R*Math.sin(a)])}return A(pol(p,1),d%2?'t':'')}).join('')}
};
const NAT=window.NAT={names:Object.keys(FORMS),
 svg:n=>`<svg class="na-svg" viewBox="0 0 200 150" aria-hidden="true">${FORMS[n]()}</svg>`,
 scrub(el,p){const ps=el._ps||(el._ps=[...el.querySelectorAll('.na')]),n=ps.length;
  ps.forEach((e,k)=>{const s=k/n*.62,l=Math.max(0,Math.min(1,(p-s)/.38));e.style.strokeDashoffset=(1-l).toFixed(3)})}};
let seed=0;for(const ch of location.pathname.split('/').pop()||'index.html')seed+=ch.charCodeAt(0);
const home=!!document.getElementById('hilo');
const seps=[];
/* hilo de luz vertical que acompaña la lectura */
let th=null;
if(!home){th=document.createElement('div');th.className='na-hilo';th.setAttribute('aria-hidden','true');th.innerHTML='<i></i>';document.body.append(th)}
let tk=false;
function tick(){tk=false;const vh=innerHeight;
 seps.forEach(d=>{const r=d.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;NAT.scrub(d,RM?1:Math.max(0,Math.min(1,(vh*.95-r.top)/(vh*.6))))});
 if(th){const h=document.documentElement;th.style.setProperty('--p',(scrollY/Math.max(1,h.scrollHeight-vh)).toFixed(4))}}
if(!RM){addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(tick)}},{passive:true});addEventListener('resize',tick)}
tick();
/* las tarjetas y las fotos se abren al llegar */
if(!RM&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
  el.style.transitionDelay=(el._d||0)+'ms';el.classList.add('na-in');setTimeout(()=>{el.classList.remove('na-pre','na-in');el.style.transitionDelay=''},1600+(el._d||0))}),{threshold:.1});
 const grp=new Map();
 document.querySelectorAll('.sb-luz:not([data-aos]),.galeria-campo img,.foto-banda img,.caso img').forEach(el=>{
  const r=el.getBoundingClientRect();if(r.top<innerHeight*.92&&r.bottom>0)return;
  const k=grp.get(el.parentElement)||0;grp.set(el.parentElement,k+1);el._d=Math.min(k,5)*90;el.classList.add('na-pre');io.observe(el)})}
dispatchEvent(new Event('nat-ready'));
})();
