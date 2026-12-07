import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { humanizeLabel } from '../../core/product-display';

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

export interface TagFacet {
  tag: string;
  count: number;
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

const MAX_CHIPS = 3;

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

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
    position: relative;
    flex: 1 1 320px;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: var(--space-2);
  }

  .filters__tags .filters__clear {
    align-self: flex-end;
  }

  .filters__tags .combo {
    flex: 1 1 100%;
    flex-direction: column;
    align-items: flex-start;
  }

  .combo__field {
    position: relative;
    display: inline-flex;
    align-items: center;
    max-width: 100%;
  }

      .filters__label {
        font-size: var(--font-caption);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-secondary);
      }

      .combo {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
        min-width: 0;
        max-width: 100%;
      }

  .combo__trigger {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    max-width: 100%;
    padding: var(--space-2) var(--space-7) var(--space-2) var(--space-3);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        background: var(--color-white);
        color: var(--color-text);
        font-size: var(--font-body);
        font-family: inherit;
        cursor: pointer;
        transition: border-color 0.15s ease;
      }

      .combo__trigger:hover {
        border-color: var(--color-primary);
      }

      .combo__trigger:focus-visible {
        outline: 2px solid var(--color-secondary);
        outline-offset: 1px;
      }

      .combo__badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: var(--space-5);
        height: var(--space-5);
        padding: 0 var(--space-1);
        border-radius: var(--radius-pill);
        background: var(--color-primary);
        color: var(--color-white);
        font-size: var(--font-caption);
        font-weight: 700;
      }

  .combo__chevron {
    font-size: var(--font-caption);
    color: var(--color-text-muted);
  }

  .combo__clear {
    position: absolute;
    top: 50%;
    right: var(--space-1);
    transform: translateY(-50%);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.5rem;
    min-height: 1.5rem;
    padding: 0;
    border: none;
    border-radius: var(--radius-pill);
    background: var(--color-primary-soft);
    color: var(--color-text);
    font-size: var(--font-caption);
    line-height: 1;
    cursor: pointer;
  }

  .combo__clear:hover,
  .combo__clear:focus-visible {
    background: var(--color-primary);
    color: var(--color-white);
    outline: none;
  }

  .combo__chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-1);
    min-width: 0;
    max-width: 100%;
  }

      .chip {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
        max-width: 100%;
        padding: var(--space-1) var(--space-2);
        border: 1px solid var(--color-primary);
        border-radius: var(--radius-pill);
        background: var(--color-primary-soft);
        color: var(--color-text);
        font-size: var(--font-caption);
        font-weight: 600;
      }

      .chip__text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

  .chip__remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.5rem;
    min-height: 1.5rem;
    margin: calc(-1 * var(--space-1)) calc(-1 * var(--space-1)) calc(-1 * var(--space-1)) 0;
    padding: 0;
        border: none;
        border-radius: var(--radius-pill);
        background: transparent;
        color: var(--color-primary);
        font-size: var(--font-caption);
        line-height: 1;
        cursor: pointer;
      }

      .chip__remove:hover,
      .chip__remove:focus-visible {
        background: var(--color-primary);
        color: var(--color-white);
        outline: none;
      }

      .combo__overflow {
        font-size: var(--font-caption);
        font-weight: 600;
        color: var(--color-text-muted);
      }

      .combo__panel {
        position: absolute;
        top: calc(100% + var(--space-2));
        left: 0;
        z-index: 20;
        width: min(100%, 360px);
        min-width: min(300px, calc(100vw - 2 * var(--space-4)));
        max-width: calc(100vw - 2 * var(--space-4));
        display: flex;
        flex-direction: column;
        background: var(--color-white);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-md);
        overflow: hidden;
        animation: combo-in 0.12s ease;
      }

      @keyframes combo-in {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .combo__search {
        box-sizing: border-box;
        min-width: 0;
        width: 100%;
        padding: var(--space-2) var(--space-3);
        border: none;
        border-bottom: 1px solid var(--color-border);
        background: var(--color-white);
        color: var(--color-text);
        font-size: var(--font-body);
        font-family: inherit;
      }

      .combo__search:focus {
        outline: 2px solid var(--color-secondary);
        outline-offset: -2px;
      }

      .combo__search::-webkit-search-cancel-button {
        -webkit-appearance: none;
        appearance: none;
      }

      .combo__scroll {
        max-height: min(320px, 45vh);
        overflow-y: auto;
        padding: var(--space-1) 0;
      }

      .combo__group-label {
        margin: 0;
        padding: var(--space-1) var(--space-3);
        font-size: var(--font-caption);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-secondary);
      }

      .combo__empty {
        margin: 0;
        padding: var(--space-3);
        font-size: var(--font-caption);
        color: var(--color-text-muted);
      }

      .combo__row {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        padding: var(--space-2) var(--space-3);
        cursor: pointer;
        font-size: var(--font-body);
        color: var(--color-text);
      }

      .combo__row:hover,
      .combo__row:focus-within {
        background: var(--color-primary-soft);
      }

      .combo__checkbox {
        flex: 0 0 auto;
        width: 1rem;
        height: 1rem;
        accent-color: var(--color-primary);
      }

      .combo__row-tag {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .combo__row-count {
        flex: 0 0 auto;
        font-size: var(--font-caption);
        color: var(--color-text-muted);
        font-weight: 600;
      }

      .filters__sort {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        min-width: 0;
      }

      .filters__select {
        padding: var(--space-2) var(--space-3);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        background: var(--color-white);
        color: var(--color-text);
        font-size: var(--font-body);
        font-family: inherit;
      }

      .filters__clear {
        padding: var(--space-1) 0;
        border: none;
        background: none;
        color: var(--color-primary);
        font-size: var(--font-caption);
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
      }

      .filters__clear:hover,
      .filters__clear:focus-visible {
        text-decoration: underline;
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

        .combo__panel {
          width: 100%;
          min-width: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .combo__panel {
          animation: none;
        }

        .combo__trigger {
          transition: none;
        }
      }
    `
  ]
})
export class CatalogFiltersComponent {
  private readonly document = inject(DOCUMENT);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly triggerRef = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly searchRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  readonly availableTags = input<TagFacet[]>([]);
  readonly selectedTags = input<string[]>([]);
  readonly sortKey = input<SortKey>('relevance');
  readonly resultCount = input<number>(0);
  readonly hasOtherFilters = input<boolean>(false);

  readonly tagsChange = output<string[]>();
  readonly sortChange = output<SortKey>();
  readonly clearFilters = output<void>();

  protected readonly sortOptions = SORT_OPTIONS;
  protected readonly open = signal<boolean>(false);
  protected readonly search = signal<string>('');

  protected readonly selectedCount = computed<number>(() => this.selectedTags().length);

  protected readonly selectedChips = computed<TagFacet[]>(() => {
    const selected = this.selectedTags();
    const byTag = new Map(this.availableTags().map((facet) => [facet.tag.toLowerCase(), facet]));
    return selected.slice(0, MAX_CHIPS).map((tag) => byTag.get(tag.toLowerCase()) ?? { tag, count: 0 });
  });

  protected readonly overflowCount = computed<number>(() => Math.max(0, this.selectedTags().length - MAX_CHIPS));

  protected humanize(value?: string): string {
    return humanizeLabel(value);
  }

  protected readonly selectedFacets = computed<TagFacet[]>(() => {
    const term = normalize(this.search());
    const selected = new Set(this.selectedTags().map((tag) => tag.toLowerCase()));
    return this.availableTags().filter((facet) => {
      if (!selected.has(facet.tag.toLowerCase())) {
        return false;
      }
      return term ? normalize(facet.tag).includes(term) : true;
    });
  });

  protected readonly unselectedFacets = computed<TagFacet[]>(() => {
    const term = normalize(this.search());
    const selected = new Set(this.selectedTags().map((tag) => tag.toLowerCase()));
    return this.availableTags().filter((facet) => {
      if (selected.has(facet.tag.toLowerCase())) {
        return false;
      }
      return term ? normalize(facet.tag).includes(term) : true;
    });
  });

  protected toggleOpen(): void {
    if (this.open()) {
      this.closePanel();
    } else {
      this.openPanel();
    }
  }

  protected openPanel(): void {
    if (this.open()) {
      return;
    }
    this.search.set('');
    this.open.set(true);
    this.document.addEventListener('pointerdown', this.onDocumentPointerDown, true);
    setTimeout(() => this.searchRef()?.nativeElement.focus());
  }

  protected closePanel(returnFocus = true): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    this.document.removeEventListener('pointerdown', this.onDocumentPointerDown, true);
    if (returnFocus) {
      this.triggerRef()?.nativeElement.focus();
    }
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openPanel();
    }
  }

  protected onSearchInput(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected onPanelKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closePanel();
    }
  }

  protected removeTag(tag: string): void {
    const lower = tag.toLowerCase();
    this.tagsChange.emit(this.selectedTags().filter((item) => item.toLowerCase() !== lower));
  }

  protected toggleTag(tag: string): void {
    const lower = tag.toLowerCase();
    const current = this.selectedTags();
    const exists = current.some((item) => item.toLowerCase() === lower);
    const next = exists ? current.filter((item) => item.toLowerCase() !== lower) : [...current, tag];
    this.tagsChange.emit(next);
  }

  protected onSortSelect(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortKey;
    if (value === this.sortKey()) {
      return;
    }
    this.sortChange.emit(value);
  }

  protected clearTags(event: Event): void {
    event.stopPropagation();
    this.tagsChange.emit([]);
  }

  protected onClear(): void {
    this.clearFilters.emit();
  }

  private readonly onDocumentPointerDown = (event: Event): void => {
    if (!this.open()) {
      return;
    }
    const host = this.hostRef.nativeElement;
    if (!host.contains(event.target as Node)) {
      this.closePanel(false);
    }
  };
}
