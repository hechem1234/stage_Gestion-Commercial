import { AfterViewInit, ChangeDetectorRef, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { typeCompte } from 'src/app/models/typeCompte.model';
import { AddOrUpdateTypeCompteComponent } from './add-or-update-type-compte/add-or-update-type-compte.component';
import { SelectionModel } from '@angular/cdk/collections';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { UntypedFormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Observable, map, shareReplay } from 'rxjs';
import { TableColumn } from 'src/@vex/interfaces/table-column.interface';
import { TitleService } from 'src/@vex/services/title.services';
import { TypeCompteService } from 'src/app/services/type-compte.service';

@Component({
  selector: 'vex-gestion-type-compte',
  templateUrl: './gestion-type-compte.component.html',
  styleUrls: ['./gestion-type-compte.component.scss']
})
export class GestionTypeCompteComponent implements AfterViewInit {
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  // Colonnes à afficher dans le tableau
  displayedColumns: string[] = ['checkbox', 'iDtype_compte', 'libelle', 'actions'];
  
  // Configuration des colonnes
  @Input()
  columns: TableColumn<typeCompte>[] = [
    { label: 'Sélection', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Type Compte', property: 'iDtype_compte', type: 'text', visible: true },
    { label: 'Libellé Type Compte', property: 'libelle', type: 'text', visible: true },
    { label: 'Actions', property: 'actions', type: 'button', visible: true }
  ];

  // Formulaire pour ajouter/modifier un type de compte
  compteForm: FormGroup;

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';

  isDesktop$: Observable<boolean>;
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<typeCompte> = new MatTableDataSource<typeCompte>();
  selection = new SelectionModel<typeCompte>(true, []);
  isMobile: boolean = false;
  isLoading: boolean = false;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private breakpointObserver: BreakpointObserver,
    private titleService: TitleService,
    private typeCompteService: TypeCompteService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    // Initialisation du formulaire
    this.compteForm = this.fb.group({
      iDtype_compte: [{ value: '', disabled: true }],
      libelle: ['', Validators.required]
    });

    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );
  }

  ngAfterViewInit() {
    // Configuration du paginator et du sort après l'initialisation de la vue
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.loadData();
  }

  ngOnInit() {
    this.titleService.setTitle('Liste Type Des Comptes');
  }

  loadData() {
    this.isLoading = true;
    this.typeCompteService.getAllTypesCompte().subscribe({
      next: (data) => {
        console.log('Données reçues:', data);
        this.dataSource.data = data;
        this.isLoading = false;
        this.cdRef.detectChanges();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des types de compte', err);
        this.isLoading = false;
      }
    });
  }

  fermer() {
    this.router.navigate(['']);
  }

  toggleColumnVisibility(column: TableColumn<typeCompte>, event: Event) {
    event.stopPropagation();
    event.stopImmediatePropagation();
    column.visible = !column.visible;
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource?.data.length ?? 0;
    return numSelected === numRows;
  }

  masterToggle() {
    if (this.dataSource) {
      this.isAllSelected() ?
        this.selection.clear() :
        this.dataSource.data.forEach(row => this.selection.select(row));
    }
  }

  trackByProperty<T>(index: number, column: TableColumn<T>) {
    return column.property;
  }

// Renommez la méthode pour correspondre au template HTML
addOrUpdateCompte(typeCompte?: typeCompte): void {
  const dialogRef = this.dialog.open(AddOrUpdateTypeCompteComponent, {
    width: '600px',
    data: { compte: typeCompte || null }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      if (result.iDtype_compte) {
        // Modification
        this.typeCompteService.updateTypeCompte(result).subscribe({
          next: () => this.loadData(),
          error: (err) => console.error('Erreur modification:', err)
        });
      } else {
        // Ajout - envoi uniquement le libellé
        this.typeCompteService.addTypeCompte(result.libelle).subscribe({
          next: () => this.loadData(),
          error: (err) => {
            console.error('Erreur ajout:', err);
            console.log('Détails de l\'erreur:', err.error);
          }
        });
      }
    }
  });
}

  // Supprimer un type de compte
  deleteTypeCompte(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce type de compte ?')) {
      this.typeCompteService.deleteTypeCompte(id).subscribe({
        next: () => {
          this.loadData();
          console.log('Suppression réussie');
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
        }
      });
    }
  }
  updateDisplayedColumns() {
  this.displayedColumns = this.columns
    .filter(column => column.visible)
    .map(column => column.property);
}
}
