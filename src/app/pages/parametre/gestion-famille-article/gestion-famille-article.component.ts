import { AfterViewInit, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { TableColumn } from '../../../../@vex/interfaces/table-column.interface';
import { aioTableLabels } from '../../../../static-data/aio-table-data';
import { SelectionModel } from '@angular/cdk/collections';
import { fadeInUp400ms } from '../../../../@vex/animations/fade-in-up.animation';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormFieldDefaultOptions } from '@angular/material/form-field';
import { stagger40ms } from '../../../../@vex/animations/stagger.animation';
import { UntypedFormControl } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { famille_article } from 'src/app/models/famille-article.model';
import { Router } from '@angular/router';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-famille-article',
  templateUrl: './gestion-famille-article.component.html',
  styleUrls: ['./gestion-famille-article.component.scss'],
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
export class GestionFamilleArticleComponent implements OnInit, AfterViewInit {

  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  
  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'list';

  @Input()
  columns: TableColumn<famille_article>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Famille', property: 'code_famille', type: 'text', visible: true, cssClasses: ['font-medium'] },
    { label: 'Désignation', property: 'designation', type: 'text', visible: true },
    { label: 'ID', property: 'id', type: 'text', visible: false },
    { label: 'Marge', property: 'marge', type: 'text', visible: true },
    { label: 'Avec FODEC', property: 'avec_fodec', type: 'text', visible: true },
    { label: 'Taux TVA', property: 'taux_tva', type: 'text', visible: true },
    { label: 'Ordre', property: 'ordre', type: 'text', visible: true },
    { label: 'Code Fournisseur', property: 'code_fournisseur', type: 'text', visible: true },
    { label: 'Aff. Equi', property: 'aff_equi', type: 'text', visible: false },
    { label: 'Code Article', property: 'cod_art', type: 'text', visible: false },
    { label: 'MP', property: 'mp', type: 'text', visible: false },
    { label: 'PF', property: 'pf', type: 'text', visible: false },
    { label: 'Code GFamille', property: 'code_gfamile', type: 'text', visible: false },
    { label: 'Pub Web', property: 'pub_web', type: 'text', visible: false },
    { label: 'Marge Min', property: 'marge_min', type: 'text', visible: true },
    { label: 'Num Ordre', property: 'num_ordre', type: 'text', visible: false },
    { label: 'Date Modification', property: 'date_modification', type: 'text', visible: false },
    { label: 'Date Création', property: 'date_creation', type: 'text', visible: true },
    { label: 'Taux Remise', property: 'taux_remis', type: 'text', visible: true },
    { label: 'Date Début Stat Vente', property: 'date_debut_stat_vente', type: 'text', visible: false },
    { label: 'Date Fin Stat Vente', property: 'date_fin_stat_vente', type: 'text', visible: false },
    { label: 'Nb Jours Qte Min', property: 'nb_jours_qte_min', type: 'text', visible: false },
    { label: 'Nb Jours Qte Max', property: 'nb_jours_qte_max', type: 'text', visible: false },
    { label: 'Aff Valeur Stock', property: 'aff_valeur_stock', type: 'text', visible: false },
    { label: 'Dernier Achat', property: 'dernier_achat', type: 'text', visible: false },
    { label: 'Etage', property: 'etage', type: 'text', visible: false },
    { label: 'Rayon', property: 'rayon', type: 'text', visible: false },
    { label: 'Casier', property: 'casier', type: 'text', visible: false },
    { label: 'Actions', property: 'actions', type: 'button', visible: true }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<famille_article> | null;
  selection = new SelectionModel<famille_article>(true, []);
  searchCtrl = new UntypedFormControl();

  labels = aioTableLabels;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog, private router: Router) {
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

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
    // Implémentez la logique d'impression ici
  }

  deleteFamillesArticle(): void {
    console.log('Suppression des familles sélectionnées:', this.selection.selected);
  }

  deleteFamilleArticle(famille: famille_article): void {
    console.log('Suppression de la famille:', famille);
  }

  updateFamilleArticle(row: famille_article): void {
    this.router.navigate(['pages/param-famille-article/edit', row.id]);
  }

  fermer() {
    this.router.navigate(['/menu']);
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

  addFamilleArticle(): void {
    this.router.navigate(['/pages/param-famille-article/add-famille-article']);
  }
}