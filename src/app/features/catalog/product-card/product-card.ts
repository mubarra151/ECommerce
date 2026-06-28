import { Component, Input, ChangeDetectionStrategy, signal  } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  @Input() product: any;
  isWishlisted =  signal(false);  // Angular signal — more performant than plain boolean

   toggleWishlist() {
    this.isWishlisted.update(v => !v);
  }
}