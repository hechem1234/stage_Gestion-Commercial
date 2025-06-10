import { Component, Input } from '@angular/core';

@Component({
  selector: 'vex-order-summary',
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.scss'],
  standalone:false
})
export class OrderSummaryComponent {
  @Input() orders: any[] = [];
  subtotal = 27.18;
  discount = 5.00;
  tax = 1.99;
  total = 20.51;
}

