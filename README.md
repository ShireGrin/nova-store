# NOVA Store

Tienda en línea de demostración construida con **Angular 19** como prueba técnica. La aplicación consume la API pública [dummyjson.com/products](https://dummyjson.com/products) y ofrece catálogo con búsqueda por nombre y paginación, más vista de detalle de producto. La interfaz está íntegramente en español y es responsive de 320 px a escritorio.

Todo el estado vive en el cliente: no hay backend, autenticación ni base de datos. El mismo contenido está disponible dentro de la aplicación en `/documentacion`.

- Demo: <https://nova.shiregrin.co>
- Código fuente: <https://github.com/ShireGrin/nova-store>

## Requisitos

- Node.js 20 o superior (probado con Node 20 / Angular 19).
- npm 10 o superior.

## Puesta en marcha

```bash
npm install     # instala las dependencias
npm start       # servidor de desarrollo en http://localhost:4200
npm run build   # compilación de producción en dist/
```

## Estructura

```
src/
  app/
    app.ts                      # shell: cabecera, main y pie
    app.routes.ts               # rutas: / y /producto/:id
    components/
      page-header/              # cabecera de página reutilizable (eyebrow, título, lead)
      product-card/             # tarjeta (descuento, marca, estrellas, precio, stock)
      catalog-filters/          # barra de filtros por etiqueta y ordenamiento
      catalog-pagination/       # barra de paginación reutilizada arriba y abajo
    core/
      product.model.ts          # modelo Product (campos dummyjson opcionales)
      product-display.ts        # helpers puros (descuento, estrellas, stock, políticas)
      products.service.ts       # HttpClient + dummyjson (catálogo completo)
      format-price.ts           # formato de precio compartido
      project-docs.ts           # contenido de la página de documentación
    pages/
      catalog/                  # catálogo: búsqueda + paginación
      product-detail/           # detalle: galería, ficha del producto y reseñas
      docs/                     # documentación técnica en /documentacion
  styles/
    _tokens.scss                # tokens de diseño (colores, tipografía, espaciado...)
  styles.scss                   # estilos globales
  index.html                    # documento raíz (título y meta en español)
```

## Paleta de marca

| Token              | Color     | Uso                                   |
| ------------------ | --------- | ------------------------------------- |
| `--color-primary`    | `#174B5B` | Color principal, cabeceras y pie      |
| `--color-secondary`  | `#329D9C` | Acentos secundarios y enlaces activos |
| `--color-accent`     | `#E8A23D` | Llamadas a la acción y foco visible   |
| `--color-background` | `#F4F6F8` | Fondo general                         |
| `--color-text`       | `#263238` | Texto principal                       |
| `--color-white`      | `#FFFFFF` | Superficies y texto sobre color       |

Todos los colores se definen exclusivamente en `src/styles/_tokens.scss`.

## Decisiones de diseño

- La identidad visual se centraliza en tokens CSS: ningún color, espacio o radio se escribe fuera de `_tokens.scss`, de modo que la paleta exigida no puede desviarse.
- La rejilla es fluida (`auto-fill`) pero se limita a 4 columnas: tarjetas de ~264 px con filas siempre completas para 12, 24 y 48 productos por página.
- Búsqueda, filtros por etiqueta y ordenamiento son locales sobre el catálogo ya cargado (194 productos): respuesta instantánea sin llamadas por pulsación, insensible a mayúsculas y tildes.
- Componentes standalone con estado por señales y `OnPush`, sin librerías de UI: tarjeta, paginación y cabecera se reutilizan en lugar de duplicarse.
- La accesibilidad forma parte del diseño: landmarks, foco visible en acento, `aria-live` para resultados y respeto por `prefers-reduced-motion`.

## Accesibilidad

- Landmarks semánticos: `header`, `nav`, `main` y `footer`.
- Enlace "Saltar al contenido" y `:focus-visible` con contorno de acento.
- Estados de carga, error y sin resultados anunciados con `role="status"` / `role="alert"`.
- Paginación con `aria-current="page"` y etiquetas accesibles.
- Título de página y meta descripción en español.
- Compatible con `prefers-reduced-motion`.

## Despliegue

La compilación de producción se genera con `npm run build`, que deja los artefactos en `dist/nova-store/browser`. Cada integración en `main` se publica automáticamente en <https://nova.shiregrin.co>. El repositorio de GitHub es un espejo de solo escritura de `main`.

## Automatización del proyecto

- `.cerebral/verify.json` declara el contrato de verificación: `npm ci`, `npm run build` y `scripts/check-asset-refs.sh`.
- `.cerebral/deploy.json` es el descriptor interno de despliegue.
- Ninguno de los dos archivos contiene credenciales.
