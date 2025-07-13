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
import { fournisseur } from 'src/app/models/fournisseur.model';
import { Router } from '@angular/router';
import { TitleService } from 'src/@vex/services/title.services';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-fournisseur',
  templateUrl: './gestion-fournisseur.component.html',
  styleUrls: ['./gestion-fournisseur.component.scss'],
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
export class GestionFournisseurComponent implements OnInit, AfterViewInit {
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  
  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'list';
  isDesktop$: Observable<boolean>;

  @Input()
  columns: TableColumn<fournisseur>[] = [
   { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Fournisseur', property: 'code_fournisseur', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'Raison Sociale', property: 'raison_sociale', type: 'text', visible:false },
    { label: 'Adresse', property: 'adresse', type: 'text', visible: false },
    { label: 'Code Postal', property: 'code_postale', type: 'text', visible: false },
    { label: 'Téléphone 1', property: 'tel1', type: 'text', visible: false},
    { label: 'Email', property: 'email', type: 'text', visible: true },
    { label: 'Fax', property: 'fax', type: 'text', visible: false },
    { label: 'Bloqué', property: 'bloque', type: 'text', visible: false },
    { label: 'Plafond Crédit', property: 'plafon_credit', type: 'text', visible: false },
    { label: 'Famille', property: 'famille', type: 'text', visible: true },
    { label: 'CIF', property: 'cif', type: 'text', visible: false },
    { label: 'Assujetti', property: 'assujeti', type: 'text', visible: false },
    { label: 'Timbre', property: 'timbre', type: 'text', visible: false },
    { label: 'Exonoré', property: 'exonore', type: 'text', visible: false },
    { label: 'RIB', property: 'rib', type: 'text', visible: false },
    { label: 'Banque', property: 'banque', type: 'text', visible: false },
    { label: 'GSM 1', property: 'gsm1', type: 'text', visible: false },
    { label: 'Téléphone 2', property: 'tel2', type: 'text', visible: false },
    { label: 'GSM 2', property: 'gsm2', type: 'text', visible: false },
    { label: 'Solde', property: 'sold', type: 'text', visible: false },
    { label: 'Taux Remise', property: 'taux_remise', type: 'text', visible: false },
    { label: 'Responsable', property: 'responsable', type: 'text', visible: false },
    { label: 'Logo Client', property: 'loGOCLIENt', type: 'text', visible: false },
    { label: 'Nb Jours', property: 'nbjours', type: 'text', visible: false },
    { label: 'Avance', property: 'avance', type: 'text', visible: false },
    { label: 'Pays', property: 'pays', type: 'text', visible: false },
    { label: 'Chiffre Affaire', property: 'chif_affair', type: 'text', visible: false },
    { label: 'Observations', property: 'obser_cl', type: 'text', visible: false },
    { label: 'Zone', property: 'zone', type: 'text', visible: false },
    { label: 'A Contacté', property: 'acontacte', type: 'text', visible: false },
    { label: 'Encours', property: 'encours', type: 'text', visible: false },
    { label: 'Règlement Non Échu', property: 'reg_non_echu', type: 'text', visible: false },
    { label: 'Impayé', property: 'impaier', type: 'text', visible: false },
    { label: 'Code Région', property: 'code_reg', type: 'text', visible: false },
    { label: 'Ville', property: 'ville', type: 'text', visible: true },
    { label: 'Solde Départ', property: 'solde_depart', type: 'text', visible: false },
    { label: 'Consommation', property: 'consommation', type: 'text', visible: false },
    { label: 'FODEC', property: 'fodec', type: 'text', visible: false },
    { label: 'Code Famille', property: 'code_famille', type: 'text', visible: false },
    { label: 'RC Fournisseur', property: 'rc_frs', type: 'text', visible: false },
    { label: 'Mon Code', property: 'mon_code', type: 'text', visible: false },
    { label: 'Mode Livraison', property: 'mode_livraison', type: 'text', visible: false },
    { label: 'Domiciliation Banque', property: 'domicillation_banque', type: 'text', visible: false },
    { label: 'Catégorie', property: 'categorie', type: 'text', visible: false },
    { label: 'Code Dépôt', property: 'code_depot', type: 'text', visible: false },
    { label: 'Étranger', property: 'etrange', type: 'text', visible: false },
    { label: 'Taxe 2', property: 'taxe_2', type: 'text', visible: false },
    { label: 'Retenu Source', property: 'retenu_source', type: 'text', visible: false },
    { label: 'Devise', property: 'devise', type: 'text', visible: false },
    { label: 'Marge', property: 'marge', type: 'text', visible: false },
    { label: 'Marge Min', property: 'marge_min', type: 'text', visible: false },
    { label: 'Divers', property: 'divers', type: 'text', visible: false },
    { label: 'Remise Vente', property: 'remise_vente', type: 'text', visible: false },
    { label: 'Type Tiers', property: 'type_tiers', type: 'text', visible: false },
    { label: 'Pas de Suivi Reliquat', property: 'pas_de_suivi_reliquat', type: 'text', visible: false },
    { label: 'Date Création', property: 'date_creation', type: 'text', visible: false },
    { label: 'Mode Calcul PV', property: 'mode_calcul_prix_vente', type: 'text', visible: false },
    { label: 'Calcul PV Sur', property: 'calcul_prix_vente_sur', type: 'text', visible: false },
    { label: 'Actions', property: 'actions', type: 'button', visible: false }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<fournisseur> | null;
  selection = new SelectionModel<fournisseur>(true, []);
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

 

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.titleService.setTitle('Liste Fournisseur');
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

  deleteFournisseurs(): void {
    console.log('Suppression des fournisseurs sélectionnés:', this.selection.selected);
  }

  deleteFournisseur(fournisseur: fournisseur): void {
    console.log('Suppression du fournisseur:', fournisseur);
  }

  updateFournisseur(row: fournisseur): void {
    this.router.navigate(['pages/param-fournisseur/edit', row.code_fournisseur]);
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

  addFournisseur(): void {
    this.router.navigate(['/pages/param-fournisseur/add-fournisseur']);
  }
}