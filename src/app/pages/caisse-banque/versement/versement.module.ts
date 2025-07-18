import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VersementRoutingModule } from './versement-routing.module';
import { AddOrUpdateComponent } from './add-or-update/add-or-update.component';
import { VersementComponent } from './versement.component';


@NgModule({
  declarations: [
    AddOrUpdateComponent,
    VersementComponent
  ],
  imports: [
    CommonModule,
    VersementRoutingModule
  ]
})
export class VersementModule { }
