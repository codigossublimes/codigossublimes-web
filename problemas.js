/* Problemas → soluciones: toca una tarjeta y gira. Usa los textos originales del sitio. */
(()=>{
document.querySelectorAll('.problema-bloque').forEach(b=>{
 b.classList.add('fx');
 const caras=[b.querySelector('.problema-col-problema'),b.querySelector('.problema-col-solucion')];
 if(!caras[0]||!caras[1])return;
 const mk=(txt)=>{const x=document.createElement('button');x.type='button';x.className='fx-btn';x.textContent=txt;x.addEventListener('click',()=>{b.classList.toggle('vuelta');est()});return x};
 caras[0].append(mk('Ver la solución'));caras[1].append(mk('Volver al problema'));
 function est(){const v=b.classList.contains('vuelta');caras[0].inert=v;caras[1].inert=!v;caras[0].setAttribute('aria-hidden',v);caras[1].setAttribute('aria-hidden',!v)}
 est();
});
})();
