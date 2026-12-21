/* Música de la web: un botón, sin sorpresas. Suena solo si la persona lo pide. */
(()=>{
if(document.querySelector('.mu-btn'))return;
const K='cs-sonido',T='cs-sonido-t',VOL=.42,SRC=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'')+'media/musica-432.mp3';
const css=document.createElement('style');css.textContent=`
.mu-btn{position:fixed;left:14px;bottom:60px;z-index:1990;display:flex;align-items:center;gap:10px;height:46px;padding:0 16px 0 12px;border-radius:99px;border:1px solid #d4af6a88;background:#031518e6;backdrop-filter:blur(8px);color:#F6E3A8;font:500 17px 'Cormorant Garamond',Georgia,serif;cursor:pointer;box-shadow:0 8px 28px #0007}
.mu-btn:focus-visible{outline:2px solid #69DACE;outline-offset:3px}
.mu-eq{display:flex;align-items:flex-end;gap:3px;height:18px}
.mu-eq i{display:block;width:3px;height:30%;background:#F6E3A8;border-radius:2px;transition:height .4s}
.mu-btn.on .mu-eq i{animation:mu-b 1.4s ease-in-out infinite}
.mu-btn.on .mu-eq i:nth-child(2){animation-delay:-.5s}.mu-btn.on .mu-eq i:nth-child(3){animation-delay:-.9s}.mu-btn.on .mu-eq i:nth-child(4){animation-delay:-.2s}
@keyframes mu-b{0%,100%{height:25%}50%{height:100%}}
.mu-btn.pulso{animation:mu-p 2.6s ease-in-out 3}
@keyframes mu-p{50%{box-shadow:0 0 0 8px #d4af6a22,0 0 30px #69dace66}}
@media(min-width:700px){.mu-btn{bottom:24px;left:24px}}
@media(prefers-reduced-motion:reduce){.mu-btn.on .mu-eq i{animation:none;height:70%}.mu-btn.pulso{animation:none}}`;
document.head.append(css);
const b=document.createElement('button');b.type='button';b.className='mu-btn';b.innerHTML='<span class="mu-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="mu-t"></span>';document.body.append(b);
const tx=b.querySelector('.mu-t'),a=new Audio();a.loop=true;a.preload='none';a.src=SRC;a.volume=0;
let quiere=false,fade;
const store=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},read=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}};
function ui(){b.classList.toggle('on',quiere&&!a.paused);tx.textContent=quiere?'Música':'Con música';b.setAttribute('aria-pressed',quiere?'true':'false');b.setAttribute('aria-label',quiere?'Silenciar la música':'Activar la música')}
function sube(){clearInterval(fade);fade=setInterval(()=>{a.volume=Math.min(VOL,a.volume+.02);if(a.volume>=VOL)clearInterval(fade)},100)}
function baja(fin){clearInterval(fade);fade=setInterval(()=>{a.volume=Math.max(0,a.volume-.04);if(a.volume<=0){clearInterval(fade);if(fin)fin()}},80)}
function activa(){quiere=true;store(K,'1');const t=parseFloat(read(T)||'0');return a.play().then(()=>{if(t>0&&a.currentTime<1)try{a.currentTime=t}catch(e){}sube();ui();return true}).catch(()=>{quiere=false;ui();return false})}
function silencia(){quiere=false;store(K,'0');baja(()=>{a.pause();ui()});ui()}
b.addEventListener('click',()=>{quiere?silencia():activa()});
setInterval(()=>{if(!a.paused)store(T,a.currentTime.toFixed(1))},1500);
addEventListener('pagehide',()=>{if(!a.paused)store(T,a.currentTime.toFixed(1))});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!a.paused)a.pause()}else if(quiere){a.play().then(sube).catch(()=>{})}});
ui();
/* si ya la había activado en otra página, intenta seguir; si el navegador no deja, queda el botón con aviso suave */
if(read(K)==='1'){activa().then(ok=>{if(!ok){b.classList.add('pulso');tx.textContent='Seguir con música'}})}
else setTimeout(()=>b.classList.add('pulso'),4000);
})();
