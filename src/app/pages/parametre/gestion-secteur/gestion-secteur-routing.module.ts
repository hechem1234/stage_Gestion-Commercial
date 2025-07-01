import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionSecteurModule } from './gestion-secteur.module';
import { GestionSecteurComponent } from './gestion-secteur.component';

const routes: Routes = [
        {
          path:'home',
          component:GestionSecteurComponent,
          
        },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionSecteurRoutingModule { }
