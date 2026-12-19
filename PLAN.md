# PLAN.md — Tablero de seguimiento de Cadeneta

Seguimiento de todas las tareas del proyecto, por rama y por estado. Se actualiza al terminar
cada tarea y antes de cada *merge* a `main`.

**Estados:** ✅ hecho · 🔄 en curso · ⬜ pendiente

## Objetivo

Segunda versión completa de la tienda artesanal **Cadeneta** (HTML5 + CSS3 + JavaScript Vanilla),
construida con apoyo de IA a partir del diseño de Figma de la PEC 3, con 5 páginas navegables,
publicada en GitHub Pages y comparada críticamente con el proyecto manual.

## Resumen por fases

| Fase | Rama | Estado |
|------|------|--------|
| 0. Gobernanza y estructura del repositorio | `ia/gobernanza` | ✅ |
| 1. Estructura base de las 5 páginas | `ia/estructura-base` | ✅ |
| 2. Maquetación y responsive | `ia/maquetacion-paginas` | ✅ |
| 3. Menú móvil, carrusel y tabs | `ia/menu-movil-y-tabs` | ✅ |
| 4. Carrito, modales y formularios | `ia/carrito-y-formularios` | ✅ |
| 5. Accesibilidad y validación W3C | `ia/accesibilidad-w3c` | ✅ |
| 5b. Pulido visual (petición de la alumna) | `ia/diseno-elegante` | ✅ |
| 5c. NOVEDADES como en el Figma (petición de la alumna) | `ia/novedades-cuadricula` | ✅ |
| 6. Revisión manual, comparación y publicación | `manual/revision-y-comparacion` → `main` | ⬜ |

---

## Fase 0 · Gobernanza — `ia/gobernanza`
- ✅ Crear el repositorio Git con `main` como rama estable.
- ✅ Estructura de carpetas (`css/`, `js/`, `img/logo`, `img/products`, `img/hero`, `video/`, `docs/`).
- ✅ `.gitignore` (sistema, editores, temporales, `node_modules`, originales sin optimizar).
- ✅ `.gitattributes` (`* text=auto eol=lf` y binarios marcados).
- ✅ `AGENTS.md`, `SKILLS.md`, `GIT.md`, `PLAN.md`, `README.md`.
- ✅ Capturas del Figma de la PEC 3 en `docs/figma/` e imágenes originales extraídas.
- ✅ Paleta ajustada a los colores del Figma.
- ✅ Revisión y aprobación del plan por la alumna.
- ⬜ Conectar con el repositorio de GitHub y hacer el primer `push`.

## Fase 1 · Estructura — `ia/estructura-base`
- ✅ Plantilla común con `<head>` completo: `lang="es"`, charset, viewport, `<title>` único,
  `description`, Open Graph y `<script src="js/main.js" defer>`.
- ✅ Header global: logotipo SVG, buscador (`type="search"` + `<button>`), navegación (Inicio,
  Tienda, Mi pedido, Servicio, Usuario), Ubicación y botón Carrito con contador.
- ✅ Footer global: marca, enlaces (Entérate de nosotros, Seguimiento del pedido, Atención al
  cliente), redes sociales y © 2026 Cadeneta - Todos los derechos reservados.
- ✅ Crear `index.html`, `shop.html`, `orders.html`, `service.html`, `account.html` con header,
  `<main>` vacío con su `<h1>` y footer.
- ✅ `css/style.css` con las 9 secciones comentadas, variables `:root` y reset.
- ✅ `js/main.js` con los 4 bloques comentados.
- ✅ Optimizar las fotos de producto de `img/_originals/` a `.webp` + `.jpg` (máx. 800 px).
- ✅ Alojar Pompiere en `fonts/` (`.woff2`) con `@font-face`.
- ✅ Añadir el vídeo del hero (`.webm` + `.mp4`, ya montado en `video/_originals/`) y su póster.

## Fase 2 · Maquetación — `ia/maquetacion-paginas`
- ✅ `index.html`: hero con vídeo y `<h1>`; sección NOVEDADES con 6 tarjetas (`<article>`,
  `<picture>`, precio, botones Carrito y Comprar).
- ✅ `shop.html`: tabs (Todos, Bolsos, Blusas, Accesorios) y catálogo en CSS Grid.
- ✅ `orders.html`: «Tus pedidos» con 6 pedidos y botón «Seguir pedido».
- ✅ `service.html`: «Comunícate con nosotros», acceso rápido, formulario «¿Tienes dudas?», datos
  de contacto y mapa de Ubicación.
- ✅ `account.html`: formulario «INICIA SESIÓN» y vistas de registro y recuperación.
- ✅ Responsive *mobile first*: móvil, tablet y escritorio.

## Fase 3 · Interacción I — `ia/menu-movil-y-tabs`
- ✅ Menú hamburguesa (`menuToggleHandler`, `aria-expanded`, cierre con Escape).
- ✅ Carrusel de novedades con `scroll-snap` y botones anterior/siguiente.
- ✅ Tabs de la tienda (`tabClickHandler`, `aria-selected`, flechas del teclado).
- ✅ Botón de pausa del vídeo del hero.

## Fase 4 · Interacción II — `ia/carrito-y-formularios`
- ✅ Panel lateral del carrito: añadir, quitar, contador y total (`addToCartHandler`).
- ✅ Botón «Comprar»: añade al carrito y lo abre.
- ✅ Modal «Seguir pedido» con el estado del envío de cada pedido.
- ✅ Formulario de contacto: validación y confirmación visual en el DOM.
- ✅ Cuenta: alternar Inicia sesión / Crear cuenta / Olvidé mi contraseña.
- ✅ Buscador del header: filtrado o mensaje en el DOM (sin `alert()`).

## Fase 5 · Calidad — `ia/accesibilidad-w3c`
- ✅ Pasar toda la checklist de `SKILLS.md`.
- ✅ Validador W3C HTML: 0 errores en las 5 páginas.
- ✅ Validador W3C CSS: 0 errores.
- ✅ Consola sin errores en las 5 páginas.
- ✅ Navegación completa con teclado y lector de pantalla.
- ✅ Comprobar que más del 80 % de las medidas son relativas.

## Fase 5b · Pulido visual — `ia/diseno-elegante`
Petición de la alumna: «El vídeo queda como tembloroso, las imágenes no se ven centradas. Quiero
que la página se vea elegante, sofisticada, que den ganas de comprar, sin perder el estilo del Figma».
- ✅ Vídeo nuevo con fundidos y sin zoom (el zoom de ffmpeg producía el temblor).
- ✅ Imágenes de producto en formato 4:5, centradas, con zoom suave al pasar el ratón.
- ✅ Tarjetas con esquinas redondeadas y sombras suaves; «Comprar» destacado en añil.
- ✅ Franja de ventajas, subtítulos y remate de «cadeneta» bajo los títulos; etiqueta «Nuevo».
- ✅ Corregido el desbordamiento horizontal en móvil (el carrusel ensanchaba la página).
- ✅ W3C 0 errores, axe 0 incumplimientos, consola limpia.

## Fase 5c · NOVEDADES como en el Figma — `ia/novedades-cuadricula`
Petición de la alumna: «No le cambies el diseño, novedades eran dos filas, ahora es un deslizable».
- ✅ NOVEDADES vuelve a dos filas de tres tarjetas (una columna en móvil, dos en tablet).
- ✅ Eliminados el carrusel, sus botones y su JavaScript.
- ✅ `scroll-snap` se mantiene en las pestañas de la tienda en móvil.
- ✅ W3C 0 errores, axe 0 incumplimientos, consola limpia.

## Fase 6 · Revisión manual y publicación — `manual/revision-y-comparacion`
- ⬜ Correcciones manuales de la alumna (registrarlas con `fix:`).
- ⬜ Capturas de la versión IA y la manual en `docs/screenshots/`.
- ⬜ Completar el README: herramientas, prompts, partes IA vs. manuales y las 5 preguntas.
- ⬜ Añadir el enlace al Figma de la PEC 3.
- ⬜ Publicar en GitHub Pages y anotar la URL en el README.
- ⬜ Entregar el enlace del repositorio en Google Classroom.

---

## Diseño de referencia (Figma PEC 3)

Capturas exportadas en `docs/figma/` (`home.jpg`, `shop.jpg`, `orders.jpg`, `service.jpg`,
`account.jpg`). Rasgos que la versión con IA debe respetar:

- **Header en dos franjas:** franja rosa con logotipo circular a la izquierda, «Cadeneta»
  centrado y botones-píldora Ubicación, Servicio y Usuario a la derecha; franja azul con
  INICIO y Tienda a la izquierda y Carrito, Mi pedido y Buscar a la derecha.
- **Botones-píldora** con sombra desplazada: añil con texto blanco en la franja azul, azul claro
  en la franja rosa y **rosa para la página activa**.
- **Fondo blanco** en el contenido y bandas azules a todo el ancho para agrupar tarjetas.
- **Tarjetas de producto:** etiqueta rosa (nombre, «Valor: $», botones Carrito y Comprar)
  sobre la foto. En Mi pedido, fotos con esquinas redondeadas y etiqueta rosa redondeada.
- **Banner de imagen** bajo el header en Inicio, Tienda y Servicio.
- **Flecha roja** para bajar al final del contenido y flecha hacia arriba en el footer
  (volver arriba).
- **Footer azul:** «Cadeneta» a la izquierda, «2026 - Todos los derechos reservados» en el
  centro, enlaces y redes en dos columnas a la derecha.
- **Tipografía:** Pompiere, condensada y fina, alojada en el propio repositorio (`fonts/`).

### Diferencias entre el Figma y el enunciado (decididas por la alumna el 2026-12-19)

| Punto | Figma PEC 3 | Enunciado PEC 6 | Decisión ✅ |
|-------|-------------|-----------------|------------|
| Hero de Inicio | Imagen fija | `<video>` | Vídeo de 15 s montado con las fotos del proyecto (`hero-crochet.webm` + `.mp4`), con póster. |
| Buscar | Botón | `input type="search"` + botón | Píldora «Buscar» que despliega el campo de búsqueda. |
| Enlace a service.html | «Servicio» / «Contacto» | «Servicio» | «Servicio» en las 5 páginas. |
| Tienda | 3 secciones fijas | Tabs Todos/Bolsos/Blusas/Accesorios | Tabs que filtran esas 3 secciones. |
| Minibolso gato y Bolso Halloween | En «Blusas» | — | Se mueven a «Bolsos». |
| Tipografía | No identificable en el PDF | — | **Pompiere** (OFL), alojada en `fonts/pompiere-regular.woff2`. |
| Botón Ubicación del header | Ubicación, Servicio y Usuario | Enlace/botón Ubicación | Se quita Ubicación (duplicaba Servicio); el mapa sigue en `service.html`. |
| Precios | «Valor: $» sin cifra | — | Precios de ejemplo propuestos por la IA (marcados en el README). |

## Inventario de contenido

### Imágenes de producto (extraídas de los PDF de Figma) ✅

Originales en `img/_originals/` (ignorada por Git); en `ia/estructura-base` se exportan a
`img/products/` en `.webp` + `.jpg`.

| Producto | Página (Figma) | Archivo |
|----------|----------------|---------|
| Amigurumi: Marciano | Inicio, Mi pedido | `amigurumi-martian` |
| Bolso rosa oscuro | Inicio | `bag-dark-pink` |
| Suéter fucsia y negro | Inicio | `sweater-fuchsia-black` |
| Amigurumi Chimuelo | Inicio | `amigurumi-toothless` |
| Bolso verde viche | Inicio | `bag-green` |
| Bolso rosa claro | Inicio | `bag-light-pink` |
| Bolso blanco | Tienda · Bolsos | `bag-white` |
| Bolso marrón suave | Tienda · Bolsos | `bag-soft-brown` |
| Bolso café | Tienda · Bolsos | `bag-coffee` |
| Blusa Grinch | Tienda · Blusas | `blouse-grinch` |
| Minibolso gato | Tienda · Bolsos | `mini-bag-cat` |
| Bolso Halloween | Tienda · Bolsos | `bag-halloween` |
| Amigurumi Spider-Man | Tienda · Accesorios | `amigurumi-spiderman` |
| Guantes cortos | Tienda · Accesorios | `gloves-short` |
| Amigurumi Cuervo | Tienda · Accesorios | `amigurumi-crow` |
| Amigurumi Terror | Mi pedido | `amigurumi-terror` |
| Traje de espanto | Mi pedido | `coat-spooky` |
| Saco de Jack | Mi pedido | `sweater-jack` |
| Bufanda de gato | Mi pedido | `scarf-cat` |
| Gorros de pareja | Mi pedido | `hats-couple` |
| Banner Inicio / Tienda / Servicio | — | `hero-home`, `hero-shop`, `hero-service` |

### Precios
En el Figma aparece «Valor: $» sin cifra. ✅ Decisión: precios de ejemplo propuestos por la IA.

---

## Decisiones

- Solo frontend: sin backend, CMS, frameworks ni librerías externas.
- Tipografía alojada en el repositorio (sin Google Fonts ni CDN) para no tener dependencias externas.
- Paleta tomada directamente del Figma de la PEC 3; todas las combinaciones de texto pasan AA (ver `SKILLS.md`).
- Los `id` se usan en HTML para `label`/`for`, relaciones ARIA y anclas; nunca en CSS.
- El `<iframe>` del mapa es la única carga externa (lo pide el enunciado).
- La IA se usa como apoyo; todo el código lo revisa, corrige y aprueba la alumna.

## Historial del proyecto

| Fecha | Rama | Agente / persona | Acción |
|-------|------|------------------|--------|
| 2026-12-19 | `main` | Claude (Maquetador) | `chore:` inicializa el repositorio. |
| 2026-12-19 | `ia/gobernanza` | Claude (Maquetador) | `ia:` crea estructura de carpetas, `.gitignore`, `.gitattributes` y archivos de gobernanza. Propone el plan por ramas. |
| 2026-12-19 | `ia/gobernanza` | Claude (Maquetador) | `ia:` añade las capturas del Figma de la PEC 3, extrae las 20 fotos de producto y los 3 banners, y ajusta la paleta y el plan al diseño. |
| 2026-12-19 | `ia/gobernanza` | Jeidy | Aprueba el plan y decide: Pompiere, vídeo con fotos, «Servicio», bolsos en «Bolsos», precios de ejemplo. |
| 2026-12-19 | `main` | Claude | `merge:` integra `ia/gobernanza` tras la aprobación. |
| 2026-12-19 | `ia/estructura-base` | Claude (Maquetador) | 5 páginas con head SEO/OG, header y footer globales, CSS base, JS con 4 bloques, imágenes webp+jpg, vídeo y logo. W3C HTML y CSS: 0 errores. |
| 2026-12-19 | `ia/maquetacion-paginas` | Claude (Maquetador) | Contenido de las 5 páginas, catálogo en Grid, carrusel con scroll-snap, formularios y responsive móvil/tablet/escritorio. W3C: 0 errores. |
| 2026-12-19 | `ia/menu-movil-y-tabs` | Claude (Interacción) | Menú hamburguesa con aria-expanded, buscador desplegable, carrusel, tabs con flechas de teclado, búsqueda ?q= y pausa de vídeo. Probado en Chrome sin errores de consola. |
| 2026-12-19 | `ia/carrito-y-formularios` | Claude (Interacción) | Carrito lateral con contador, total y localStorage, modal de seguimiento, validación de formularios con mensajes en el DOM y vistas de cuenta. La revisión detectó 2 fallos de la IA (role=dialog en <aside> y foco que no entraba en el carrito), corregidos en la misma rama. |
| 2026-12-19 | `ia/accesibilidad-w3c` | Claude (Revisor de accesibilidad) | W3C HTML/CSS 0 errores, axe-core 0 incumplimientos, 97,6 % de medidas relativas, nombres accesibles WCAG 2.5.3 y foco visible. |
| 2026-12-19 | `ia/diseno-elegante` | Jeidy + Claude (Maquetador) | Jeidy pide un diseño más elegante, vídeo sin temblor e imágenes centradas. La IA rehace el vídeo y pule tarjetas, carrusel y portada; detecta y corrige un desbordamiento horizontal en móvil. |
| 2026-12-19 | `ia/novedades-cuadricula` | Jeidy + Claude (Maquetador) | Jeidy detecta que la IA cambió NOVEDADES (dos filas en el Figma) por un carrusel. Se vuelve a la cuadrícula del Figma. |
| 2026-12-19 | `ia/portada-un-boton` | Jeidy + Claude (Maquetador) | Jeidy señala que el botón «Novedades» de la portada solo bajaba dentro de la misma página. Se deja un único botón, «Ver la tienda». |
| 2026-12-19 | `ia/header-sin-ubicacion` | Jeidy + Claude (Maquetador) | Jeidy decide quitar el botón Ubicación del header porque llevaba a la misma página que Servicio. El mapa sigue en Servicio. |
| 2026-12-19 | `ia/imagenes-hd` | Jeidy + Claude (Maquetador) | Jeidy pide quitar la flecha de bajar (no aportaba) e imágenes más nítidas. Se quita la flecha y se reexportan las fotos a más resolución y calidad; el límite real es la resolución de las fotos originales. |
| 2026-12-19 | `ia/logo-y-banner-hd` | Jeidy + Claude (Maquetador) | Jeidy señala que el logo no era el suyo y que el banner de Servicio se veía con poca calidad, y aporta la foto en alta resolución. Se pone su logo SVG original, la foto nueva y superresolución (EDSR) en las fotos más pequeñas. |
