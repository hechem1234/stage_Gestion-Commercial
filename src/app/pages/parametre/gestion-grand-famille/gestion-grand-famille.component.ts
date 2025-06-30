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
import { grand_famille } from 'src/app/models/grand-famille.model';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
@UntilDestroy()
@Component({
  selector: 'vex-gestion-grand-famille',
  templateUrl: './gestion-grand-famille.component.html',
  styleUrls: ['./gestion-grand-famille.component.scss'],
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

export class GestionGrandFamilleComponent  implements OnInit, AfterViewInit{
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  @ViewChild('addGrandFamilleDialog') addGrandFamilleDialogTemplate!: TemplateRef<any>;

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';

  @Input()
  columns: TableColumn<grand_famille>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code Famille', property: 'code_famille', type: 'text', visible: true, cssClasses: ['font-medium'] },
    { label: 'Désignation', property: 'designation', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'Photo', property: 'photo', type: 'text', visible: true },
    { label: 'Pub Web', property: 'pub_web', type: 'text', visible: true },
    { label: 'Date Modification', property: 'date_modification', type: 'text', visible: true },
    { label: 'Dernier Achat', property: 'dernier_achat', type: 'text', visible: true }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<grand_famille> | null;
  selection = new SelectionModel<grand_famille>(true, []);
  searchCtrl = new UntypedFormControl();
  labels = aioTableLabels;
  addGrandFamilleForm: FormGroup;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog, private router: Router, private fb: FormBuilder) {
    this.addGrandFamilleForm = this.fb.group({
      code_famille: [''],
      designation: [''],
      photo: [''],
      pub_web: [''],
      date_modification: [''],
      dernier_achat: ['']
    });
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

  deleteGrandFamilles(): void { }
  deleteGrandFamille(): void { }

  updateGrandFamille(row): void { }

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

  openAddGrandFamilleDialog(): void {
    const dialogRef = this.dialog.open(this.addGrandFamilleDialogTemplate, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Nouvelle grande famille:', result);
      }
    });
  }

  onNoClick(): void {
    this.dialog.closeAll();
  }
}

