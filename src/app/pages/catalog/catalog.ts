import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  computed,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CatalogFiltersComponent, SORT_OPTIONS, SortKey, TagFacet } from '../../components/catalog-filters/catalog-filters';
import { CatalogPaginationComponent } from '../../components/catalog-pagination/catalog-pagination';
import { PageHeaderComponent } from '../../components/page-header/page-header';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { Product } from '../../core/product.model';
import { effectivePrice } from '../../core/product-display';
import { ProductsService } from '../../core/products.service';

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

@Component({
  selector: 'nova-catalog',
  standalone: true,
  imports: [PageHeaderComponent, ProductCardComponent, CatalogPaginationComponent, CatalogFiltersComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog.html',
  styles: [
    `
      :host {
        display: block;
      }

      .catalog-hero {
        display: block;
      }

      .catalog-hero app-page-header {
        display: block;
        max-width: 720px;
      }

      .search {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        margin-bottom: var(--space-6);
      }

      .search__field {
        position: relative;
        flex: 1 1 auto;
        min-width: 0;
      }

      .search__input {
        width: 100%;
        padding: var(--space-3) var(--space-7) var(--space-3) var(--space-4);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-pill);
        background: var(--color-white);
        color: var(--color-text);
        font-size: var(--font-body);
        box-shadow: var(--shadow-sm);
      }

      .search__input:focus {
        outline: 2px solid var(--color-secondary);
        outline-offset: 1px;
      }

      /* Keep the custom clear button as the only visible one (WebKit draws its own). */
      .search__input::-webkit-search-cancel-button {
        -webkit-appearance: none;
        appearance: none;
      }

      .search__clear {
        position: absolute;
        top: 50%;
        right: var(--space-2);
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--space-6);
        height: var(--space-6);
        border: none;
        border-radius: var(--radius-pill);
        background: var(--color-primary-soft);
        color: var(--color-text);
        font-size: var(--font-body);
        line-height: 1;
        cursor: pointer;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: var(--space-5);
      }

      .skeleton {
        aspect-ratio: 3 / 4;
        border-radius: var(--radius-md);
        background: var(--color-primary-soft);
        box-shadow: var(--shadow-sm);
        animation: skeleton-pulse 1.2s ease-in-out infinite;
      }

      @keyframes skeleton-pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.55; }
      }
      .state {
        padding: var(--space-6);
        text-align: center;
        color: var(--color-text-muted);
        background: var(--color-white);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-sm);
      }

      .state button {
        margin-top: var(--space-4);
        padding: var(--space-3) var(--space-5);
        border: none;
        border-radius: var(--radius-pill);
        background: var(--color-primary);
        color: var(--color-white);
        font-weight: 600;
        cursor: pointer;
      }

      .state button:hover {
        background: var(--color-secondary);
      }

      @media (max-width: 320px) {
        .grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class CatalogPage implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private readonly gridRef = viewChild<ElementRef<HTMLElement>>('grid');

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal<boolean>(true);
  protected readonly error = signal<boolean>(false);
  protected readonly query = signal<string>('');
  protected readonly pageSize = signal<number>(12);
  protected readonly page = signal<number>(1);
  protected readonly selectedTags = signal<string[]>([]);
  protected readonly sortKey = signal<SortKey>('relevance');
  protected readonly sortOptions = SORT_OPTIONS;

  protected readonly availableTags = computed<TagFacet[]>(() => {
    const counts = new Map<string, number>();
    for (const product of this.products()) {
      const seen = new Set<string>();
      for (const raw of product.tags ?? []) {
        const trimmed = raw.trim();
        if (!trimmed) {
          continue;
        }
        const key = trimmed.toLowerCase();
        if (seen.has(key)) {
          continue;
        }
        seen.add(key);
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    return Array.from(counts, ([tag, count]) => ({ tag, count })).sort((a, b) => a.tag.localeCompare(b.tag, 'es'));
  });

  protected readonly skeletons = Array.from({ length: 8 }, (_, i) => i);
  protected readonly filtered = computed<Product[]>(() => {
    const term = normalize(this.query());
    const tags = this.selectedTags();
    let list = this.products();
    if (term) {
      list = list.filter((product) => normalize(product.title).includes(term));
    }
    if (tags.length > 0) {
      list = list.filter((product) => {
        const productTags = (product.tags ?? []).map((tag) => tag.trim().toLowerCase());
        return tags.some((tag) => productTags.includes(tag));
      });
    }
    return this.applySort(list, this.sortKey());
  });

  protected readonly pageCount = computed<number>(() =>
    Math.max(1, Math.ceil(this.filtered().length / this.pageSize()))
  );

  protected readonly paged = computed<Product[]>(() => {
    const size = this.pageSize();
    const start = (this.page() - 1) * size;
    return this.filtered().slice(start, start + size);
  });

  protected readonly rangeLabel = computed<string>(() => {
    const total = this.filtered().length;
    const size = this.pageSize();
    const current = Math.min(Math.max(1, this.page()), this.pageCount());
    const first = total === 0 ? 0 : (current - 1) * size + 1;
    const last = Math.min(current * size, total);
    return `Mostrando ${first}\u2013${last} de ${total}`;
  });

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.productsService
      .getProducts()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (products) => {
          this.products.set(products);
          this.loading.set(false);
        },
        error: () => {
          this.products.set([]);
          this.loading.set(false);
          this.error.set(true);
        }
      });
  }

  protected onQueryInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.page.set(1);
  }

  protected clearQuery(): void {
    this.query.set('');
    this.page.set(1);
    this.searchInput()?.nativeElement.focus();
  }

  protected onTagsChange(tags: string[]): void {
    this.selectedTags.set(tags);
    this.page.set(1);
  }

  protected onSortChange(key: SortKey): void {
    this.sortKey.set(key);
    this.page.set(1);
  }

  protected resetFilters(): void {
    this.query.set('');
    this.selectedTags.set([]);
    this.sortKey.set('relevance');
    this.pageSize.set(12);
    this.page.set(1);
  }

  private applySort(list: Product[], key: SortKey): Product[] {
    const sorted = list.slice();
    const tie = (a: Product, b: Product) => a.id - b.id;
    const missingLast = (aVal: number | undefined, bVal: number | undefined, dir: 1 | -1) => {
      const aMissing = aVal === undefined || aVal === null || !Number.isFinite(aVal);
      const bMissing = bVal === undefined || bVal === null || !Number.isFinite(bVal);
      if (aMissing && bMissing) {
        return 0;
      }
      if (aMissing) {
        return 1;
      }
      if (bMissing) {
        return -1;
      }
      return dir * ((aVal as number) - (bVal as number));
    };
    switch (key) {
      case 'price-asc':
        sorted.sort((a, b) =>
          missingLast(effectivePrice(a.price, a.discountPercentage), effectivePrice(b.price, b.discountPercentage), 1) ||
          tie(a, b)
        );
        break;
      case 'price-desc':
        sorted.sort((a, b) =>
          missingLast(effectivePrice(a.price, a.discountPercentage), effectivePrice(b.price, b.discountPercentage), -1) ||
          tie(a, b)
        );
        break;
      case 'rating-desc':
        sorted.sort((a, b) => missingLast(a.rating, b.rating, -1) || tie(a, b));
        break;
      case 'rating-asc':
        sorted.sort((a, b) => missingLast(a.rating, b.rating, 1) || tie(a, b));
        break;
      case 'stock-desc':
        sorted.sort((a, b) => missingLast(a.stock, b.stock, -1) || tie(a, b));
        break;
      case 'stock-asc':
        sorted.sort((a, b) => missingLast(a.stock, b.stock, 1) || tie(a, b));
        break;
      case 'reviews-desc':
        sorted.sort((a, b) =>
          missingLast(a.reviews?.length ?? 0, b.reviews?.length ?? 0, -1) || tie(a, b)
        );
        break;
      default:
        break;
    }
    return sorted;
  }

  protected onPageChange(page: number): void {
    this.page.set(page);
    this.scrollGridIntoView();
  }

  protected onPageSizeChange(size: number): void {
    this.pageSize.set(size);
    this.page.set(1);
    this.scrollGridIntoView();
  }

  private scrollGridIntoView(): void {
    const grid = this.gridRef()?.nativeElement;
    if (!grid) {
      return;
    }
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    grid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
}
