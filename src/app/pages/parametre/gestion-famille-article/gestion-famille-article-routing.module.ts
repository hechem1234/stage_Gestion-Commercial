import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionFamilleArticleModule } from './gestion-famille-article.module';
import { AddFamilleArticleComponent } from './add-famille-article/add-famille-article.component';
import { GestionFamilleArticleComponent } from './gestion-famille-article.component';

const routes: Routes = [
    {
      path:'home',
      component:GestionFamilleArticleComponent,
      
    },
     {
      path:'add-famille-article',
      component:AddFamilleArticleComponent,
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionFamilleArticleRoutingModule { }
