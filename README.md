# valenmessi.dg — Portfolio

Portfolio web de Valentina Messi, en español e inglés.

## Estructura

```
valenmessi-portfolio/
├── index.html      → portada, sobre mí, índice de trabajos, perfil y contacto
├── rodriguez.html  → proyecto 01
├── raices.html     → proyecto 02
├── espacios.html   → proyecto 03
├── cubismo.html    → proyecto 04
├── css/styles.css  → el diseño (colores, tipografías, tamaños)
├── js/main.js      → lo interactivo (ES/EN, filtros, visor de imágenes, copiar mail)
├── photo.jpg       → tu foto
└── img/            → imágenes de los proyectos
```

## Cómo verlo mientras editás

1. Abrí VS Code → **File → Open Folder…** y elegí la carpeta `valenmessi-portfolio`.
2. Instalá la extensión **Live Server** (de Ritwick Dey).
3. Hacé click derecho sobre `index.html` → **Open with Live Server**.
4. Se abre en el navegador y se actualiza solo cada vez que guardás (Ctrl+S / Cmd+S).

## Cambios comunes

- **Colores:** al principio de `css/styles.css`, en `:root`. El terracota es `--cobalt`, el rosa `--cobalt-soft`, el rosa claro `--soft` y el violeta oscuro `--graphite`.
- **Textos:** en `index.html` o en el HTML de cada proyecto. Cada texto está dos veces: `<span lang="es">` y `<span lang="en">`. Cambiá los dos.
- **Agregar una imagen a un proyecto:** copiá la imagen a `img/` y duplicá un bloque `<figure class="app">…</figure>` del proyecto, cambiando el `src`.
- **Paleta de un proyecto:** cada color es un `<div class="strip" style="background:#…">`.

## Publicarlo con GitHub Pages

1. En GitHub creá un repositorio nuevo, por ejemplo `valenmessidg`.
2. Subí todo el contenido de esta carpeta (**Add file → Upload files**), con `index.html` en la raíz.
3. En el repositorio: **Settings → Pages → Branch: main → / (root) → Save**.
4. En unos minutos queda online en `https://valentinamessi-7.github.io/valenmessidg/`.
