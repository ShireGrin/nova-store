import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';
import { Product } from './product.model';

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dummyjson.com/products';

  getProducts(): Observable<Product[]> {
    return forkJoin([
      this.http.get<ProductsResponse>(this.baseUrl, { params: { limit: '100', skip: '0' } }),
      this.http.get<ProductsResponse>(this.baseUrl, { params: { limit: '100', skip: '100' } })
    ]).pipe(
      map(([first, second]) => {
        const seen = new Set<number>();
        const merged: Product[] = [];
        for (const product of [...first.products, ...second.products]) {
          if (!seen.has(product.id)) {
            seen.add(product.id);
            merged.push(product);
          }
        }
        return merged;
      })
    );
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }
}
