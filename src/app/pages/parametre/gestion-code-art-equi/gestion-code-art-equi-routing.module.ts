import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionCodeArtEquiComponent } from './gestion-code-art-equi.component';
import { AddCodeArtEquiComponent } from './add-code-art-equi/add-code-art-equi.component';

const routes: Routes = [    {
      path:'home',
      component:GestionCodeArtEquiComponent,
      
    },
     {
      path:'add-code-art-equi',
      component:AddCodeArtEquiComponent,
    }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionCodeArtEquiRoutingModule { }
