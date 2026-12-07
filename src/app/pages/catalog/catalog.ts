import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../components/page-header/page-header';

@Component({
  selector: 'nova-catalog',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog.html',
  styles: [
    `
      :host {
        display: block;
      }

      .catalog-hero {
        max-width: 720px;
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
        font-size: var(--font-display);
        margin-bottom: var(--space-4);
      }

      .lead {
        color: var(--color-text-muted);
        font-size: var(--font-h2);
        line-height: var(--line-normal);
        margin-bottom: var(--space-5);
      }

      .note {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-3);
        padding: var(--space-4);
        background: var(--color-white);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-sm);
        color: var(--color-text-muted);
        margin-bottom: var(--space-6);
      }

      .note-badge {
        display: inline-block;
        padding: var(--space-1) var(--space-3);
        border-radius: var(--radius-pill);
        background: var(--color-accent);
        color: var(--color-text);
        font-size: var(--font-caption);
        font-weight: 700;
      }

      .cta {
        display: inline-block;
        padding: var(--space-3) var(--space-5);
        border-radius: var(--radius-pill);
        background: var(--color-primary);
        color: var(--color-white);
        font-weight: 600;
        transition: background 0.2s ease;
      }

      .cta:hover {
        background: var(--color-secondary);
        text-decoration: none;
      }

      @media (max-width: 768px) {
        h1 {
          font-size: var(--font-h1);
        }

        .lead {
          font-size: var(--font-body);
        }
      }
    `
  ]
})
export class CatalogPage {}
