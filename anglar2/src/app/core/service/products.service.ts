import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { IProducts } from '../apiroot/Interface/http';
import { DEMO_PRODUCTS } from '../data/demo-catalog';

// ProductsService serves the bundled demo catalog (see core/data/demo-catalog.ts).
// Response shapes match the former API: { products } and { product }.
@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  allProducts(): Observable<{ products: IProducts[] }> {
    return of({ products: DEMO_PRODUCTS.map((product) => ({ ...product })) });
  }

  getDetails(id: string): Observable<{ product: IProducts }> {
    const product = DEMO_PRODUCTS.find((candidate) => candidate.id === id);
    return product
      ? of({ product: { ...product } })
      : throwError(() => new Error(`Product ${id} was not found in the demo catalog.`));
  }
}
