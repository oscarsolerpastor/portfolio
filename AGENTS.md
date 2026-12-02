# AGENTS.md

Contexto del proyecto para agentes de IA.

## Proyecto

Portfolio personal de Óscar Soler, diseñador de productos especializado en accesibilidad. Es un sitio estático: sin framework, sin build y sin dependencias.

## Estructura

- `index.html`: página única con las secciones `#sobre-mi`, `#proyectos` y `#contacto`.
- `en/index.html`: versión en inglés de la página.
- `style.css`: todos los estilos.
- `theme.js`: alternancia de tema claro/oscuro.
- `images/`: recursos gráficos (foto de perfil).

## Convenciones

- Idioma: español por defecto (`index.html`, `lang="es"`) e inglés en `en/index.html` (`lang="en"`). Ambas páginas tienen el mismo contenido y estructura: cualquier cambio se aplica en las dos. Los mensajes de commit van en español.
- Accesibilidad como prioridad: HTML semántico, landmarks, atributos `aria-*` cuando haga falta, foco visible, contraste AA, enlace de salto al contenido y respeto de `prefers-reduced-motion`.
- Colores: usar las variables de `:root` (`--muted`, `--line`, `--control`, `--accent`); no añadir colores sueltos. `--control` es el color de los bordes de controles y cumple 3:1; `--line` es solo para líneas decorativas.
- Dependencias: no añadir JavaScript ni librerías salvo que haya una necesidad clara. `theme.js` es el único JS; el cambio de idioma no lo usa (son enlaces entre páginas).

## Flujo de trabajo

- Antes de crear una rama nueva, ir a `main` y traer los cambios (`git checkout main && git pull`); crear la rama desde ahí.
- Cada funcionalidad va en su propia rama, con PR a `main`.
- No commitear `.DS_Store`.

## Cómo probar

Abrir `index.html` en el navegador o ejecutar `python3 -m http.server` en la raíz del repo.

## Reglas de accesibilidad

- HTML semántico: botones para acciones, enlaces para navegar, encabezados en orden.
- Todo se puede usar con teclado y el foco siempre se ve.
- Contraste mínimo de 4,5:1 en el texto y de 3:1 en los bordes de los controles, en modo claro y en oscuro.
- Los controles con estado lo anuncian (por ejemplo, aria-pressed en un botón que se activa y se desactiva).
- No hagas commits directamente en `main`: trabaja siempre en una rama.
- El selector de idioma usa `lang` en cada enlace y `aria-current="true"` en el idioma activo.
