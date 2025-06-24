import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DevisComponent } from './devis.component';
import { AddOrUpdateDevisComponent } from './add-or-update-devis/add-or-update-devis.component';

const routes: Routes = [
  {
    path:'home',
    component:DevisComponent,
    
  },
   {
    path:'add-or-update-devis',
    component:AddOrUpdateDevisComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DevisRoutingModule { }
