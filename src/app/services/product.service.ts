import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map, tap } from 'rxjs';
import { Product } from '../models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://dummyjson.com/products?limit=50';
  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  private loadProducts(): void {
    console.log('Загрузка продуктов...');
    this.http.get<{ products: Product[] }>(this.apiUrl)
      .pipe(
        tap(response => console.log('Получен ответ от API:', response)),
        map(response => response.products)
      )
      .subscribe({
        next: (products) => {
          console.log('Продукты загружены:', products);
          this.productsSubject.next(products);
        },
        error: (error) => console.error('Ошибка при загрузке продуктов:', error)
      });
  }

  getCategories(): Observable<string[]> {
    return this.products$.pipe(
      map(products => {
        const categories = [...new Set(products.map(product => product.category))];
        console.log('Категории:', categories);
        return categories;
      })
    );
  }

  getPriceRange(): Observable<{ min: number; max: number }> {
    return this.products$.pipe(
      map(products => {
        const range = {
          min: Math.min(...products.map(p => p.price)),
          max: Math.max(...products.map(p => p.price))
        };
        console.log('Диапазон цен:', range);
        return range;
      })
    );
  }

  filterProducts(
    searchTerm: string,
    category: string,
    maxPrice: number,
    rating: number
  ): Observable<Product[]> {
    return this.products$.pipe(
      map(products => {
        const filtered = products.filter(product => {
          const matchesSearch = !searchTerm || product.title.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesCategory = !category || product.category === category;
          const matchesPrice = !maxPrice || product.price <= maxPrice;
          const matchesRating = !rating || product.rating <= rating;
          return matchesSearch && matchesCategory && matchesPrice && matchesRating;
        });
        console.log('Отфильтрованные продукты:', filtered);
        return filtered;
      })
    );
  }
} 