import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionTvaComponent } from './gestion-tva.component';
import { AddTvaComponent } from './add-tva/add-tva.component';

const routes: Routes = [
  {
    path:'home',
    component:GestionTvaComponent,
    
  },
   {
    path:'add-tva',
    component:AddTvaComponent,
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionTvaRoutingModule { }
