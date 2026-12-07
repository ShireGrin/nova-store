import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export type SortKey =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'rating-asc'
  | 'stock-desc'
  | 'stock-asc'
  | 'reviews-desc';

export interface SortOption {
  value: SortKey;
  label: string;
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'rating-desc', label: 'Calificación: mayor a menor' },
  { value: 'rating-asc', label: 'Calificación: menor a mayor' },
  { value: 'stock-desc', label: 'Existencias: mayor a menor' },
  { value: 'stock-asc', label: 'Existencias: menor a mayor' },
  { value: 'reviews-desc', label: 'Reseñas: más reseñados' }
];

@Component({
  selector: 'nova-catalog-filters',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog-filters.html',
  styles: [
    `
      :host {
        display: block;
      }

      .filters {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: var(--space-4);
        margin-block: var(--space-5);
      }

      .filters__tags {
        flex: 1 1 320px;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
      }

      .filters__legend {
        padding: 0;
        font-size: var(--font-caption);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-secondary);
      }

      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .chip {
        padding: var(--space-1) var(--space-3);
        border: 1px solid var(--color-border, var(--color-primary-soft));
        border-radius: var(--radius-pill);
        background: var(--color-white);
        color: var(--color-text);
        font-size: var(--font-caption);
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease;
      }

      .chip:hover {
        background: var(--color-primary-soft);
      }

      .chip[aria-pressed='true'] {
        background: var(--color-primary);
        color: var(--color-white);
        border-color: var(--color-primary);
      }

      .filters__sort {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        min-width: 0;
      }

      .filters__label {
        font-size: var(--font-caption);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-secondary);
      }

      .filters__select {
        padding: var(--space-2) var(--space-3);
        border: 1px solid var(--color-border, var(--color-primary-soft));
        border-radius: var(--radius-sm);
        background: var(--color-white);
        color: var(--color-text);
        font-size: var(--font-body);
        font-family: inherit;
      }

      .filters__actions {
        display: flex;
        align-items: center;
        gap: var(--space-3);
      }

      .filters__clear {
        padding: var(--space-2) var(--space-3);
        border: 1px solid var(--color-primary);
        border-radius: var(--radius-sm);
        background: var(--color-white);
        color: var(--color-primary);
        font-size: var(--font-caption);
        font-weight: 700;
        cursor: pointer;
      }

      .filters__clear:hover {
        background: var(--color-primary-soft);
      }

      .filters__count {
        font-size: var(--font-caption);
        color: var(--color-text-muted);
        font-weight: 600;
      }

      @media (max-width: 768px) {
        .filters {
          flex-direction: column;
          align-items: stretch;
        }

        .filters__sort {
          width: 100%;
        }

        .filters__select {
          width: 100%;
        }
      }
    `
  ]
})
export class CatalogFiltersComponent {
  readonly availableTags = input<string[]>([]);
  readonly selectedTags = input<string[]>([]);
  readonly sortKey = input<SortKey>('relevance');
  readonly resultCount = input<number>(0);

  readonly tagsChange = output<string[]>();
  readonly sortChange = output<SortKey>();
  readonly clearFilters = output<void>();

  protected readonly sortOptions = SORT_OPTIONS;

  protected isSelected(tag: string): boolean {
    return this.selectedTags().includes(tag);
  }

  protected toggleTag(tag: string): void {
    const current = this.selectedTags();
    const next = current.includes(tag)
      ? current.filter((item) => item !== tag)
      : [...current, tag];
    this.tagsChange.emit(next);
  }

  protected onSortSelect(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortKey;
    if (value === this.sortKey()) {
      return;
    }
    this.sortChange.emit(value);
  }

  protected onClear(): void {
    this.clearFilters.emit();
  }
}
