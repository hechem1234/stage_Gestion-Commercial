import { Component } from '@angular/core';

@Component({
  selector: 'vex-category-tabs',
  templateUrl: './category-tabs.component.html',
  styleUrls: ['./category-tabs.component.scss'],
  standalone:false
})
export class CategoryTabsComponent {
  categories = ['Popular', 'Ice Cream', 'Rice Bowl', 'Coffee', 'Snack', 'Dessert', 'Salad'];
  selectedCategory = 'Rice Bowl';

  selectCategory(category: string) {
    this.selectedCategory = category;
  }
}

