import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  categories = [
    { name: 'Electronics', icon: 'bi-laptop', color: '#667eea', count: 120, hovered: false },
    { name: 'Clothing', icon: 'bi-bag', color: '#764ba2', count: 340, hovered: false },
    { name: 'Footwear', icon: 'bi-boot', color: '#f093fb', count: 89, hovered: false },
    { name: 'Accessories', icon: 'bi-watch', color: '#4facfe', count: 210, hovered: false },
  ];

  featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 59.99, originalPrice: 89.99, pictureUrl: 'https://placehold.co/300x300?text=Headphones', productBrand: 'Sony', isNew: true, discount: 33 },
    { id: 2, name: 'Running Shoes', price: 79.99, originalPrice: 99.99, pictureUrl: 'https://placehold.co/300x300?text=Shoes', productBrand: 'Nike', isNew: false, discount: 20 },
    { id: 3, name: 'Smart Watch', price: 129.99, originalPrice: 159.99, pictureUrl: 'https://placehold.co/300x300?text=Watch', productBrand: 'Samsung', isNew: true, discount: 19 },
    { id: 4, name: 'Leather Bag', price: 49.99, originalPrice: 69.99, pictureUrl: 'https://placehold.co/300x300?text=Bag', productBrand: 'Zara', isNew: false, discount: 29 },
  ];
}