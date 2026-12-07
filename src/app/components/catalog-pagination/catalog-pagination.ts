import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output
} from '@angular/core';

export interface PageEntry {
  label: string;
  page: number | null;
}

let nextUid = 0;

@Component({
  selector: 'nova-catalog-pagination',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog-pagination.html',
  styleUrl: './catalog-pagination.css'
})
export class CatalogPaginationComponent {
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly total = input.required<number>();

  readonly pageChange = output<number>();
  readonly sizeChange = output<number>();

  protected readonly uid = `pager-${nextUid++}`;
  protected readonly sizeOptions = [12, 24, 48];

  protected readonly pages = computed<PageEntry[]>(() => {
    const count = Math.max(1, this.pageCount());
    const current = Math.min(Math.max(1, this.page()), count);

    if (count <= 7) {
      return Array.from({ length: count }, (_, i) => ({ label: String(i + 1), page: i + 1 }));
    }

    const entries: PageEntry[] = [{ label: '1', page: 1 }];
    const start = Math.max(2, current - 1);
    const end = Math.min(count - 1, current + 1);

    if (start > 2) {
      entries.push({ label: '…', page: null });
    }

    for (let p = start; p <= end; p++) {
      entries.push({ label: String(p), page: p });
    }

    if (end < count - 1) {
      entries.push({ label: '…', page: null });
    }

    entries.push({ label: String(count), page: count });
    return entries;
  });

  protected isCurrent(page: number | null): boolean {
    return page !== null && page === this.page();
  }

  protected goTo(page: number): void {
    if (page < 1 || page > this.pageCount() || page === this.page()) {
      return;
    }
    this.pageChange.emit(page);
  }

  protected onSizeChange(event: Event): void {
    const value = Number((event.target as HTMLSelectElement).value);
    if (Number.isFinite(value) && value > 0 && value !== this.pageSize()) {
      this.sizeChange.emit(value);
    }
  }
}
