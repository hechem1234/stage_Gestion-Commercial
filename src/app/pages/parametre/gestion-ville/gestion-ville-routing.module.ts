import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionVilleComponent } from './gestion-ville.component';

const routes: Routes = [      {
        path:'home',
        component:GestionVilleComponent,
        
      },];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionVilleRoutingModule { }
