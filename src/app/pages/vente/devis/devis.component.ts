
import { AfterViewInit, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Observable, of, ReplaySubject } from 'rxjs';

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
import { devis } from './interfaces/devis.model';
import { Router } from '@angular/router';
@UntilDestroy()
@Component({
  selector: 'vex-devis',
  templateUrl: './devis.component.html',
  styleUrls: ['./devis.component.scss'],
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

export class DevisComponent implements OnInit, AfterViewInit  {

  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
filterFields = [
  { label: 'Numéro Devis', name: 'num_devis' },
  { label: 'Date', name: 'date' },
  { label: 'Code Client', name: 'code_client' },
  { label: 'Montant TTC', name: 'TTC' },
  { label: 'Nom', name: 'nom' },
  { label: 'Utilisateur', name: 'utilisateur' },
  { label: 'Montant HT', name: 'THT' },
  { label: 'Montant TVA', name: 'TTVA' },
  { label: 'TR', name: 'TR' },
  { label: 'Assujettie', name: 'ASSUJETIE' },

  { label: 'Total Net HT', name: 'tNetHT' },
  { label: 'Code Dépôt', name: 'Code_dépot' },
  { label: 'Nom Passagé', name: 'Nompassagé' },
  { label: 'Saisie Par', name: 'saisie_par' },
  { label: 'Adresse', name: 'adresse' },
  { label: 'Montant Fodec', name: 'MT_fodec' },
  { label: 'Autre Numéro', name: 'autre_num' },
  { label: 'Accepté', name: 'accepté' },
  { label: 'Mode Paiement', name: 'Mode_payement' },
  { label: 'Validité', name: 'validiter' },
  { label: 'Code Pers', name: 'CODe_per' },
  { label: 'Total Carton', name: 't_cart' },
  { label: 'Total Poids', name: 't_Poids' },
  { label: 'Observation', name: 'observation' },
  { label: 'Représentant', name: 'Réprésentant' },
  { label: 'Livraison', name: 'livraison' },
  { label: 'Code Projet', name: 'CODe_projet' },
  { label: 'Remise Globale', name: 'REmise_globale' },
  { label: 'Validé', name: 'VALIDER' },
  { label: 'Note', name: 'note' },
  { label: 'Unité Pêche', name: 'unité_pêche' },
  { label: 'Téléphone', name: 'tel' },
  { label: 'Email', name: 'Email' },
  { label: 'Matricule Fiscale', name: 'MF' },
  { label: 'Transféré', name: 'Transféré' },
  { label: 'Numéro BL', name: 'Num_BL' },
  { label: 'Date BL', name: 'date_bl' },
  { label: 'Montant Timbre', name: 'mt_timbre' },
  { label: 'Livré', name: 'livré' },
  { label: 'État Pièce', name: 'code_etat_piece' },
  { label: 'Modifié Par', name: 'Modifier_par' },
  { label: 'Date Modification', name: 'DATe_modification' },
  { label: 'Type', name: 'type' },
  { label: 'Dernier Transfert', name: 'dernier_transfere' },
  { label: 'Heure Modification', name: 'heure_modification' },
  { label: 'Droit Consommation', name: 'mt_droit_cons' },
];


  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';
 

  
  @Input()
columns: TableColumn<devis>[] = [
  { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },

  { label: 'Numéro Devis', property: 'num_devis', type: 'text', visible: true },
  { label: 'Date', property: 'date', type: 'text', visible: true },
  { label: 'Code Client', property: 'code_client', type: 'text', visible: true },
  { label: 'Nom', property: 'nom', type: 'text', visible: true },
  { label: 'Utilisateur', property: 'utilisateur', type: 'text', visible: false },
  { label: 'TTC', property: 'TTC', type: 'text', visible: true },
  { label: 'THT', property: 'THT', type: 'text', visible: false },
  { label: 'TTVA', property: 'TTVA', type: 'text', visible: false },
  { label: 'TR', property: 'TR', type: 'text', visible: false },
  { label: 'ASSUJETIE', property: 'ASSUJETIE', type: 'text', visible: false },
  
  { label: 'Total Net HT', property: 'tNetHT', type: 'text', visible: false },
  { label: 'Code Dépôt', property: 'Code_dépot', type: 'text', visible: false },
  { label: 'Nom Passagé', property: 'Nompassagé', type: 'text', visible: false },
  { label: 'Saisie Par', property: 'saisie_par', type: 'text', visible: false },
  { label: 'Adresse', property: 'adresse', type: 'text', visible: false },
  { label: 'Fodec', property: 'MT_fodec', type: 'text', visible: false },
  { label: 'Autre Num', property: 'autre_num', type: 'text', visible: false },
  { label: 'Accepté', property: 'accepté', type: 'text', visible: false },
  { label: 'Mode Paiement', property: 'Mode_payement', type: 'text', visible: false },
  { label: 'Validité', property: 'validiter', type: 'text', visible: false },
  { label: 'Code Pers', property: 'CODe_per', type: 'text', visible: false },
  { label: 'T. Carton', property: 't_cart', type: 'text', visible: false },
  { label: 'T. Poids', property: 't_Poids', type: 'text', visible: false },
  { label: 'Observation', property: 'observation', type: 'text', visible: false },
  { label: 'Représentant', property: 'Réprésentant', type: 'text', visible: false },
  { label: 'Livraison', property: 'livraison', type: 'text', visible: false },
  { label: 'Code Projet', property: 'CODe_projet', type: 'text', visible: false },
  { label: 'Remise Globale', property: 'REmise_globale', type: 'text', visible: false },
  { label: 'Validé', property: 'VALIDER', type: 'text', visible: false },
  { label: 'Note', property: 'note', type: 'text', visible: false },
  { label: 'Unité Pêche', property: 'unité_pêche', type: 'text', visible: false },
  { label: 'Téléphone', property: 'tel', type: 'text', visible: false },
  { label: 'Email', property: 'Email', type: 'text', visible: false },
  { label: 'MF', property: 'MF', type: 'text', visible: false },
  { label: 'Transféré', property: 'Transféré', type: 'text', visible: false },
  { label: 'Num BL', property: 'Num_BL', type: 'text', visible: false },
  { label: 'Date BL', property: 'date_bl', type: 'text', visible: false },
  { label: 'Timbre', property: 'mt_timbre', type: 'text', visible: false },
  { label: 'Livré', property: 'livré', type: 'text', visible: false },
  { label: 'État Pièce', property: 'code_etat_piece', type: 'text', visible: false },
  { label: 'Modifié Par', property: 'Modifier_par', type: 'text', visible: false },
  { label: 'Date Modif', property: 'DATe_modification', type: 'text', visible: false },
  { label: 'Type', property: 'type', type: 'text', visible: false },
  { label: 'Dernier Transfert', property: 'dernier_transfere', type: 'text', visible: false },
  { label: 'Heure Modif', property: 'heure_modification', type: 'text', visible: false },
  { label: 'Droit Cons.', property: 'mt_droit_cons', type: 'text', visible: false }
];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<devis> | null;
  selection = new SelectionModel<devis>(true, []);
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
  adddevis():void{this.router.navigate(['pages/vente-devis/add-or-update-devis'])
  }

}