# GIT.md — Estrategia de ramas de Cadeneta

Este proyecto separa el trabajo hecho por la IA del trabajo revisado a mano mediante **ramas
dedicadas**. Así se ve en el historial qué generó la IA, en qué rama, y qué se corrigió después
antes de integrarlo en la versión publicada.

## Ramas

| Rama | Para qué sirve | Quién trabaja |
|------|----------------|---------------|
| `main` | Versión **estable y publicada** en GitHub Pages. Nunca se programa directamente aquí. | Solo recibe *merges* revisados. |
| `ia/gobernanza` | Estructura de carpetas, `.gitignore`, `.gitattributes` y archivos Markdown de gobernanza. | IA (Maquetador) |
| `ia/estructura-base` | Las 5 páginas HTML con `<head>` completo, header y footer globales, `css/style.css` con variables y reset, `js/main.js` con sus 4 bloques vacíos, imágenes optimizadas y vídeo. | IA (Maquetador) |
| `ia/maquetacion-paginas` | Contenido y maquetación de cada página (hero, novedades, catálogo, pedidos, contacto, cuenta) y responsive. | IA (Maquetador) |
| `ia/menu-movil-y-tabs` | Menú hamburguesa accesible, carrusel de novedades y tabs de la tienda. | IA (Interacción) |
| `ia/carrito-y-formularios` | Panel del carrito, modal de seguimiento de pedido, formulario de contacto y vistas de la cuenta. | IA (Interacción) |
| `ia/accesibilidad-w3c` | Pasada completa de `SKILLS.md`: contraste, foco, ARIA, validación W3C y consola limpia. | IA (Revisor de accesibilidad) |
| `ia/diseno-elegante` | Pulido visual pedido por la alumna tras ver la primera versión: vídeo sin temblor, imágenes centradas y estética más elegante sin perder el Figma. | IA (Maquetador) |
| `ia/novedades-cuadricula` | Vuelta de NOVEDADES a la cuadrícula de dos filas del Figma, a petición de la alumna. | IA (Maquetador) |
| `manual/revision-y-comparacion` | Correcciones hechas a mano por la alumna, README final y comparación con el proyecto manual. | Alumna |

- **Una rama por bloque de trabajo** (ver `PLAN.md`). El nombre describe qué se hace en ella.
- Prefijo `ia/` = el código lo ha generado una IA. Prefijo `manual/` = lo ha escrito o corregido
  la alumna a mano.
- Las ramas se crean siempre desde `main` actualizado, en el orden de la tabla.

## Flujo de trabajo

```bash
# 1. Partir siempre de main actualizado
git checkout main
git pull

# 2. Crear la rama de la tarea
git checkout -b ia/menu-movil-y-tabs

# 3. La IA genera o modifica el código; se hacen commits pequeños
git add js/main.js css/style.css
git commit -m "ia: añade menú hamburguesa con aria-expanded"

# 4. Revisar con la checklist de SKILLS.md (todas las casillas en verde)

# 5. Fusionar en main conservando la rama en el historial
git checkout main
git merge --no-ff ia/menu-movil-y-tabs -m "merge: integra ia/menu-movil-y-tabs tras revisión"
git push origin main

# 6. Si algo no pasa SKILLS.md: se corrige en la MISMA rama y se vuelve al paso 4
```

> Se usa `--no-ff` para que cada rama quede visible como un bloque en el historial (`git log
> --graph`), y así se pueda demostrar qué partes vinieron de cada intervención de la IA.

## Mensajes de commit

Formato: `prefijo: descripción breve en presente y en español`.

| Prefijo | Cuándo se usa | Ejemplo |
|---------|---------------|---------|
| `ia:` | Código o texto generado por la IA. | `ia: genera catálogo de la tienda en CSS Grid` |
| `fix:` | Corrección manual sobre algo que generó la IA. | `fix: corrige jerarquía de encabezados en orders.html` |
| `docs:` | Cambios en README, PLAN, AGENTS, SKILLS o GIT. | `docs: actualiza PLAN.md con el estado de la rama de tabs` |
| `merge:` | Fusión de una rama revisada en `main`. | `merge: integra ia/carrito-y-formularios tras revisión` |
| `chore:` | Tareas de mantenimiento (estructura, configuración). | `chore: inicializa el repositorio` |

Reglas:

- Un commit = un cambio con sentido propio (no mezclar el menú con el formulario).
- Nada de mensajes genéricos como `cambios`, `update` o `arreglos`.
- Si una corrección manual arregla un fallo de la IA, el mensaje lo dice (`fix:`), para poder
  contarlo después en la comparación del README.

## Publicación en GitHub Pages

1. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**.
2. Rama `main`, carpeta `/ (root)`.
3. La web queda en `https://<usuario>.github.io/<repositorio>/`. Anotar la URL en `README.md` y
   marcar la tarea en `PLAN.md`.

Como `index.html` está en la raíz y todas las rutas son relativas, no hace falta ninguna
configuración adicional.
