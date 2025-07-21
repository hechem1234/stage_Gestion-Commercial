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
import { article } from '../../../models/article.model';
import { Router } from '@angular/router';
import { TitleService } from 'src/@vex/services/title.services';
import { ArticleService } from 'src/app/service/article.service';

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


  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';



  @Input()
  columns: TableColumn<article>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },

    { label: 'Famille', property: 'famille', type: 'text', visible: true },
    { label: 'Référence', property: 'réference', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'Type', property: 'type', type: 'text', visible: false },
    { label: 'Marque', property: 'marque', type: 'text', visible: false },
    { label: 'Désignation', property: 'désignation', type: 'text', visible: true },
    { label: 'Catégorie', property: 'catégorie', type: 'text', visible: false },
    { label: 'TVA', property: 'tva', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'Fabriquant', property: 'fabriquant', type: 'text', visible: false },
    { label: 'Fournisseur', property: 'fournisseur', type: 'text', visible: false },
    { label: 'Réf fournisseur', property: 'ref_frs', type: 'text', visible: false },
    { label: 'Casier', property: 'casier', type: 'text', visible: false },
    { label: 'Unité', property: 'unité', type: 'text', visible: false },
    { label: 'Code douane', property: 'code_douane', type: 'text', visible: false },
    { label: 'CAB fabriquant', property: 'càb_fabriquant', type: 'text', visible: false },
    { label: 'CAB interne', property: 'càb_interne', type: 'text', visible: false },

    { label: 'N° ordre', property: 'N_ordre', type: 'text', visible: false },
    { label: 'PA devise', property: 'pa_devise', type: 'text', visible: false },
    { label: 'Coef achat', property: 'coef_achat', type: 'text', visible: false },
    { label: 'Coef vente', property: 'coef_vente', type: 'text', visible: false },
    { label: 'PA unité', property: 'pa_unité', type: 'text', visible: false },
    { label: 'Unité achat', property: 'unité_achat', type: 'text', visible: false },
    { label: 'Coefficient', property: 'coefficient', type: 'text', visible: false },
    { label: 'PA brut', property: 'pa_brut', type: 'text', visible: false },
    { label: 'Remise 1', property: 'rem1', type: 'text', visible: false },
    { label: 'Remise 2', property: 'rem2', type: 'text', visible: false },

    { label: 'FODEC', property: 'fodec', type: 'text', visible: false },
    { label: 'Dcons', property: 'dcons', type: 'text', visible: false },
    { label: 'PA net HT', property: 'panetht', type: 'text', visible: false },
    { label: 'PA net TTC', property: 'panetttc', type: 'text', visible: false },
    { label: 'PAMP', property: 'pamp', type: 'text', visible: false },
    { label: 'Calcul sur', property: 'calc_sur', type: 'text', visible: false },
    { label: 'Marge', property: 'marge', type: 'text', visible: false },
    { label: 'PV HT', property: 'pvhit', type: 'text', visible: false },
    { label: 'PV TTC', property: 'pvttc', type: 'text', visible: false },
    { label: 'Prix public', property: 'prix_public', type: 'text', visible: false },
    { label: 'Marge min', property: 'marge_min', type: 'text', visible: false },
    { label: 'PV HT min', property: 'pvht_min', type: 'text', visible: false },
    { label: 'PV TTC min', property: 'pvttc_min', type: 'text', visible: false },

    { label: 'Remise vente', property: 'rem_vente', type: 'text', visible: false },
    { label: 'Remise max', property: 'rem_max', type: 'text', visible: false },
    { label: 'Qté promo', property: 'qté_promo', type: 'text', visible: false },
    { label: 'Remise promo', property: 'rem_promo', type: 'text', visible: false },
    { label: 'PV HT promo', property: 'pvht_promo', type: 'text', visible: false },

    { label: 'Qté stock max', property: 'qté_stock_max', type: 'text', visible: false },
    { label: 'Qté stock min', property: 'qté_stock_min', type: 'text', visible: false },
    { label: 'Qté emballage vente', property: 'qté_embalage_vente', type: 'text', visible: false },
    { label: 'Qté emballage achat', property: 'qté_embalage_achat', type: 'text', visible: false },
    { label: 'Complément de prix', property: 'complément_de_prix', type: 'text', visible: false },
    { label: 'Colisage', property: 'colisage', type: 'text', visible: false },
    { label: 'Unité par colis', property: 'unité_par_colis', type: 'text', visible: false },
    { label: 'Poids unitaire', property: 'poids_unitaire', type: 'text', visible: false },
    { label: 'Date péremption', property: 'date_péromption', type: 'text', visible: false },
    { label: 'Rayon', property: 'rayon', type: 'text', visible: false },
    { label: 'Étage', property: 'etage', type: 'text', visible: false },
    { label: 'Description', property: 'description', type: 'text', visible: false },
    { label: 'Qté stock', property: 'qté_stock', type: 'text', visible: false },
    { label: 'Inventaire', property: 'inventaire', type: 'text', visible: false },
    { label: 'Reliquat', property: 'reliquat', type: 'text', visible: false },
    { label: 'Encours', property: 'encours', type: 'text', visible: false },
    { label: 'Point bonus', property: 'point_bonus', type: 'text', visible: false },
    { label: 'Commission', property: 'commision', type: 'text', visible: false }
  ];
  isDesktop$: Observable<boolean>;
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<article>;
  selection = new SelectionModel<article>(true, []);
  searchCtrl = new UntypedFormControl();
  isMobile: boolean = false;



  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog, private router: Router, private breakpointObserver: BreakpointObserver, private titleService: TitleService, private articleService: ArticleService) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );

  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }


  // getData() {
  //   return of(aioTableData.map(customer => new article(article)));
  // }
  deleteSelected() { }
  ngOnInit() {

    this.articleService.listerArticles().subscribe({
      next: (articles) => {
        this.dataSource = new MatTableDataSource(articles);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des articles :', error);
      }
    });
    this.titleService.setTitle('Liste Article');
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
  deleteCustomers(): void { }
  deleteCustomer(): void { }

  updatearticle(row): void { }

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
  addarticle(): void {
    this.router.navigate(['pages/param-article/add-or-update-article'])
  }

}