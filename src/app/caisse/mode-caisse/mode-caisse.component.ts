import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'vex-mode-caisse',
  templateUrl: './mode-caisse.component.html',
  styleUrls: ['./mode-caisse.component.scss']
})
export class ModeCaisseComponent implements OnInit {
  menuItems = [
    { label: 'Miso Ramen', price: 7.09, image: 'assets/img/ramen.jpg' },
    { label: 'Waffle', price: 7.09, image: 'assets/img/waffle.jpg' },
    { label: 'Mocha Ice Cream', price: 7.09, image: 'assets/img/ice-cream.jpg' }
  ];
  
  orders = [
    { label: 'Miso Ramen', quantity: 2, price: 7.09 },
    { label: 'Waffle', quantity: 2, price: 7.09 },
    { label: 'Mocha Ice Cream', quantity: 2, price: 7.09 }
  ];

  constructor() {}

  ngOnInit(): void {}
}
