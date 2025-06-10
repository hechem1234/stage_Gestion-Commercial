import { Component, Input } from '@angular/core';

@Component({
  selector: 'vex-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.scss'],
  standalone:false
})
export class MenuItemComponent {
  @Input() item: any;

  addToBilling(item: any) {
    // Add item to billing logic here
  }
}

