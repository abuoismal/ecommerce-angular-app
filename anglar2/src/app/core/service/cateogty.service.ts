import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IProducts } from '../apiroot/Interface/http';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '../data/demo-catalog';

// CateogtyService serves demo categories/products from the bundled catalog.
// Response shapes match the former API: { categories } and { products }.
@Injectable({
  providedIn: 'root'
})
export class CateogtyService {
  getAllCategory(): Observable<{ categories: string[] }> {
    return of({ categories: [...DEMO_CATEGORIES] });
  }

  getSpecificCategory(typeCategory: string): Observable<{ products: IProducts[] }> {
    return of({
      products: DEMO_PRODUCTS
        .filter((product) => product.category === typeCategory)
        .map((product) => ({ ...product })),
    });
  }
}
