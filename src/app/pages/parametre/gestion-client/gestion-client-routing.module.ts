import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrUpdateClientComponent } from './add-or-update-client/add-or-update-client.component';
import { GestionClientComponent } from './gestion-client.component';

const routes: Routes = [
  {
    path:'home',
    component:GestionClientComponent,
    
  },
   {
    path:'add-or-update-client',
    component:AddOrUpdateClientComponent,
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionClientRoutingModule { }
