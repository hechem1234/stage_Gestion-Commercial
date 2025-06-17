import { AfterViewInit, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Observable, of, ReplaySubject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TableColumn } from '../../../../@vex/interfaces/table-column.interface';
import { aioTableData, aioTableLabels } from '../../../../static-data/aio-table-data';
import { SelectionModel } from '@angular/cdk/collections';
import { fadeInUp400ms } from '../../../../@vex/animations/fade-in-up.animation';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormFieldDefaultOptions } from '@angular/material/form-field';
import { stagger40ms } from '../../../../@vex/animations/stagger.animation';
import { UntypedFormControl } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { article } from './interfaces/article.model';
import { Router } from '@angular/router';


@UntilDestroy()
@Component({
  selector: 'vex-aio-table',
  templateUrl: 'gestion-article.component.html',
  styleUrls: ['gestion-article.component.scss'],
  animations: [
    fadeInUp400ms,
    stagger40ms
  ],
  providers: [
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: {
        appearance: 'fill'
      } as MatFormFieldDefaultOptions
    }
  ]
})
export class GestionArticleComponent implements OnInit, AfterViewInit {

  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  filterFields = [
    { label: 'Code', name: 'code' },
    { label: 'Famille', name: 'famille' },
    { label: 'Ref.Frs', name: 'Ref.Frs' },
    { label: 'Marque', name: 'marque' },
    { label: 'Catégorie', name: 'categorie' },
    { label: 'Ville', name: 'ville' },
    { label: 'Secteur', name: 'secteur' },
  ];
  

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';
 

  
  @Input()
  columns: TableColumn<article>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    
    { label: 'Id_Article', property: 'id_article', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'nom_atricle', property: 'nom_article', type: 'text', visible: true },
    { label: 'unite', property: 'unite', type: 'text', visible: true },
    
    { label: 'tva', property: 'tva', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'marque', property: 'marque', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'famille_article', property: 'famille_article', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'categorie', property: 'categorie', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },

  ];
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<article> | null;
  selection = new SelectionModel<article>(true, []);
  searchCtrl = new UntypedFormControl();

  labels = aioTableLabels;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog,private router:Router) {
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

 
  getData() {
    return of(aioTableData.map(customer => new article(article)));
  }
  deleteSelected(){ }
  ngOnInit() {
  
    this.dataSource = new MatTableDataSource();

    
    this.searchCtrl.valueChanges.pipe(
      untilDestroyed(this)
    ).subscribe(value => this.onFilterChange(value));
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  onPrintOptionChange(value: string) {
    if (value === 'listClients') {
      // Logique pour imprimer la liste des clients
      console.log('Impression : Liste clients');
    }
  }
  openPrintDialog() {
    this.dialogRef = this.dialog.open(this.printDialog);
  }

  print(option: string) {
    console.log("Option sélectionnée :", option);
    // Ajoute ici le traitement selon l'option choisie
  }
 deleteCustomers():void{}
 deleteCustomer():void{}

updateCustomer(row):void{}

  fermer(){}


  onFilterChange(value: string) {
    if (!this.dataSource) {
      return;
    }
    value = value.trim();
    value = value.toLowerCase();
    this.dataSource.filter = value;
  }

  toggleColumnVisibility(column, event) {
    event.stopPropagation();
    event.stopImmediatePropagation();
    column.visible = !column.visible;
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  trackByProperty<T>(index: number, column: TableColumn<T>) {
    return column.property;
  }
  addarticle():void{this.router.navigate(['pages/param-article/add-or-update-article'])
  }

}