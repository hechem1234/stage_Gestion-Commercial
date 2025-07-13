import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionFamilleArticleRoutingModule } from './gestion-famille-article-routing.module';
import { GestionFamilleArticleComponent } from './gestion-famille-article.component';
import { AddFamilleArticleComponent } from './add-famille-article/add-famille-article.component';

import { RouterLink } from '@angular/router';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { PageLayoutModule } from 'src/@vex/components/page-layout/page-layout.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { ToolbarModule } from "../../../../@vex/layout/toolbar/toolbar.module";
import { MatGridListModule } from '@angular/material/grid-list';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DATE_FORMATS, MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';




@NgModule({
  declarations: [
    GestionFamilleArticleComponent,
    AddFamilleArticleComponent
  ],
  imports: [
    CommonModule,
    GestionFamilleArticleRoutingModule,
   
        RouterLink,
        MatRadioModule,
        MatCheckboxModule,
        MatInputModule,
        MatFormFieldModule,
        MatIconModule,
        MatButtonModule,
        MatListModule,
        MatToolbarModule,
        MatIconModule,
        PageLayoutModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatMenuModule,
        MatTableModule,
        MatPaginatorModule,
        FormsModule,
        ToolbarModule,
        MatGridListModule,
        MatTabsModule,
        MatSelectModule,
        MatNativeDateModule, 
        MatDatepickerModule,
        MatCardModule
  ]
})
export class GestionFamilleArticleModule { }
