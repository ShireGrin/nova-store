import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, map, of, switchMap } from 'rxjs';
import { Product } from '../../core/product.model';
import { ProductsService } from '../../core/products.service';
import { formatPrice } from '../../core/format-price';

@Component({
  selector: 'nova-product-detail',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetailPage {
  private readonly productsService = inject(ProductsService);

  readonly id = input.required<string>();

  readonly product = signal<Product | null>(null);
  readonly loading = signal(false);
  readonly error = signal(false);
  readonly notFound = signal(false);

  readonly formattedPrice = computed(() => {
    const current = this.product();
    return current ? formatPrice(current.price) : '';
  });

  private reloadTrigger = signal(0);

  private readonly numericId$ = toObservable(this.id).pipe(
    map((raw) => Number(raw)),
    map((value) => (Number.isInteger(value) && value > 0 ? value : null))
  );

  constructor() {
    toObservable(this.reloadTrigger)
      .pipe(
        switchMap(() => this.numericId$),
        switchMap((id) => {
          this.product.set(null);
          this.error.set(false);
          this.notFound.set(false);

          if (id === null) {
            this.loading.set(false);
            this.notFound.set(true);
            return of(null);
          }

          this.loading.set(true);
          return this.productsService.getProduct(id).pipe(
            map((product) => ({ ok: true as const, product })),
            catchError((err: unknown) => {
              const isNotFound =
                err instanceof HttpErrorResponse && err.status === 404;
              return of({ ok: false as const, notFound: isNotFound });
            })
          );
        }),
        takeUntilDestroyed()
      )
      .subscribe((result) => {
        this.loading.set(false);
        if (result === null) {
          return;
        }
        if (result.ok) {
          this.product.set(result.product);
          return;
        }
        if (result.notFound) {
          this.notFound.set(true);
        } else {
          this.error.set(true);
        }
      });
  }

  retry(): void {
    this.reloadTrigger.update((n) => n + 1);
  }
}
