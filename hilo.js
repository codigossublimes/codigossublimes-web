(()=>{
const root=document.querySelector('.hl');if(!root)return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
/* geometrías */
const P=(n,r,o=0)=>Array.from({length:n},(_,i)=>{const a=o+i*2*Math.PI/n-Math.PI/2;return[r*Math.cos(a),r*Math.sin(a)]});
const poly=(p,c='')=>`<polygon class="hl-s ${c}" pathLength="1" points="${p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}"/>`;
const ln=(a,b,c='')=>`<line class="hl-s ${c}" pathLength="1" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
const ci=(x,y,r,c='')=>`<circle class="hl-s ${c}" pathLength="1" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const lobo=(k,R,ph=0,c='')=>{let d='';for(let i=0;i<=200;i++){const t=i/200*2*Math.PI,r=R*Math.pow(Math.abs(Math.cos(k*(t-ph))),.9),x=r*Math.cos(t),y=r*Math.sin(t);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return `<path class="hl-s ${c}" pathLength="1" d="${d}Z"/>`};
const G={
 cubo(){return ci(0,0,68,'t')+lobo(1,62)+lobo(1,40,Math.PI/2,'t')+ci(0,0,22)},
 espiral(){return ci(0,0,68,'t')+lobo(2,62)+lobo(2,44,Math.PI/4,'t')+lobo(2,26)},
 octaedro(){return ci(0,0,68,'t')+lobo(3,62)+lobo(3,44,Math.PI/6,'t')+lobo(3,26)+ci(0,0,12)},
 piramide(){return ci(0,0,68,'t')+lobo(4,62)+lobo(4,44,Math.PI/8,'t')+lobo(4,26)},
 flor(){return ci(0,0,68,'t')+lobo(6,64)+lobo(6,48,Math.PI/12,'t')+lobo(3,34)+lobo(2,20,0,'t')+ci(0,0,8)}
};
root.querySelectorAll('.hl-geo').forEach(g=>{const f=G[g.dataset.geo];if(!f)return;g.innerHTML=`<svg viewBox="-72 -72 144 144" aria-hidden="true">${f()}<circle class="hl-dot" r="3"/></svg>`;g.querySelectorAll('.hl-s').forEach((e,i)=>e.style.setProperty('--k',i))});
/* estructuras de la naturaleza (Gaudí): se esbozan en los espacios vacíos al paso de la luz */
const arq=document.createElement('div');arq.className='hl-arq';arq.setAttribute('aria-hidden','true');root.prepend(arq);
const ars=[];let arY=[];
(()=>{const mk=()=>{['hiperboloide','arbol','nautilo','catenaria'].forEach((n,i)=>{const s=document.createElement('div');s.className='hl-ar '+(i%2?'r':'l');s.innerHTML=window.NAT.svg(n);window.NAT.scrub(s,0);arq.appendChild(s);ars.push(s)});placeArq();drawArq(-1e9,RM)};
 window.NAT?Promise.resolve().then(mk):addEventListener('nat-ready',()=>Promise.resolve().then(mk),{once:true})})();
function placeArq(){const H=Math.min(root.clientWidth*.78,430)*.75;
 ars.forEach((s,i)=>{const c=caps[i],n=caps[i+1];if(!c||!n)return;
  const y=(c.offsetTop+c.offsetHeight+n.offsetTop)/2;arY[i]=[y,H];s.style.top=(y-H/2)+'px'})}
function drawArq(hy,all){ars.forEach((s,i)=>{const a=arY[i];if(!a)return;
 const p=all?1:Math.max(0,Math.min(1,(hy-(a[0]-a[1]*.75))/(a[1]*1.4)));
 if(s._p===p)return;s._p=p;window.NAT.scrub(s,p);s.classList.toggle('lit',p>.02&&p<.98)})}
/* hilo */
const svg=root.querySelector('.hl-svg'),pa=svg.querySelector('.hl-path'),ba=svg.querySelector('.hl-base'),hd=svg.querySelector('.hl-head'),gr=svg.querySelector('#hlg');
const caps=[...root.querySelectorAll('.hl-cap')];
let L=1,tab=[],pts=[],cur=0,vis=false;
function build(){
 const r=root.getBoundingClientRect(),W=root.clientWidth,H=root.clientHeight,amp=Math.min(W*.36,240);
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 gr.setAttribute('y2',H);
 pts=[{x:W/2,y:0}];
 caps.forEach(c=>{const b=c.querySelector('.hl-geo').getBoundingClientRect();pts.push({x:b.left-r.left+b.width/2,y:b.top-r.top+b.height/2,el:c})});
 pts.push({x:W/2,y:H});
 let d=`M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dy=b.y-a.y;
  d+=` C${(a.x+amp).toFixed(1)} ${(a.y+dy*.34).toFixed(1)} ${(b.x-amp).toFixed(1)} ${(a.y+dy*.66).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`}
 pa.setAttribute('d',d);ba.setAttribute('d',d);
 L=pa.getTotalLength();pa.style.strokeDasharray=L;
 tab=[];const N=500;for(let i=0;i<=N;i++){const q=pa.getPointAtLength(L*i/N);tab.push([L*i/N,q.x,q.y])}
 placeArq();
}
function at(y){let lo=0,hi=tab.length-1;while(hi-lo>1){const m=(lo+hi)>>1;tab[m][2]<y?lo=m:hi=m}return tab[hi]}
function frame(){
 const r=root.getBoundingClientRect(),vh=innerHeight,ty=vh*.6-r.top;
 const t=ty<=0?[0,pts[0].x,0]:at(Math.min(ty,root.clientHeight));
 const goal=RM?L:t[0];
 cur+= (goal-cur)*(RM?1:.14);if(Math.abs(goal-cur)<.3)cur=goal;
 pa.style.strokeDashoffset=L-cur;
 const q=pa.getPointAtLength(cur);hd.setAttribute('cx',q.x);hd.setAttribute('cy',q.y);
 root.classList.toggle('run',cur>2&&cur<L-2);
 pts.forEach((p,i)=>{if(p.el&&(RM||q.y>=p.y-vh*.12))p.el.classList.add('on')});
 drawArq(q.y,RM);
 root.querySelectorAll('.hl-foto').forEach(f=>{const b=f.parentElement.getBoundingClientRect();f.style.setProperty('--py',((b.top+b.height/2-vh/2)*-.07).toFixed(1)+'px')});
 if(vis)requestAnimationFrame(frame)
}
build();
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(frame)}vis=v},{rootMargin:'200px'}).observe(root);
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();cur=Math.min(cur,L)},200)});
addEventListener('load',()=>{build();setTimeout(build,1200)});
/* testimonios: uno suena a la vez */
root.querySelectorAll('.hl-v').forEach(c=>{const v=c.querySelector('video'),b=c.querySelector('button');
 b.addEventListener('click',()=>{root.querySelectorAll('.hl-v video').forEach(o=>{if(o!==v){o.pause()}});v.controls=true;c.classList.add('play');v.play()});
 v.addEventListener('ended',()=>{c.classList.remove('play');v.controls=false;v.load()})});
})();
/* ventanas de arte: suenan en silencio solo cuando están a la vista */
(()=>{const vs=document.querySelectorAll('.hl-cine video');if(!vs.length)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src&&v.dataset.src)v.src=v.dataset.src;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{})}else v.pause()}),{threshold:.35});
vs.forEach(v=>io.observe(v))})();
