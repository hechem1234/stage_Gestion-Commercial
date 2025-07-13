import { AfterViewInit, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Observable, of, ReplaySubject } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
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
import { Client } from '../../../models/client.model';
import { Router } from '@angular/router';
import { TitleService } from 'src/@vex/services/title.services';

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
  
  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';
  
  @Input()
  columns: TableColumn<Client>[] = [
  { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    
    { label: 'Code', property: 'code', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'Nom', property: 'nom', type: 'text', visible: true },
    { label: 'MF', property: 'Mf', type: 'text', visible: true },
    { label: 'Famille', property: 'famile', type: 'text', visible: true },
    { label: 'Dépôt', property: 'depot', type: 'text', visible: false },
    { label: 'Zone', property: 'zone', type: 'text', visible: false },
    { label: 'Type', property: 'type', type: 'text', visible: false },
    { label: 'Catégorie', property: 'catégorie', type: 'text', visible: false },
    { label: 'Téléphone 1', property: 'tél1', type: 'text', visible: false },
    { label: 'Téléphone 2', property: 'tél2', type: 'text', visible: false },
    { label: 'Email 1', property: 'email1', type: 'text', visible: false },
    { label: 'Email 2', property: 'email2', type: 'text', visible: false },
    { label: 'Fax', property: 'fax', type: 'text', visible: false },
    { label: 'Adresse', property: 'adresse', type: 'text', visible: false },
    { label: 'Secteur', property: 'secteur', type: 'text', visible: false },
    { label: 'Code postal', property: 'cp', type: 'text', visible: false },
    { label: 'Ville', property: 'ville', type: 'text', visible: false },
    { label: 'GSM 1', property: 'GSM1', type: 'text', visible: false },
    { label: 'GSM 2', property: 'GSM2', type: 'text', visible: false },
    { label: 'Responsable', property: 'Resp', type: 'text', visible: false },
    { label: 'À contacter', property: 'à_contacter', type: 'text', visible: false },
    { label: 'Dépot', property: 'dépot', type: 'text', visible: false },
    { label: 'Représentant', property: 'représentant', type: 'text', visible: false },
    { label: 'Expédition', property: 'expedition', type: 'text', visible: false },
    { label: 'RIB Compte', property: 'rib_compte', type: 'text', visible: false },
    { label: 'Autorisation N°', property: 'autorisation_N', type: 'text', visible: false },
    { label: 'Date fin', property: 'date_fin', type: 'text', visible: false },
    { label: 'BCN', property: 'BCN', type: 'text', visible: false },
    { label: 'Tarif', property: 'tarif', type: 'text', visible: false },
    { label: 'Remise', property: 'remis', type: 'text', visible: false },
    { label: 'Majoration', property: 'majoration', type: 'text', visible: false },
    { label: 'Plafond crédit', property: 'plaf_crédit', type: 'text', visible: false },
    { label: 'Marge', property: 'marge', type: 'text', visible: false },
    { label: 'Mode règlement', property: 'mod_reg', type: 'text', visible: false },
    { label: 'Banque', property: 'banque', type: 'text', visible: false },
    { label: 'RIB', property: 'rib', type: 'text', visible: false },
    { label: 'Ville R', property: 'ville_r', type: 'text', visible: false },
    { label: 'Adresse R', property: 'adresse_r', type: 'text', visible: false },
    { label: 'Nb jours', property: 'nb_jour', type: 'text', visible: false },
    { label: 'Observation', property: 'observation', type: 'text', visible: false }
  ];

  isDesktop$: Observable<boolean>;
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<Client> | null;
  selection = new SelectionModel<Client>(true, []);
  searchCtrl = new UntypedFormControl();

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private breakpointObserver: BreakpointObserver,
    private titleService: TitleService
  ) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  getData() {
    return of(aioTableData.map(client => new Client(client)));
  }

  deleteSelected() {}

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.titleService.setTitle('Liste Client');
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
      console.log('Impression : Liste clients');
    }
  }

  openPrintDialog() {
    this.dialogRef = this.dialog.open(this.printDialog);
  }

  print(option: string) {
    console.log("Option sélectionnée :", option);
  }

  deleteCustomers(): void {}
  deleteCustomer(): void {}

  updateCustomer(row): void {}

  fermer() { this.router.navigate(['']) }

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

  addclient(): void {
    this.router.navigate(['pages/param-client/add-or-update-client'])
  }
}