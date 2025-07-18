import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionTransactionRoutingModule } from './gestion-transaction-routing.module';
import { GestionTransactionComponent } from './gestion-transaction.component';
import { AddOrUpdateComponent } from './add-or-update/add-or-update.component';


@NgModule({
  declarations: [
    GestionTransactionComponent,
    AddOrUpdateComponent
  ],
  imports: [
    CommonModule,
    GestionTransactionRoutingModule
  ]
})
export class GestionTransactionModule { }
