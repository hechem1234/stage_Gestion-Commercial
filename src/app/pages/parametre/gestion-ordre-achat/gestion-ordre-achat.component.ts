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
import { ordre_achat } from 'src/app/models/ordre-achat.model';
import { Router } from '@angular/router';
import { TitleService } from 'src/@vex/services/title.services';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-ordre-achat',
  templateUrl: './gestion-ordre-achat.component.html',
  styleUrls: ['./gestion-ordre-achat.component.scss'],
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
export class GestionOrdreAchatComponent implements OnInit, AfterViewInit {
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  
  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'list';
  isDesktop$: Observable<boolean>;

  @Input()
  columns: TableColumn<ordre_achat>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'N° Ordre', property: 'num_order', type: 'text', visible: true, cssClasses: ['font-medium'] },
    { label: 'Des_Article', property: 'des_art', type: 'text', visible: true, cssClasses: ['text-secondary'] },
    { label: 'Raison sociale', property: 'raison_sociale', type: 'text', visible: false},
    { label: 'Quantité', property: 'quantitee', type: 'text', visible: true},
    { label: 'Prix Achat HT', property: 'prix_achat_ht', type: 'text', visible: false },
    { label: 'Prix Vente HT', property: 'prix_vente_ht', type: 'text', visible: false},
    { label: 'Date', property: 'date', type: 'text', visible: false },
    { label: 'Annee', property: 'annee', type: 'text', visible:false },
    { label: 'Depot', property: 'depot', type: 'text', visible: false },
    { label: 'Remise', property: 'remise', type: 'text', visible: false },
    { label: 'Marge', property: 'marge', type: 'text', visible: false },
    { label: 'Qté Initiale', property: 'qte_iniciale', type: 'text', visible: false },
    { label: 'Prix Achat Devise', property: 'prix_achat_devise', type: 'text', visible: false },
    { label: 'Revient', property: 'revient', type: 'text', visible: false },
    { label: 'Date Péremption', property: 'date_peremption', type: 'text', visible: false },
    { label: 'Prix Vente OA', property: 'prix_vente_ordre_achat', type: 'text', visible: false },
    { label: 'Prix Achat SR', property: 'prix_achat_sans_remis', type: 'text', visible: false },
    { label: 'Coeff. Vente', property: 'coefficient_vente', type: 'text', visible: false }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<ordre_achat> | null;
  selection = new SelectionModel<ordre_achat>(true, []);
  searchCtrl = new UntypedFormControl();

  labels = aioTableLabels;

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
    return of(aioTableData.map(ordre => new ordre_achat(ordre)));
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.titleService.setTitle('Liste Ordre Achat');
    this.searchCtrl.valueChanges.pipe(
      untilDestroyed(this)
    ).subscribe(value => this.onFilterChange(value));
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  onFilterChange(value: string) {
    if (!this.dataSource) {
      return;
    }
    value = value.trim();
    value = value.toLowerCase();
    this.dataSource.filter = value;
  }

  openPrintDialog() {
    this.dialogRef = this.dialog.open(this.printDialog);
  }

  print(option: string) {
    console.log("Option d'impression sélectionnée :", option);
  }

  deleteOrdresAchat(): void {
    console.log('Suppression des ordres sélectionnés:', this.selection.selected);
  }

  deleteOrdreAchat(ordre: ordre_achat): void {
    console.log('Suppression de l\'ordre:', ordre);
  }

  updateOrdreAchat(row: ordre_achat): void {
    this.router.navigate(['pages/param-ordre-achat/edit', row.idordre_achat]);
  }

  fermer() {
    this.router.navigate(['']);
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

  addOrdreAchat(): void {
    this.router.navigate(['pages/param-ordre-achat/add-ordre-achat/']);
  }
}