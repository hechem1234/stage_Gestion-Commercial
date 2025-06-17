import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionArticleComponent } from './gestion-article.component';
import { AddOrUpdateArticleComponent } from './add-or-update-article/add-or-update-article.component';

const routes: Routes = [
  {
    path:'home',
    component:GestionArticleComponent,
    
  },
   {
    path:'add-or-update-article',
    component:AddOrUpdateArticleComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionArticleRoutingModule { }
