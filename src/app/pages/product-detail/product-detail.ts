import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../components/page-header/page-header';

@Component({
  selector: 'nova-product-detail',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail.html',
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
  readonly headerTitle = `Producto #${this.id}`;
}
