import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionCategorieComponent } from './gestion-categorie.component';
import { AddCategorieComponent } from './add-categorie/add-categorie.component';

const routes: Routes = [
  {
    path:'home',
    component:GestionCategorieComponent,
    
  },
   {
    path:'add-categorie',
    component:AddCategorieComponent,
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionCategorieRoutingModule { }
