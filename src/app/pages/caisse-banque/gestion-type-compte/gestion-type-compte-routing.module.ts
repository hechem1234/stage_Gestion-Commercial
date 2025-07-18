import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionTypeCompteComponent } from './gestion-type-compte.component';

const routes: Routes = [
  {
    path: 'home',
    component:GestionTypeCompteComponent
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionTypeCompteRoutingModule { }
