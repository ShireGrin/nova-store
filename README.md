# NOVA Store

Tienda en línea de demostración construida con **Angular** como prueba técnica. La aplicación muestra un catálogo de productos obtenidos de [dummyjson.com](https://dummyjson.com/products) (imagen, nombre y precio), con búsqueda por nombre y vista de detalle. La interfaz está íntegramente en español y es totalmente responsive (escritorio y móvil).

Esta entrega corresponde a la **base del proyecto**: estructura Angular con componentes standalone, sistema de diseño (tokens), shell de la aplicación (cabecera, contenido y pie), y rutas preparadas para el catálogo y el detalle de producto.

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
    pages/
      catalog/                  # vista de catálogo (placeholder)
      product-detail/           # vista de detalle (placeholder)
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

- Se centralizó la identidad visual en tokens CSS para garantizar consistencia y facilitar cambios futuros.
- El shell prioriza jerarquía clara y navegación sencilla, con cabecera fija y pie con lema de marca.
- La tipografía escalable y los espacios en múltiplos de 4 mantienen ritmo visual en cualquier tamaño.
- La accesibilidad se trata como parte del diseño: foco visible en color de acento y respeto por `prefers-reduced-motion`.
- El layout fluido evita el desbordamiento horizontal desde 360 px hasta escritorio.

## Accesibilidad

- Landmarks semánticos: `header`, `nav`, `main` y `footer`.
- Enlace "Saltar al contenido" y `:focus-visible` con contorno de acento.
- Compatible con `prefers-reduced-motion`.
- Título de página y meta descripción en español.

## Próximos pasos

- Consumo de `https://dummyjson.com/products` para el catálogo.
- Buscador por nombre y parrilla de productos responsive.
- Vista de detalle con imagen, nombre, precio y descripción reales.
