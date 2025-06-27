import { AfterViewInit, Component,Input, OnInit, TemplateRef, ViewChild } from '@angular/core';

import { Observable, of, ReplaySubject } from 'rxjs';

import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TableColumn } from '../../../../@vex/interfaces/table-column.interface';
import {  aioTableLabels } from '../../../../static-data/aio-table-data';
import { SelectionModel } from '@angular/cdk/collections';
import { fadeInUp400ms } from '../../../../@vex/animations/fade-in-up.animation';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormFieldDefaultOptions } from '@angular/material/form-field';
import { stagger40ms } from '../../../../@vex/animations/stagger.animation';
import { UntypedFormControl } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Client } from '../../../models/client.model';
import { Router } from '@angular/router';



@UntilDestroy()
@Component({
  selector: 'vex-gestion-client',
  templateUrl: './gestion-client.component.html',
  styleUrls: ['./gestion-client.component.scss'],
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
export class GestionClientComponent implements OnInit, AfterViewInit {

  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  filterFields = [
    { label: 'id_client', name: 'id_client' },
    { label: 'nom_article', name: 'nom_article' },
    { label: 'prenom', name: 'prenom' },
    { label: 'age', name: 'age' },
    { label: 'Secteur', name: 'secteur' },
    { label: 'devis', name: 'devis' },
    { label: 'Ville', name: 'ville' },
    { label: 'email', name: 'email' },
    { label: 'numero_telephone', name: 'numero_telephone' },
    { label: 'adresse', name: 'adresse' },
    { label: 'fax', name: 'fax' },
  ];
  

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';
 

  
  @Input()
  columns: TableColumn<Client>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    
    { label: 'Id_client', property: 'id_client', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'nom', property: 'nom', type: 'text', visible: true },
    { label: 'prenom', property: 'prenom', type: 'text', visible: true },
    
    { label: 'age', property: 'age', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'secteur', property: 'secteur', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'devis', property: 'devis', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'ville', property: 'ville', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'email', property: 'email', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'numero_telephone', property: 'numero_telephone', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'adresse', property: 'adresse', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'fax', property: 'fax', type: 'text', visible: false, cssClasses: ['text-secondary', 'font-medium'] },

  ];
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<Client> | null;
  selection = new SelectionModel<Client>(true, []);
  searchCtrl = new UntypedFormControl();

  labels = aioTableLabels;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog,private router:Router) {
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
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


 deleteCustomers():void{}
 deleteCustomer():void{}

updateCustomer(row):void{}

  fermer(){this.router.navigate(['/menu'])}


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
  print(option: string) {
    console.log("Option sélectionnée :", option);
    // Ajoute ici le traitement selon l'option choisie
  }
  masterToggle() {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  trackByProperty<T>(index: number, column: TableColumn<T>) {
    return column.property;
  }
  addclient():void{this.router.navigate(['pages/param-client/add-or-update-client'])
  }

}