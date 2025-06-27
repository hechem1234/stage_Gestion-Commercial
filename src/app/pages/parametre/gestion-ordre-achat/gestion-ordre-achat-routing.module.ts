import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionOrdreAchatComponent } from './gestion-ordre-achat.component';
import { AddOrdreAchatComponent } from './add-ordre-achat/add-ordre-achat.component';

const routes: Routes = [
    {
      path:'home',
      component:GestionOrdreAchatComponent,
      
    },
     {
      path:'add-ordre-achat',
      component:AddOrdreAchatComponent,
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionOrdreAchatRoutingModule { }
