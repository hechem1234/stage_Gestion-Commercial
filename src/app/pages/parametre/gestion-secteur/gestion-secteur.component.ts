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
import { secteur } from '../../../models/secteur.model';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';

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
  columns: TableColumn<secteur>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Secteur', property: 'code_secteur', type: 'text', visible: true, cssClasses: ['font-medium'] },
    { label: 'Libellé', property: 'libelle', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<secteur> | null;
  selection = new SelectionModel<secteur>(true, []);
  searchCtrl = new UntypedFormControl();
  labels = aioTableLabels;
  addSecteurForm: FormGroup;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private fb: FormBuilder,
    private titleService: TitleService,
    private breakpointObserver: BreakpointObserver
  ) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );

    this.addSecteurForm = this.fb.group({
      code_secteur: [''],
      libelle: ['']
    });
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.titleService.setTitle('Liste des secteurs');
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

  deleteSecteur(): void { }

  updateSecteur(row): void { }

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
        console.log('Nouveau secteur:', result);
        const newSecteur = new secteur(result);
        if (this.dataSource) {
          const data = this.dataSource.data;
          data.push(newSecteur);
          this.dataSource.data = data;
        }
      }
    });
  }

  onNoClick(): void {
    this.dialog.closeAll();
  }
}