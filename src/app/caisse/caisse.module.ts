import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CaisseRoutingModule } from './caisse-routing.module';
import { ModeCaisseComponent } from './mode-caisse/mode-caisse.component';
import { CategoryTabsModule } from 'src/@vex/components/category-tabs/category-tabs.module';
import { MenuItemModule } from 'src/@vex/components/menu-item/menu-item.module';
import { OrderSummaryModule } from 'src/@vex/components/order-summary/order-summary.module';
import { PaymentMethodModule } from 'src/@vex/components/payment-method/payment-method.module';


@NgModule({
  declarations: [
    ModeCaisseComponent
  ],
  imports: [
    CommonModule,
    CaisseRoutingModule,
    CategoryTabsModule,
    MenuItemModule,
    OrderSummaryModule,
    PaymentMethodModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class CaisseModule { }
