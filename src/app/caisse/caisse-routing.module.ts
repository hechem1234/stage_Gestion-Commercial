import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModeCaisseComponent } from './mode-caisse/mode-caisse.component';

const routes: Routes = [
  {
    path:'',
    component:ModeCaisseComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CaisseRoutingModule { }
