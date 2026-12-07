import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/product.model';

@Component({
  selector: 'nova-product-card',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-card.html',
  styles: [
    `
      :host {
        display: block;
      }

      .card {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: var(--color-white);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        color: inherit;
        transition: box-shadow 0.2s ease, transform 0.2s ease;
      }

      .card:hover {
        box-shadow: var(--shadow-md);
        transform: translateY(-2px);
        text-decoration: none;
      }

      .card__media {
        width: 100%;
        aspect-ratio: 1 / 1;
        background: var(--color-background);
        overflow: hidden;
      }

      .card__media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .card__body {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        padding: var(--space-4);
      }

      h3 {
        font-size: var(--font-body);
        line-height: var(--line-tight);
        margin: 0;
        color: var(--color-text);
      }

      .price {
        font-weight: 700;
        color: var(--color-primary);
      }
    `
  ]
})
export class ProductCardComponent {
  readonly product = input.required<Product>();

  protected readonly formattedPrice = computed(() =>
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'narrowSymbol'
    }).format(this.product().price)
  );
}
