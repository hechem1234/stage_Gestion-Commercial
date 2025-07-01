import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionFournisseurComponent } from './gestion-fournisseur.component';
import { AddFournisseurComponent } from './add-fournisseur/add-fournisseur.component';

const routes: Routes = [
    {
      path:'home',
      component:GestionFournisseurComponent,
      
    },
     {
      path:'add-fournisseur',
      component:AddFournisseurComponent,
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionFournisseurRoutingModule { }
