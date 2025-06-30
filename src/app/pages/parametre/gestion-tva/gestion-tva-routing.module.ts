import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionTvaComponent } from './gestion-tva.component';


const routes: Routes = [
  {
    path:'home',
    component:GestionTvaComponent,
    
  },

];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionTvaRoutingModule { }
