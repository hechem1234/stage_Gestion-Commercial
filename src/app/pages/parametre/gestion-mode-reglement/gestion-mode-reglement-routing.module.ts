import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionModeReglementComponent } from './gestion-mode-reglement.component';

const routes: Routes = [
        {
          path:'home',
          component:GestionModeReglementComponent,
          
        },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionModeReglementRoutingModule { }
