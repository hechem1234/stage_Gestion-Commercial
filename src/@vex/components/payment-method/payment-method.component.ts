import { Component } from '@angular/core';

@Component({
  selector: 'vex-payment-method',
  templateUrl: './payment-method.component.html',
  styleUrls: ['./payment-method.component.scss'],
  standalone:false
})
export class PaymentMethodComponent {
  selectPaymentMethod(method: string) {
    // Handle payment method selection here
  }
}

