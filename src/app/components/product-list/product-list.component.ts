import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  priceRange = { min: 0, max: 0 };
  searchTerm = '';
  selectedCategory = '';
  maxPrice = 0;
  rating = 2.5;
  error: string | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    console.log('Инициализация компонента');
    
    this.productService.getCategories().subscribe({
      next: (categories) => {
        console.log('Получены категории:', categories);
        this.categories = categories;
      },
      error: (error) => {
        console.error('Ошибка при получении категорий:', error);
        this.error = 'Ошибка при загрузке категорий';
      }
    });

    this.productService.getPriceRange().subscribe({
      next: (range) => {
        console.log('Получен диапазон цен:', range);
        this.priceRange = range;
        this.maxPrice = range.max;
      },
      error: (error) => {
        console.error('Ошибка при получении диапазона цен:', error);
        this.error = 'Ошибка при загрузке диапазона цен';
      }
    });

    this.updateProducts();
  }

  updateProducts(): void {
    console.log('Обновление списка продуктов');
    this.productService.filterProducts(
      this.searchTerm,
      this.selectedCategory,
      this.maxPrice,
      this.rating
    ).subscribe({
      next: (products) => {
        console.log('Получены отфильтрованные продукты:', products);
        this.products = products;
        this.error = null;
      },
      error: (error) => {
        console.error('Ошибка при получении продуктов:', error);
        this.error = 'Ошибка при загрузке продуктов';
      }
    });
  }

  onSearchChange(): void {
    this.updateProducts();
  }

  onCategoryChange(): void {
    this.updateProducts();
  }

  onPriceChange(): void {
    this.updateProducts();
  }

  onRatingChange(): void {
    this.updateProducts();
  }
} 