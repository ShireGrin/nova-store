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
import {
  discountedPrice,
  discountLabel,
  formatDateEsMx,
  formatDimensions,
  ratingFillPercent,
  ratingString,
  stockLabel,
  stockTone,
  translatePolicy
} from '../../core/product-display';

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
  readonly selectedImage = signal(0);

  readonly formattedPrice = computed(() => {
    const current = this.product();
    return current ? formatPrice(current.price) : '';
  });

  readonly gallery = computed(() => {
    const current = this.product();
    if (!current) {
      return [] as string[];
    }
    const images = current.images ?? [];
    return images.length > 0 ? images : [current.thumbnail];
  });

  readonly activeImage = computed(() => {
    const images = this.gallery();
    const index = this.selectedImage();
    return images[index] ?? images[0] ?? '';
  });

  readonly discount = computed(() => discountLabel(this.product()?.discountPercentage));
  readonly discounted = computed(() => {
    const current = this.product();
    if (!current) {
      return null;
    }
    const value = discountedPrice(current.price, current.discountPercentage);
    return value === null ? null : formatPrice(value);
  });
  readonly ratingText = computed(() => ratingString(this.product()?.rating));
  readonly ratingFill = computed(() => ratingFillPercent(this.product()?.rating));
  readonly hasRating = computed(() => {
    const rating = this.product()?.rating;
    return rating !== undefined && rating !== null;
  });
  readonly reviewCount = computed(() => this.product()?.reviews?.length ?? 0);
  readonly stockTone = computed(() => stockTone(this.product()?.stock));
  readonly stockText = computed(() => stockLabel(this.product()?.stock));
  readonly showStock = computed(() => {
    const tone = this.stockTone();
    return tone === 'low' || tone === 'out';
  });
  readonly dimensionsText = computed(() => formatDimensions(this.product()?.dimensions));
  readonly updatedAtText = computed(() => formatDateEsMx(this.product()?.meta?.updatedAt));
  readonly warrantyText = computed(() => translatePolicy(this.product()?.warrantyInformation));
  readonly shippingText = computed(() => translatePolicy(this.product()?.shippingInformation));
  readonly returnText = computed(() => translatePolicy(this.product()?.returnPolicy));
  readonly eyebrow = computed(() => {
    const current = this.product();
    if (!current) {
      return '';
    }
    return current.brand ? `${current.category} · ${current.brand}` : current.category;
  });

  selectImage(index: number): void {
    this.selectedImage.set(index);
  }

  reviewDate(isoDate: string): string {
    return formatDateEsMx(isoDate);
  }

  reviewRating(reviewRating: number): string {
    return ratingString(reviewRating);
  }

  reviewFill(reviewRating: number): number {
    return ratingFillPercent(reviewRating);
  }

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
          this.selectedImage.set(0);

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
