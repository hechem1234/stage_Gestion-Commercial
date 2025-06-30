import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionUniteComponent } from './gestion-unite.component';


const routes: Routes = [
  {
    path:'home',
    component:GestionUniteComponent,
    
  },
 
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionUniteRoutingModule { }
