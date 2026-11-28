# Landing Matrix – alejandromtz.dev

Proyecto personal donde se creó una landing con efecto Matrix, un logo circular animado y texto responsivo.  
La idea fue hacer algo visual, simple y con estilo digital, pero que también se viera bien en cualquier pantalla.

## Inicio del proyecto

- Se creó la landing con un efecto Matrix de fondo y un logo circular con {AM} al centro.
- El diseño original funcionaba, pero tenía tamaños fijos en px, lo que hacía que todo se viera diferente según la pantalla.

## Primeros problemas detectados

- La lluvia de números no cubría toda la pantalla.
- El círculo, el nombre y el dominio estaban demasiado grandes.
- En el navegador se veía pequeño o desproporcionado.
- El canvas parecía “cortado” a la mitad.

## Primeras correcciones

- Se ajustó el canvas para que siempre ocupara 100% del viewport.
- Se redujeron los tamaños exagerados del círculo y los textos.
- Se reorganizó el CSS en archivos separados:
  - `main.css` (importa el resto y contiene los estilos globales)
  - `base.css`
  - `circle.css`
  - `buttons.css`
  - `animations.css`

Esto dejó el proyecto más limpio y fácil de mantener.

## Segunda pasada de limpieza

- `index.html` ahora carga un solo archivo (`main.css`), que importa los demás con `@import`.
- Los botones CV y Portfolio compartían el mismo CSS duplicado línea por línea; ahora usan una sola clase `.btn`.
- Se quitó el `margin: 0` repetido en `body` (ya lo cubre el reset en `base.css`).
- El script de Matrix tenía la misma lógica de inicialización copiada en el resize; ahora ambas llaman a una sola función `setup()`.
- Se añadió `rel="noopener noreferrer"` a los enlaces con `target="_blank"` por seguridad.
- Se respeta `prefers-reduced-motion`: se pausa la animación del canvas y del círculo si el usuario lo prefiere así.
- `<div>` de nombre/dominio pasaron a `<h1>`/`<p>` y los links a un `<nav>`, para mejor semántica y SEO.

## Tercera pasada: accesibilidad, rendimiento y SEO

- Los CSS vuelven a cargarse con varios `<link>` en lugar de `@import`, para que el navegador los descargue en paralelo.
- El círculo y los textos escalan también con la altura (`min(vw, vh)`), así los botones no se cortan en móviles en horizontal.
- El contenido queda por encima del tinte rojo del "malware".
- Los destellos del glitch y del tinte rojo se suavizaron para quedar por debajo de 3 por segundo (WCAG 2.3.1).
- El canvas usa `requestAnimationFrame` (se pausa con la pestaña oculta) y se escala por `devicePixelRatio` (nítido en Retina).
- Se agregaron `canonical` y etiquetas Open Graph para la vista previa al compartir el enlace.

## Seguridad y SEO

- Content-Security-Policy y política de referrer declaradas con `<meta>`.
- `security.txt`, `robots.txt`, `sitemap.xml`, datos estructurados JSON-LD y una página `404.html` propia.
- Recordatorio: renovar `Expires` en `.well-known/security.txt` antes del 2027-11-27.

## Responsividad real

- Se reemplazaron los tamaños fijos por `clamp()` y `vw`.
- Esto permitió que el diseño se viera bien en pantallas grandes, medianas y móviles.
- Se corrigió el error de usar `max-font-size` (esa propiedad no existe).

## Ajustes al efecto Matrix

- Se aumentó el tamaño de los números para hacerlos más visibles.
- Se redujo la velocidad de caída para un efecto más elegante.
- Se corrigió el comportamiento del resize para recalcular columnas y evitar que la lluvia se cortara.
- Se optimizó el script completo.

## Git y control de versiones

- Se hicieron commits y push al repositorio.
- Se corrigió un error común:
  - `git commit "mensaje"`
  - `git commit -m "mensaje"`
- Después de corregirlo, los cambios se subieron sin problemas.

## Resultado final

- La landing ahora es totalmente responsiva.
- La lluvia Matrix cubre toda la pantalla sin importar el dispositivo.
- El logo {AM}, el nombre y el dominio tienen un tamaño equilibrado.
- El diseño se ve profesional, limpio y moderno.
- El código está modular, ordenado y fácil de extender (por ejemplo, para agregar subdominios o textos nuevos).

## Autor

**Alejandro Martínez**  
alejandromtz.dev
