import { Component, Input } from '@angular/core';
import { Product } from '../../Models/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ProductCard',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: Product;

getStars(rating: any): number[] { 
  // console.log('Raw rating value:', rating); 

  let numRating = parseInt(rating, 10); 
  if (isNaN(numRating) || numRating < 0) {
    // console.warn('Invalid rating, defaulting to 0'); 
    numRating = 0;
  }
  
  numRating = Math.floor(numRating);
  // console.log('Processed rating:', numRating); 

  return Array(numRating).fill(0);
}
  
}
