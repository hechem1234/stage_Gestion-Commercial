import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionCodeArtEquiComponent } from './gestion-code-art-equi.component';


const routes: Routes = [    {
      path:'home',
      component:GestionCodeArtEquiComponent,
      
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionCodeArtEquiRoutingModule { }
