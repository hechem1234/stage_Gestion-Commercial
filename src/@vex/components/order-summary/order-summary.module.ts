import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderSummaryComponent } from './order-summary.component';



@NgModule({
  declarations: [OrderSummaryComponent],
  imports: [
    CommonModule,
  ],  exports: [OrderSummaryComponent],
})
export class OrderSummaryModule { }
