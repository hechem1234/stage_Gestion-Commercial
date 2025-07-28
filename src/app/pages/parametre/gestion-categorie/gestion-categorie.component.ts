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
import { Categorie } from '../../../models/categorie.model';
import { Router } from '@angular/router';
import { Observable, of, ReplaySubject } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';

import { FormBuilder, FormGroup } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';
import { CategorieService } from 'src/app/service/categorie.service';
@UntilDestroy()
@Component({
  selector: 'vex-gestion-categorie',
  templateUrl: './gestion-categorie.component.html',
  styleUrls: ['./gestion-categorie.component.scss'],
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
export class GestionCategorieComponent implements OnInit, AfterViewInit {

  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  @ViewChild('addCategorieDialog') addCategorieDialogTemplate!: TemplateRef<any>;

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';

  @Input()
  columns: TableColumn<Categorie>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Catégorie', property: 'categorie', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'Désignation', property: 'designation', type: 'text', visible: true, cssClasses: ['text-secondary'] },
    { label: 'Actions', property: 'actions', type: 'button', visible: true },
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<Categorie>;
  selection = new SelectionModel<Categorie>(true, []);
  searchCtrl = new UntypedFormControl();
  isDesktop$: Observable<boolean>;
  labels = aioTableLabels;
  addCategorieForm: FormGroup;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog, private router: Router, private fb: FormBuilder, private titleService: TitleService, private breakpointObserver: BreakpointObserver, private categorieService: CategorieService) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(
      map(result => !result.matches),
      shareReplay());
    this.addCategorieForm = this.fb.group({
      categorie: [''],
      designation: ['']
    });
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
    this.loadCategories();

    this.titleService.setTitle('Liste Catégorie');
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

  openAddCategorieDialog(): void {
    const dialogRef = this.dialog.open(this.addCategorieDialogTemplate, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.saveCategorie();
      }
      this.resetForm();
    });
  }
  editMode = false;
  currentCategorie: Categorie | null = null;

  saveCategorie(): void {
    if (this.addCategorieForm.invalid) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const formValue = this.addCategorieForm.getRawValue();

    const data: Categorie = {
      categorie: formValue.categorie,
      designation: formValue.designation
    };

    if (this.editMode && this.currentCategorie) {
      this.categorieService.AddOrUpdate(data).pipe(
        untilDestroyed(this)
      ).subscribe(() => {
        this.loadCategories();
        this.editMode = false;
      });
    } else {
      this.categorieService.AddOrUpdate(data).pipe(
        untilDestroyed(this)
      ).subscribe(() => this.loadCategories());
    }
  }



  loadCategories(): void {
    this.categorieService.listerCategories().pipe(
      untilDestroyed(this)
    ).subscribe({
      next: (categories) => {
        this.dataSource = new MatTableDataSource(categories);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des catégories', err);
      }
    });
  }
  updateCategorie(row: Categorie): void {
    this.editMode = true;
    this.currentCategorie = row;
    this.addCategorieForm.patchValue({
      categorie: row.categorie,
      designation: row.designation
    });

    // Optionally disable `categorie` field if it's a key
    this.addCategorieForm.get('categorie')?.disable();

    this.openAddCategorieDialog();
  }
  deleteCategorie(categorie: Categorie): void {
    if (confirm(`Supprimer la catégorie "${categorie.designation}" ?`)) {
      this.categorieService.supprimerCategorie(categorie.categorie).pipe(
        untilDestroyed(this)
      ).subscribe(() => {
        this.loadCategories();
        this.selection.clear();
      });
    }
  }

  deleteCategories(): void {
    this.selection.selected.forEach(cat => this.deleteCategorie(cat));
  }
  resetForm(): void {
    this.editMode = false;
    this.currentCategorie = null;
    this.addCategorieForm.reset();
    this.addCategorieForm.get('categorie')?.enable();
  }

  onNoClick(): void {
    this.dialog.closeAll();
    this.resetForm();
  }

}


