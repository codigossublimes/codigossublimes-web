# Códigos Sublimes — Sitio web

Sitio estático de **Arquitectura de la Percepción™** (Experiencias Sublimes Internacional).
Producción: https://www.codigossublimes.com · App (proyecto aparte): https://app.codigossublimes.com

## Stack
- HTML, CSS y JavaScript sin framework ni build.
- Librerías externas: particles.js y AOS (jsDelivr), Google Fonts (Playfair Display e Inter).
- Hosting: Vercel, desplegado desde GitHub. Cada rama genera una vista previa.
- Cabeceras y caché: `vercel.json`.

## Estructura
- `index.html`, `sistema.html`, `app.html`, `coleccion.html`, `diplomado.html`, `frutos.html`, `inversion.html`, `jose-y-mar.html`, `organizaciones.html`, `retiros.html`, `territorios.html`
- `terremoto.html`: página discreta de Terremoto (sin enlace en el menú ni en el sitemap; se comparte por enlace directo).
- `styles.css` (global) + un CSS por página; `main.js` (interacciones, botón de WhatsApp) y `quantum-bg.js` (fondo animado).
- `img/`: imágenes WebP; `img/og-codigos-sublimes.jpg` es la imagen para compartir (1200×630).

## Flujo de trabajo
1. Crear una rama, hacer cambios y subirla.
2. Revisar la vista previa que genera Vercel.
3. Fusionar a `main` para publicar.

## Al añadir una página
Incluir `title`, `meta description`, `canonical`, Open Graph y Twitter (copiar de otra página), `<main id="contenido">`, el skip link, `width`/`height` en las imágenes, y añadirla a `sitemap.xml`.
