import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrUpdateCompteComponent } from './add-or-update-compte/add-or-update-compte.component';
import { GestionCompteComponent } from './gestion-compte.component';

const routes: Routes = [
  {
    path: 'home',
    component: GestionCompteComponent
  },
  {
    path: 'ajouter-modifier',
    component: AddOrUpdateCompteComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionCompteRoutingModule { }
