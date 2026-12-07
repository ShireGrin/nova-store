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
import { PageHeaderComponent } from '../../components/page-header/page-header';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { Product } from '../../core/product.model';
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
  imports: [PageHeaderComponent, ProductCardComponent],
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
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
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

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal<boolean>(true);
  protected readonly error = signal<boolean>(false);
  protected readonly query = signal<string>('');

  protected readonly skeletons = Array.from({ length: 8 }, (_, i) => i);
  protected readonly filtered = computed<Product[]>(() => {
    const term = normalize(this.query());
    const list = this.products();
    if (!term) {
      return list;
    }
    return list.filter((product) => normalize(product.title).includes(term));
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
  }

  protected clearQuery(): void {
    this.query.set('');
    this.searchInput()?.nativeElement.focus();
  }
}
