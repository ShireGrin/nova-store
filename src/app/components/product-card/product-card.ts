import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/product.model';
import { formatPrice } from '../../core/format-price';
import {
  discountedPrice,
  discountLabel,
  ratingFillPercent,
  ratingString,
  humanizeLabel,
  stockLabel,
  stockTone
} from '../../core/product-display';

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

      .card--out {
        background: var(--color-background);
      }

      .card--out:hover {
        box-shadow: var(--shadow-sm);
        transform: none;
      }

      .card--out .card__media {
        filter: grayscale(1);
        opacity: 0.72;
      }

      .badge-out {
        position: absolute;
        bottom: var(--space-2);
        left: var(--space-2);
        padding: var(--space-1) var(--space-2);
        border-radius: var(--radius-pill);
        background: var(--color-text-muted);
        color: var(--color-white);
        font-size: var(--font-caption);
        font-weight: 700;
        line-height: 1.2;
      }

      .card__media {
        position: relative;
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

      .badge-discount {
        position: absolute;
        top: var(--space-2);
        left: var(--space-2);
        padding: var(--space-1) var(--space-2);
        border-radius: var(--radius-pill);
        background: var(--color-accent);
        color: var(--color-text);
        font-size: var(--font-caption);
        font-weight: 700;
        line-height: 1.2;
      }

      .card__body {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        padding: var(--space-4);
      }

      .eyebrow {
        margin: 0;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-size: var(--font-caption);
        font-weight: 700;
        color: var(--color-secondary);
      }

      .card__category {
        align-self: flex-start;
        max-width: 100%;
        margin: 0;
        padding: 0 var(--space-2);
        border-radius: var(--radius-pill);
        background: var(--color-primary-soft);
        color: var(--color-text);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-size: var(--font-caption);
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      h3 {
        font-size: var(--font-body);
        line-height: var(--line-tight);
        margin: 0;
        color: var(--color-text);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .rating {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        font-size: var(--font-caption);
        color: var(--color-text-muted);
      }

      .stars {
        position: relative;
        display: inline-block;
        letter-spacing: 2px;
        color: var(--color-star-empty);
      }

      .stars__fill {
        position: absolute;
        top: 0;
        left: 0;
        overflow: hidden;
        white-space: nowrap;
        color: var(--color-accent);
      }

      .price-row {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .price-group {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .price {
        font-weight: 700;
        color: var(--color-primary);
      }

      .price-original {
        text-decoration: line-through;
        color: var(--color-text-muted);
        font-size: var(--font-caption);
        font-weight: 500;
      }

      .stock {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        min-height: 1.25rem;
        font-size: var(--font-caption);
        font-weight: 600;
        color: var(--color-text-muted);
        white-space: nowrap;
      }

      .stock__dot {
        width: 0.5rem;
        height: 0.5rem;
        flex: 0 0 auto;
        border-radius: var(--radius-pill);
        background: var(--color-secondary);
      }

      .stock--low .stock__dot {
        background: var(--color-accent);
      }

      .stock--out .stock__dot {
        background: var(--color-text-muted);
      }

      .rating__value {
        font-weight: 600;
        color: var(--color-text);
      }
    `
  ]
})
export class ProductCardComponent {
  readonly product = input.required<Product>();

  protected readonly formattedPrice = computed(() => formatPrice(this.product().price));
  protected readonly discount = computed(() => discountLabel(this.product().discountPercentage));
  protected readonly discounted = computed(() => {
    const value = discountedPrice(this.product().price, this.product().discountPercentage);
    return value === null ? null : formatPrice(value);
  });
  protected readonly ratingText = computed(() => ratingString(this.product().rating));
  protected readonly ratingFill = computed(() => ratingFillPercent(this.product().rating));
  protected readonly hasRating = computed(() => this.product().rating !== undefined && this.product().rating !== null);
  protected readonly stockTone = computed(() => stockTone(this.product().stock));
  protected readonly stockText = computed(() => stockLabel(this.product().stock));
  protected readonly humanCategory = computed(() => humanizeLabel(this.product().category));
  protected readonly isOutOfStock = computed(
    () => this.stockTone() === 'out' || (this.product().stock ?? 0) <= 0
  );
}
