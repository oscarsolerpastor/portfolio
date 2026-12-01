# AGENTS.md

Contexto del proyecto para agentes de IA.

## Proyecto

Portfolio personal de Óscar Soler, diseñador de productos especializado en accesibilidad. Es un sitio estático: sin framework, sin build y sin dependencias.

## Estructura

- `index.html`: página única con las secciones `#sobre-mi`, `#proyectos` y `#contacto`.
- `style.css`: todos los estilos.
- `images/`: recursos gráficos (foto de perfil).

## Convenciones

- Idioma: el contenido, los textos de la interfaz y los mensajes de commit van en español. Mantener `lang="es"`.
- Accesibilidad como prioridad: HTML semántico, landmarks, atributos `aria-*` cuando haga falta, foco visible, contraste AA, enlace de salto al contenido y respeto de `prefers-reduced-motion`.
- Colores: usar las variables de `:root` (`--muted`, `--line`, `--accent`); no añadir colores sueltos.
- Dependencias: no añadir JavaScript ni librerías salvo que haya una necesidad clara.

## Flujo de trabajo

- Cada funcionalidad va en su propia rama, con PR a `main`.
- No commitear `.DS_Store`.

## Cómo probar

Abrir `index.html` en el navegador o ejecutar `python3 -m http.server` en la raíz del repo.
