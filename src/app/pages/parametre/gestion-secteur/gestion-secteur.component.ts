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
import { Secteur } from '../../../models/secteur.model';
import { SecteurService } from '../../../services/secteur.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';
import { MatSnackBar } from '@angular/material/snack-bar';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-secteur',
  templateUrl: './gestion-secteur.component.html',
  styleUrls: ['./gestion-secteur.component.scss'],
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
export class GestionSecteurComponent implements OnInit, AfterViewInit {

  @ViewChild('addSecteurDialog') addSecteurDialogTemplate!: TemplateRef<any>;

  layoutCtrl = new UntypedFormControl('fullwidth');
  isDesktop$: Observable<boolean>;

  @Input()
  columns: TableColumn<Secteur>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Secteur', property: 'code_secteur', type: 'text', visible: true, cssClasses: ['font-medium'] },
    { label: 'Libellé', property: 'libelle', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'Actions', property: 'actions', type: 'button', visible: true }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<Secteur> | null;
  selection = new SelectionModel<Secteur>(true, []);
  searchCtrl = new UntypedFormControl();
  labels = aioTableLabels;
  addSecteurForm: FormGroup;
  isLoading = false;
  editMode = false;
  currentSecteur: Secteur | null = null;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private fb: FormBuilder,
    private titleService: TitleService,
    private breakpointObserver: BreakpointObserver,
    private secteurService: SecteurService,
    private snackBar: MatSnackBar
  ) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );

    this.addSecteurForm = this.fb.group({
      code_secteur: ['', [Validators.maxLength(20)]], // Remove required validator for create
      libelle: ['', [Validators.required, Validators.maxLength(100)]]
    });
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.titleService.setTitle('Liste des secteurs');
    this.loadSecteurs();
    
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

  loadSecteurs(): void {
    this.isLoading = true;
    this.secteurService.getAllSecteurs().pipe(
      untilDestroyed(this)
    ).subscribe({
      next: (secteurs) => {
        this.dataSource!.data = secteurs;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des secteurs:', error);
        this.showError('Erreur lors du chargement des secteurs: ' + error);
        this.isLoading = false;
      }
    });
  }

  deleteSecteur(secteur?: Secteur): void {
    const secteurToDelete = secteur || this.selection.selected[0];
    
    if (!secteurToDelete || !secteurToDelete.code_secteur) {
      this.showError('Impossible de supprimer: code secteur manquant');
      return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer le secteur "${secteurToDelete.libelle}" (${secteurToDelete.code_secteur}) ?`)) {
      this.secteurService.deleteSecteur(secteurToDelete.code_secteur).pipe(
        untilDestroyed(this)
      ).subscribe({
        next: () => {
          this.showSuccess('Secteur supprimé avec succès');
          this.loadSecteurs();
          this.selection.clear();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.showError('Erreur lors de la suppression: ' + error);
        }
      });
    }
  }

  updateSecteur(row: Secteur): void {
    this.editMode = true;
    this.currentSecteur = row;
    this.addSecteurForm.patchValue({
      code_secteur: row.code_secteur,
      libelle: row.libelle
    });
    
    // Disable code_secteur field during edit since it's the identifier
    this.addSecteurForm.get('code_secteur')?.disable();
    
    this.openAddSecteurDialog();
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
    const numRows = this.dataSource?.data.length || 0;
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

  openAddSecteurDialog(): void {
    const dialogRef = this.dialog.open(this.addSecteurDialogTemplate, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.saveSecteur(result);
      }
      this.resetForm();
    });
  }

  saveSecteur(formData: any): void {
    if (this.addSecteurForm.invalid) {
      this.showError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Get raw value to include disabled fields (like code_secteur in edit mode)
    const formValue = this.addSecteurForm.getRawValue();
    
    // For create mode, don't send code_secteur if it's empty (let backend generate it)
    const secteurData: any = {
      libelle: formValue.libelle
    };
    
    // Only include code_secteur if we're in edit mode or if it has a value
    if (this.editMode || (formValue.code_secteur && formValue.code_secteur.trim())) {
      secteurData.code_secteur = formValue.code_secteur;
    }

    // Use the simplified save method - backend handles create vs update
    this.secteurService.saveSecteur(secteurData).pipe(
      untilDestroyed(this)
    ).subscribe({
      next: () => {
        const message = this.editMode ? 'Secteur modifié avec succès' : 'Secteur ajouté avec succès';
        this.showSuccess(message);
        this.loadSecteurs();
      },
      error: (error) => {
        console.error('Erreur lors de la sauvegarde:', error);
        const action = this.editMode ? 'modification' : 'création';
        this.showError(`Erreur lors de la ${action}: ` + error);
      }
    });
  }

  resetForm(): void {
    this.editMode = false;
    this.currentSecteur = null;
    this.addSecteurForm.reset();
    
    // Re-enable code_secteur field for new entries
    this.addSecteurForm.get('code_secteur')?.enable();
  }

  showSuccess(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  showError(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }

  onNoClick(): void {
    this.dialog.closeAll();
    this.resetForm();
  }
}