import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'nova-product-detail',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="detail-shell">
      <a class="back-link" routerLink="/">
        <span aria-hidden="true">←</span> Volver al catálogo
      </a>

      <header class="detail-head">
        <p class="eyebrow">Detalle de producto</p>
        <h1>Producto #{{ id }}</h1>
        <p class="lead">
          Aquí verás la imagen, el nombre, el precio y la descripción del producto.
          La información se cargará desde la API en la siguiente iteración.
        </p>
      </header>

      <div class="detail-placeholder" role="status">
        <p class="placeholder-title">Vista en construcción</p>
        <p class="placeholder-text">
          El contenido detallado del producto llegará en la próxima entrega.
        </p>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .detail-shell {
        max-width: 760px;
      }

      .back-link {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        margin-bottom: var(--space-5);
        font-weight: 600;
        color: var(--color-secondary);
      }

      .back-link:hover {
        color: var(--color-primary);
      }

      .eyebrow {
        text-transform: uppercase;
        letter-spacing: 0.12em;
        font-size: var(--font-caption);
        font-weight: 700;
        color: var(--color-secondary);
        margin-bottom: var(--space-3);
      }

      h1 {
        font-size: var(--font-h1);
        margin-bottom: var(--space-4);
      }

      .lead {
        color: var(--color-text-muted);
        margin-bottom: var(--space-6);
      }

      .detail-placeholder {
        padding: var(--space-6);
        background: var(--color-white);
        border-radius: var(--radius-lg);
        border: 1px dashed var(--color-secondary);
        box-shadow: var(--shadow-sm);
      }

      .placeholder-title {
        font-weight: 700;
        color: var(--color-primary);
        margin-bottom: var(--space-2);
      }

      .placeholder-text {
        color: var(--color-text-muted);
        font-size: var(--font-caption);
      }

      @media (max-width: 768px) {
        .detail-placeholder {
          padding: var(--space-5);
        }
      }
    `
  ]
})
export class ProductDetailPage {
  private readonly route = inject(ActivatedRoute);
  readonly id = this.route.snapshot.paramMap.get('id') ?? '';
}
