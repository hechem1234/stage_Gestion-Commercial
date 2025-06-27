import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionUniteComponent } from './gestion-unite.component';
import { AddUniteComponent } from './add-unite/add-unite.component';

const routes: Routes = [
  {
    path:'home',
    component:GestionUniteComponent,
    
  },
   {
    path:'add-unite',
    component:AddUniteComponent,
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionUniteRoutingModule { }
