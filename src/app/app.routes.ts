import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.CatalogPage),
    title: 'NOVA Store — Catálogo'
  },
  {
    path: 'producto/:id',
    loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetailPage),
    title: 'NOVA Store — Detalle de producto'
  },
  {
    path: 'documentacion',
    loadComponent: () => import('./pages/docs/docs').then((m) => m.DocsPage),
    title: 'NOVA Store — Documentación'
  },
  { path: '**', redirectTo: '' }
];
