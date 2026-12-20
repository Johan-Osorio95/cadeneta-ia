# Cadeneta · Tienda artesanal de tejidos (PEC 6 · Proyecto con IA)

Segunda versión completa de la web de **Cadeneta**, tienda artesanal de crochet, bolsos, prendas
y amigurumis, desarrollada **con apoyo de herramientas de IA** a partir del diseño de Figma de la
PEC 3 y comparada críticamente con el proyecto manual.

> Esta PEC se evalúa como PEC, pero **no forma parte del proyecto final** (el final es solo el
> proyecto manual). Esta web es, además, una pieza para el portafolio.

| | |
|---|---|
| **Web publicada** |  `https://github.com/Johan-Osorio95/cadeneta-ia.git`
| **Repositorio** |  `https://github.com/Johan-Osorio95/cadeneta-ia.git`
| **Diseño Figma (PEC 3)** | `https://www.figma.com/design/imBMytLTG3RjlJtIGJ9pIn/Johan-Sebasti%C3%A1n-Rodr%C3%ADguez-Osorio?node-id=20-1284&t=ak7UIe3D0xe5MWsx-1`
| **Autor** | Johan |
| **Asignatura** | Diseño Web · Curso 2025/2026 |

---

## Arquitectura

```mermaid
flowchart LR
    Figma["Diseño Figma · PEC 3"] --> IA["IA · Claude<br/>(Maquetador, Interacción,<br/>Revisor de accesibilidad)"]
    IA --> HTML["HTML5 semántico<br/>5 páginas"]
    IA --> CSS["CSS3 · BEM<br/>css/style.css"]
    IA --> JS["JavaScript Vanilla<br/>js/main.js"]
    HTML --> Revision["Revisión manual<br/>SKILLS.md + W3C"]
    CSS --> Revision
    JS --> Revision
    Revision --> Pages["GitHub Pages<br/>rama main"]
```

## Páginas

| Página | Archivo | Contenido | Interacción JS |
|--------|---------|-----------|----------------|
| Inicio | `index.html` | Hero con vídeo artesanal y NOVEDADES en dos filas de tres. | Carrito, pausa de vídeo. |
| Tienda | `shop.html` | Catálogo completo en CSS Grid. | Tabs de categorías, carrito. |
| Mi pedido | `orders.html` | Tus pedidos. | Modal «Seguir pedido». |
| Servicio | `service.html` | Contacto, formulario y mapa de Ubicación. | Validación y confirmación del formulario. |
| Usuario | `account.html` | Inicia sesión. | Alternar registro y recuperación de contraseña. |

Comunes a todas: header con logotipo, buscador, navegación, Ubicación y carrito (menú
hamburguesa en móvil) y footer con enlaces, redes sociales y copyright.

## Estructura del repositorio

```
cadeneta-ia/
├── index.html  shop.html  orders.html  service.html  account.html
├── css/style.css
├── js/main.js
├── img/  (logo/, products/, hero/)
├── video/
├── fonts/           ← tipografía alojada en local (.woff2)
├── docs/ (figma/, screenshots/)
├── README.md   ← este documento
├── PLAN.md     ← tablero de tareas e historial
├── AGENTS.md   ← roles y reglas de la IA
├── SKILLS.md   ← checklist de calidad
├── GIT.md      ← estrategia de ramas
├── .gitignore
└── .gitattributes
```

## Diseño de referencia

| Inicio | Tienda | Mi pedido | Servicio | Usuario |
|---|---|---|---|---|
| ![Figma Inicio](docs/figma/home.jpg) | ![Figma Tienda](docs/figma/shop.jpg) | ![Figma Mi pedido](docs/figma/orders.jpg) | ![Figma Servicio](docs/figma/service.jpg) | ![Figma Usuario](docs/figma/account.jpg) |

Paleta: rosa `#FFD8D8`, azul `#8EC5FF`, añil `#372AAC`, rosa etiqueta `#FAB1D9`, texto
`#1F1B2E` y fondo blanco (contrastes comprobados en [`SKILLS.md`](SKILLS.md)).

## Tecnologías y reglas

- **HTML5** semántico, **CSS3** (BEM, variables, Flexbox, Grid, scroll-snap, media queries) y
  **JavaScript Vanilla (ES6+)**.
- Sin backend, CMS, frameworks ni librerías externas.
- Reglas completas en [`AGENTS.md`](AGENTS.md) y checklist en [`SKILLS.md`](SKILLS.md).
- Flujo de ramas `ia/*` → revisión → `main` en [`GIT.md`](GIT.md).
- Estado del trabajo en [`PLAN.md`](PLAN.md).

## Cómo verla en local

1. Clonar el repositorio: `git clone <url-del-repositorio>`.
2. Abrir `index.html` en el navegador (o usar la extensión *Live Server* de VS Code).

---

## Proceso de trabajo con IA

### Herramientas de IA utilizadas

| Herramienta | Para qué se ha usado |
|-------------|----------------------|
| **Claude** (Claude Code, modelo Claude Opus 5.5) | Estructura del repositorio y archivos de gobernanza, extracción de imágenes y paleta de los PDF de Figma, HTML, CSS y JavaScript de cada rama, montaje del vídeo del hero y revisión de accesibilidad. |
| **Validador W3C Nu Html Checker** (`vnu.jar`, el mismo motor que validator.w3.org) | Validar las 5 páginas y `style.css` antes de cada *merge*. |
| **EDSR** (superresolución con OpenCV) | Ampliar las fotos de producto más pequeñas y los banners con mejor nitidez que un reescalado normal. |
| **axe-core** (Deque) en Chrome sin interfaz | Auditoría automática de accesibilidad WCAG 2.1 AA en móvil y escritorio. |
| _Completar si usaste otras_ | _Por ejemplo: generación de textos, revisión de errores…_ |

### Prompts principales

1. **Prompt inicial (todas las ramas).** «Actúa como un desarrollador web senior especializado
   en HTML5 semántico, CSS3 moderno y JavaScript Vanilla (ES6+). Vamos a desarrollar la PEC 6:
   segunda versión completa de la tienda artesanal "Cadeneta"… MODO PLAN PRIMERO: antes de
   generar código HTML/CSS/JS, crea primero la estructura del repositorio, los archivos de
   gobernanza Markdown y los archivos de Git, preséntame el plan paso a paso por ramas y espera
   mi confirmación.» _(Resumido: el prompt completo incluía todas las reglas que ahora están en
   `AGENTS.md` y `SKILLS.md` y el contenido de las 5 páginas.)_
2. **Diseño de referencia.** Se adjuntaron los PDF del Figma de la PEC 3 (Inicio, Tienda, Mi
   pedido, Servicio, Usuario) y se pidió ajustar la paleta y el plan al diseño.
3. **Decisiones sobre el plan.** «Fuente: Pompiere». «El resto sí» (vídeo montado con las fotos,
   buscador desplegable, «Servicio» en las 5 páginas, Minibolso gato y Bolso Halloween en
   «Bolsos», precios de ejemplo). «No los tengo, búscalos en internet; el vídeo, saca uno de
   internet o monta uno corto con las fotos.»
4. _Completar con los prompts que uses en tu revisión manual._

### Partes generadas con IA vs. cambios manuales

| Parte | Generado con IA | Errores que la propia revisión detectó y corrigió | Corregido / mejorado a mano | Rama |
|-------|-----------------|---------------------------------------------------|-----------------------------|------|
| Estructura y gobernanza | Carpetas, `.gitignore`, `.gitattributes`, AGENTS, SKILLS, GIT, PLAN, README. Extracción de las 20 fotos y 3 banners de los PDF de Figma; paleta del Figma con contrastes calculados. | La primera paleta salió del logotipo, no del Figma (no había capturas); se rehízo al recibir los PDF. | _Completar_ | `ia/gobernanza` |
| HTML de las 5 páginas | `<head>` con SEO y Open Graph, header y footer comunes, contenido de cada página, textos de ejemplo y precios de ejemplo. | — | _Completar_ | `ia/estructura-base`, `ia/maquetacion-paginas` |
| CSS | `style.css` en 9 secciones, BEM, variables del Figma, Grid y Flexbox, pestañas con `scroll-snap` en móvil, responsive *mobile first*. | — | _Completar_ | `ia/estructura-base`, `ia/maquetacion-paginas` |
| Vídeo del hero | Vídeo de 15 s montado con las fotos del proyecto (`.webm` + `.mp4`) y póster. | — | _Completar_ | `ia/estructura-base` |
| Menú, buscador, carrusel y tabs | `menuToggleHandler`, `searchToggleHandler`, carrusel, tabs con flechas de teclado, búsqueda `?q=`, pausa del vídeo. | — | _Completar_ | `ia/menu-movil-y-tabs` |
| Carrito, modal y formularios | Carrito lateral con `localStorage`, modal «Seguir pedido», validación con mensajes en el DOM, vistas de cuenta. | 1) `role="dialog"` en un `<aside>` (error W3C): se cambió a `<div>`. 2) Al abrir el carrito el foco no entraba porque `visibility` tenía transición: se quitó el retardo al abrir. | _Completar_ | `ia/carrito-y-formularios` |
| Accesibilidad y W3C | Auditoría W3C + axe-core, nombres accesibles alineados con el texto visible, foco visible sobre fondos oscuros, header fijo que no tapa el foco. | 7 botones cuyo `aria-label` no contenía el texto visible (WCAG 2.5.3), p. ej. «Siguiente» → «Iniciar sesión». | _Completar_ | `ia/accesibilidad-w3c` |
| Pulido visual (petición propia tras revisar la primera versión) | Vídeo con fundidos sin zoom, tarjetas 4:5 centradas con sombras suaves, franja de ventajas, subtítulos, etiqueta «Nuevo». | El primer vídeo «temblaba» por el zoom de ffmpeg; las fotos horizontales recortaban los productos; el carrusel ensanchaba la página en móvil. | _Completar_ | `ia/diseno-elegante` |
| NOVEDADES como en el Figma (petición propia) | Cuadrícula de dos filas de tres en lugar del carrusel deslizable que había propuesto la IA. | La IA había cambiado el diseño del Figma (dos filas) por un carrusel sin que se lo pidiera. | _Completar_ | `ia/novedades-cuadricula` |
| Botones de la portada (petición propia) | La IA había añadido un segundo botón «Novedades» que solo bajaba dentro de la misma página. | — | Se deja un único botón, «Ver la tienda». | `ia/portada-un-boton` |
| Botón Ubicación del header (decisión propia) | — | — | Se quita porque llevaba a la misma página que Servicio; el mapa se mantiene en Servicio. | `ia/header-sin-ubicacion` |
| Flecha de bajar e imágenes (petición propia) | Reexportación de las fotos a 900 px de ancho (banners a 1800 px) con calidad 88 y enfoque suave. | — | Se quita la flecha roja de bajar; se mantiene la de volver arriba. | `ia/imagenes-hd` |
| Logo y banner (petición propia) | La IA había dibujado un logo simplificado en lugar del original. | — | Se usa el logo SVG original («Tejidos a mano») y una foto de ovillos en alta resolución aportada por mí; las fotos más pequeñas se mejoran con superresolución EDSR. | `ia/logo-y-banner-hd` |
| Textos de la web | Textos de ejemplo de todas las páginas. | — | _Completar_ | — |

> El historial de Git lo demuestra: los commits `ia:` son de la IA y los `fix:` serán tus
> correcciones manuales (`git log --oneline --graph`).

### Contenido de ejemplo que debes revisar

- **Precios:** inventados por la IA (en el Figma aparece «Valor: $» sin cifra).
- **Ubicación:** Cali, Colombia, como ejemplo. Cambia la dirección del texto y del `<iframe>` en
  `service.html`.
- **Teléfono y correo:** `+57 300 123 4567` y `hola@cadeneta.example` son ficticios.
- **Redes sociales:** enlazan a las páginas generales de Instagram, YouTube y Facebook.
- **Tipografía:** el signo «¿» de Pompiere es muy pequeño y parece un punto; es el diseño de la
  fuente, no una errata.

### Validación

| Prueba | Resultado |
|--------|-----------|
| W3C HTML (5 páginas) | 0 errores, 0 avisos |
| W3C CSS | 0 errores |
| axe-core WCAG 2.1 AA (móvil 390 px y escritorio 1366 px) | 0 incumplimientos |
| Consola de Chrome en las 5 páginas | Sin errores |
| Medidas relativas en `style.css` | 98,1 % (`rem`, `em`, `%`, `vh`, `vw`, `fr`, `ch`) |
| Prohibiciones (`!important`, IDs en CSS, `transition: all`, `z-index` > 100, `style=`, `onclick=`, `var`, `innerHTML`, `.style`, `alert()`) | Ninguna |

Capturas de la versión con IA en [`docs/screenshots/`](docs/screenshots/) (escritorio y móvil).

---

## Comparación con el proyecto manual

> Respuestas personales del alumno. Rellenar al terminar la Fase 6, apoyándose en las capturas
> de `docs/screenshots/` y en los commits `fix:`.

### 1. Qué ha sido más rápido con IA

Ha sido más rápida la estructuración; la elaboración de los documentos de gobernanza; también el desarrollo de las 5 páginas, y el código de JavaScript también salió bastante rápido.

### 2. Qué ha sido más difícil de controlar

Fue más complejo de controlar el diseño del figma, ya que no mantuvo el 100% del diseño original.

### 3. Qué partes del código he tenido que corregir

El único cambio que le hice fue cambiar el color del botón "footer__arrow" a "--color-pink" por lo demás que he analizado, no vi cambios necesarios sobre el código.

### 4. Qué resultado visual es más fiel al diseño de la PEC 3

 El resultado más fiel a la pec 3 es el proyecto que desarrollé con la IA, el de la página de crochet, tanto en colores y la estructura.

### 5. Qué he aprendido al comparar ambos procesos

En cada proceso se aprende puntos diferentes, con el proceso a mano, aprendemos lo más importante, que es conocer el código, tratar de entender como funciona, aprendemos a entender y resolber los errores, de esta manera nos integramos más en la codificación, considero que hacer un proyecto a mano es esencial, así interiorizamos más con la programación web, y no solo web, sino en géneral.
A diferencia del proceso con la IA, podría decir que nos facilita mucho la elaboración del proyecto, y aquí he aprendido a comunicarme con la IA, para que ella cree la página web con base a mis intereses. 

---

## Créditos

- Diseño: Johan (PEC 3, Figma).
- Fotografías de producto: Las fotografías de producto salieron de internet, no son de mi propiedad, tan solo las utilicé como ejemplos para el proyecto.
- © 2026 Cadeneta - Todos los derechos reservados.
