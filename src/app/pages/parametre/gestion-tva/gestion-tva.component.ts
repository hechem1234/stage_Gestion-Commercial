import { AfterViewInit, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { SelectionModel } from '@angular/cdk/collections';
import { UntypedFormControl } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

import { fadeInUp400ms } from '../../../../@vex/animations/fade-in-up.animation';
import { stagger40ms } from '../../../../@vex/animations/stagger.animation';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormFieldDefaultOptions } from '@angular/material/form-field';

import { tva } from '../../../models/tva.model';
import { TvaService } from 'src/app/service/tva.service';
import { Router } from '@angular/router';
import { TitleService } from 'src/@vex/services/title.services';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-tva',
  templateUrl: './gestion-tva.component.html',
  styleUrls: ['./gestion-tva.component.scss'],
  animations: [fadeInUp400ms, stagger40ms],
  providers: [
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'fill' } as MatFormFieldDefaultOptions
    }
  ]
})
export class GestionTvaComponent implements OnInit, AfterViewInit {
  @ViewChild('addTvaDialog') addTvaDialogTemplate!: TemplateRef<any>;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  layoutCtrl = new UntypedFormControl('fullwidth');
  isDesktop$: Observable<boolean>;

  // Colonnes réellement affichées par la table
  displayedColumns: string[] = ['checkbox', 'taux_TVA', 'actions'];

  // Pour le menu "filter columns" (si tu veux la même feature que Catégorie)
  columnToggles = [
    { label: 'Checkbox', property: 'checkbox', visible: true },
    { label: 'Taux TVA', property: 'taux_TVA', visible: true },
    { label: 'Actions', property: 'actions', visible: true }
  ];

  dataSourceTva = new MatTableDataSource<tva>([]);
  selection = new SelectionModel<tva>(true, []);
  searchCtrl = new UntypedFormControl();

  addTvaForm: FormGroup;

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];

  editMode = false;
  currentTva: tva | null = null;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private fb: FormBuilder,
    private titleService: TitleService,
    private breakpointObserver: BreakpointObserver,
    private tvaService: TvaService
  ) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(map(result => !result.matches), shareReplay());

    // IMPORTANT : mêmes noms que dans les objets reçus/renvoyés : taux_TVA, id
    this.addTvaForm = this.fb.group({
      taux_TVA: [null, [Validators.required]],
      id: [true, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.titleService.setTitle('Liste des TVA');
    this.loadTvaList();

    this.searchCtrl.valueChanges
      .pipe(untilDestroyed(this))
      .subscribe(value => this.onFilterChange(value));
  }

  ngAfterViewInit(): void {
    this.dataSourceTva.paginator = this.paginator;
    this.dataSourceTva.sort = this.sort;
  }

  // ------------------ DATA ------------------

  loadTvaList(): void {
    this.tvaService.listerTvas().subscribe((data) => {
      this.dataSourceTva.data = data
      this.dataSourceTva.paginator = this.paginator;
      this.dataSourceTva.sort = this.sort;
    })
  }

  // ------------------ TABLE ------------------

  onFilterChange(value: string): void {
    value = (value || '').trim().toLowerCase();
    this.dataSourceTva.filter = value;
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSourceTva?.data.length || 0;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSourceTva.data.forEach(row => this.selection.select(row));
  }

  toggleColumnVisibility(column, event): void {
    event.stopPropagation();
    event.stopImmediatePropagation();
    column.visible = !column.visible;

    this.displayedColumns = this.columnToggles
      .filter(c => c.visible)
      .map(c => c.property);
  }

  // ------------------ CRUD ------------------

  openAddTvaDialog(): void {
    this.editMode = false;
    this.currentTva = null;
    this.addTvaForm.reset({ taux_TVA: null, id: true });

    const dialogRef = this.dialog.open(this.addTvaDialogTemplate, { width: '600px' });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: tva = { taux_TVA: +result.taux_TVA, id: result.id };
        this.tvaService.ajouterOuModifierTva(payload)
          .pipe(untilDestroyed(this))
          .subscribe(success => {
            if (success) this.loadTvaList();
          });
      }
    });
  }

  updateTva(row: tva): void {
    this.editMode = true;
    this.currentTva = row;
    this.addTvaForm.patchValue({
      taux_TVA: row.taux_TVA,
      id: row.id
    });

    const dialogRef = this.dialog.open(this.addTvaDialogTemplate, { width: '600px' });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: tva = { taux_TVA: +result.taux_TVA, id: result.id };
        this.tvaService.ajouterOuModifierTva(payload)
          .pipe(untilDestroyed(this))
          .subscribe(success => {
            if (success) this.loadTvaList();
          });
      }
    });
  }

  deleteTvaRow(row: tva): void {
    if (!confirm(`Supprimer la TVA ${row.taux_TVA} ?`)) return;

    this.tvaService.supprimerTva(row.taux_TVA)
      .pipe(untilDestroyed(this))
      .subscribe(success => {
        if (success) this.loadTvaList();
      });
  }

  deleteTva(): void {
    const selected = this.selection.selected;
    if (!selected.length) return;

    selected.forEach(item => {
      this.tvaService.supprimerTva(item.taux_TVA)
        .pipe(untilDestroyed(this))
        .subscribe(() => this.loadTvaList());
    });

    this.selection.clear();
  }

  onNoClick(): void {
    this.dialog.closeAll();
    this.editMode = false;
    this.currentTva = null;
    this.addTvaForm.reset({ taux_TVA: null, id: true });
  }

  // ------------------ NAV ------------------

  fermer(): void {
    this.router.navigate(['']);
  }
}
