import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionRetraitComponent } from './gestion-retrait.component';

const routes: Routes = [
  {
    path: 'home',
    component: GestionRetraitComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RetraitRoutingModule { }
