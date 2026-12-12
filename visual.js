/* Capa visual: progreso de lectura, geometría en héroes, separadores y parallax suave de fotos */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Barra de progreso
  var bar = document.createElement('div');
  bar.id = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // 2. Geometría sagrada en los héroes
  var geoSVG = (function () {
    var s = '<svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="0.8" aria-hidden="true">';
    [40, 80, 120, 160, 195].forEach(function (r) { s += '<circle r="' + r + '"/>'; });
    function poly(n, r, rot) {
      var p = [];
      for (var k = 0; k < n; k++) { var a = rot + 2 * Math.PI * k / n; p.push((r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1)); }
      return '<polygon points="' + p.join(' ') + '"/>';
    }
    s += poly(6, 120, -Math.PI / 2) + poly(6, 120, -Math.PI / 3) + poly(12, 160, 0) + poly(8, 80, Math.PI / 8);
    for (var k = 0; k < 24; k++) { var a = 2 * Math.PI * k / 24; s += '<line x1="' + (40 * Math.cos(a)).toFixed(1) + '" y1="' + (40 * Math.sin(a)).toFixed(1) + '" x2="' + (195 * Math.cos(a)).toFixed(1) + '" y2="' + (195 * Math.sin(a)).toFixed(1) + '" opacity="0.4"/>'; }
    return s + '<circle r="4" fill="currentColor"/></svg>';
  })();
  document.querySelectorAll('.app-hero,.sistema-hero,.inversion-hero,.org-hero,.retiro-hero,.diplomado-hero,.ter-hero,.coleccion-hero,.equipo-hero,.hero').forEach(function (h) {
    h.classList.add('hero-con-geo');
    var d = document.createElement('div'); d.className = 'geo-deco'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = geoSVG;
    h.insertBefore(d, h.firstChild);
  });

  // 3. Separadores ornamentales entre secciones
  var sepSVG = '<svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><polygon points="0,-9 9,0 0,9 -9,0"/><circle r="3.2" fill="currentColor"/></svg>';
  document.querySelectorAll('main > section').forEach(function (s) {
    if (!s.previousElementSibling || s.previousElementSibling.classList.contains('sep-geo')) return;
    var sep = document.createElement('div'); sep.className = 'sep-geo'; sep.setAttribute('aria-hidden', 'true');
    sep.innerHTML = '<span>' + sepSVG + '</span>'; s.parentNode.insertBefore(sep, s);
  });

  // 4. Progreso + parallax suave de las bandas de foto
  var bands = [].slice.call(document.querySelectorAll('.foto-banda'));
  var ticking = false;
  function update() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 0) + '%';
    if (!reduced) bands.forEach(function (b) {
      var r = b.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      b.querySelector('img').style.transform = 'translateY(' + ((r.top + r.height / 2 - vh / 2) * -0.07).toFixed(1) + 'px)';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update); update();
})();
