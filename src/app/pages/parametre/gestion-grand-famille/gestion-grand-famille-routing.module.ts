import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionGrandFamilleComponent } from './gestion-grand-famille.component';

const routes: Routes = [
      {
        path:'home',
        component:GestionGrandFamilleComponent,
        
      },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionGrandFamilleRoutingModule { }
