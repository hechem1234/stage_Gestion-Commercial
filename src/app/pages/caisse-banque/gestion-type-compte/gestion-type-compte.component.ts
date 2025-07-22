import { ChangeDetectorRef, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { typeCompte } from 'src/app/models/typeCompte.model';
import { AddOrUpdateTypeCompteComponent } from './add-or-update-type-compte/add-or-update-type-compte.component';
import { SelectionModel } from '@angular/cdk/collections';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { UntypedFormControl } from '@angular/forms';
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
export class GestionTypeCompteComponent {
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';

  @Input()
 columns: TableColumn<typeCompte>[] = [
    { label: 'Sélection', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Type Compte', property: 'iDtype_compte', type: 'text', visible: true }, // 'i' minuscule
    { label: 'Libellé Type Compte', property: 'libelle', type: 'text', visible: true },
];
  isDesktop$: Observable<boolean>;
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<typeCompte> | null = null;
  selection = new SelectionModel<typeCompte>(true, []);
  isMobile: boolean = false;

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private breakpointObserver: BreakpointObserver,
    private titleService: TitleService,
    private typeCompteService: TypeCompteService,
        private cdRef: ChangeDetectorRef // Ajoutez cette ligne

  ) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );
  }

  ngOnInit() {
    this.titleService.setTitle('Liste Type Des Comptes');
    this.loadData();
  }
loadData() {
    this.typeCompteService.getAllTypesCompte().subscribe({
        next: (data) => {
            console.log('Données reçues:', data);
            this.dataSource = new MatTableDataSource(data);
            this.dataSource.paginator = this.paginator;
            this.dataSource.sort = this.sort;
            this.cdRef.detectChanges(); // Ajoutez cette ligne
        },
        error: (err) => {
            console.error('Erreur lors du chargement des types de compte', err);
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

  addOrUpdateCompte(codeCompte: any): void {
    const dialogRef = this.dialog.open(AddOrUpdateTypeCompteComponent, {
      data: {
        compte: null
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Compte enregistré ou modifié :', result);
        this.loadData(); // Rafraîchir la liste après ajout ou modification
      }
    });
  }
}
