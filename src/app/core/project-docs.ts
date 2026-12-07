export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectCommand {
  readonly command: string;
  readonly comment: string;
}

export interface ProjectPaletteToken {
  readonly token: string;
  readonly value: string;
  readonly usage: string;
}

export const PROJECT_SUMMARY: string =
  'Tienda en línea de demostración construida con Angular 19 como prueba técnica. La aplicación consume la API pública dummyjson.com/products y ofrece catálogo con búsqueda por nombre y paginación, más vista de detalle de producto. La interfaz está íntegramente en español y es responsive de 320 px a escritorio. Todo el estado vive en el cliente: no hay backend, autenticación ni base de datos.';

export const PROJECT_LINKS: readonly ProjectLink[] = [
  { label: 'Demo', href: 'https://nova.shiregrin.co' },
  { label: 'Repositorio', href: 'https://gitea.shiregrin.co/ShireGrin/nova-store' },
  { label: 'API dummyjson', href: 'https://dummyjson.com/products' }
];

export const PROJECT_COMMANDS: readonly ProjectCommand[] = [
  { command: 'npm install', comment: 'instala las dependencias' },
  { command: 'npm start', comment: 'servidor de desarrollo en http://localhost:4200' },
  { command: 'npm run build', comment: 'compilación de producción en dist/' }
];

export const PROJECT_STRUCTURE: readonly string[] = [
  'src/',
  '  app/',
  '    app.ts                      # shell: cabecera, main y pie',
  '    app.routes.ts               # rutas: /, /producto/:id y /documentacion',
  '    components/',
  '      page-header/              # cabecera de página reutilizable (eyebrow, título, lead)',
  '      product-card/             # tarjeta (descuento, marca, estrellas, precio, stock)',
  '      catalog-filters/          # barra de filtros por etiqueta y ordenamiento',
  '      catalog-pagination/       # barra de paginación reutilizada arriba y abajo',
  '    core/',
  '      product.model.ts          # modelo Product (campos dummyjson opcionales)',
  '      product-display.ts        # helpers puros (descuento, estrellas, stock, políticas)',
  '      products.service.ts       # HttpClient + dummyjson (catálogo completo)',
  '      format-price.ts           # formato de precio compartido',
  '      project-docs.ts           # contenido de esta documentación (espejo del README)',
  '    pages/',
  '      catalog/                  # catálogo: búsqueda + paginación',
  '      product-detail/           # detalle: galería, ficha del producto y reseñas',
  '      docs/                     # esta página de documentación técnica',
  '  styles/',
  '    _tokens.scss                # tokens de diseño (colores, tipografía, espaciado...)',
  '  styles.scss                   # estilos globales',
  '  index.html                    # documento raíz (título y meta en español)'
];

export const PROJECT_PALETTE: readonly ProjectPaletteToken[] = [
  { token: '--color-primary', value: '#174B5B', usage: 'Color principal, cabeceras y pie' },
  { token: '--color-secondary', value: '#329D9C', usage: 'Acentos secundarios y enlaces activos' },
  { token: '--color-accent', value: '#E8A23D', usage: 'Llamadas a la acción y foco visible' },
  { token: '--color-background', value: '#F4F6F8', usage: 'Fondo general' },
  { token: '--color-text', value: '#263238', usage: 'Texto principal' },
  { token: '--color-white', value: '#FFFFFF', usage: 'Superficies y texto sobre color' }
];

export const PROJECT_DECISIONS: readonly string[] = [
  'La identidad visual se centraliza en tokens CSS: ningún color, espacio o radio se escribe fuera de `_tokens.scss`, de modo que la paleta exigida no puede desviarse.',
  'La rejilla es fluida (`auto-fill`) pero se limita a 4 columnas: tarjetas de ~264 px con filas siempre completas para 12, 24 y 48 productos por página.',
  'Búsqueda, filtros por etiqueta y ordenamiento son locales sobre el catálogo ya cargado (194 productos): respuesta instantánea sin llamadas por pulsación, insensible a mayúsculas y tildes.',
  'Componentes standalone con estado por señales y `OnPush`, sin librerías de UI: tarjeta, paginación y cabecera se reutilizan en lugar de duplicarse.',
  'La accesibilidad forma parte del diseño: landmarks, foco visible en acento, `aria-live` para resultados y respeto por `prefers-reduced-motion`.'
];

export const PROJECT_ACCESSIBILITY: readonly string[] = [
  'Landmarks semánticos: `header`, `nav`, `main` y `footer`.',
  'Enlace "Saltar al contenido" y `:focus-visible` con contorno de acento.',
  'Estados de carga, error y sin resultados anunciados con `role="status"` / `role="alert"`.',
  'Paginación con `aria-current="page"` y etiquetas accesibles.',
  'Título de página y meta descripción en español.',
  'Compatible con `prefers-reduced-motion`.'
];

export const PROJECT_DEPLOYMENT: string =
  'La aplicación se publica automáticamente al integrar cambios en `main`: el pipeline de GoCD compila con `ng build` y sincroniza `dist/nova-store/browser` por SSH al servidor que sirve https://nova.shiregrin.co.';

export interface ProjectSection {
  readonly id: string;
  readonly label: string;
}

export const PROJECT_DOCS_SECTIONS: readonly ProjectSection[] = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'enlaces', label: 'Enlaces' },
  { id: 'puesta-en-marcha', label: 'Puesta en marcha' },
  { id: 'estructura', label: 'Estructura' },
  { id: 'paleta', label: 'Paleta de marca' },
  { id: 'decisiones', label: 'Decisiones de diseño' },
  { id: 'accesibilidad', label: 'Accesibilidad' },
  { id: 'despliegue', label: 'Despliegue' }
];

export const PROJECT_README_URL: string =
  'https://gitea.shiregrin.co/ShireGrin/nova-store/src/branch/main/README.md';
