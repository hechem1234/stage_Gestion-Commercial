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
import { code_art_equi } from '../../../models/code_art_equi.model';
import { Router } from '@angular/router';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-code-art-equi',
  templateUrl: './gestion-code-art-equi.component.html',
  styleUrls: ['./gestion-code-art-equi.component.scss'],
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
export class GestionCodeArtEquiComponent implements OnInit, AfterViewInit {
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  
  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';

  @Input()
  columns: TableColumn<code_art_equi>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'ID', property: 'idcode_art_equi', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'Référence Fournisseur', property: 'redf_frs', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'Code Fournisseur', property: 'code_fornisseur', type: 'text', visible: false },
    { label: 'ID Article', property: 'id_article', type: 'text', visible: false }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<code_art_equi> | null;
  selection = new SelectionModel<code_art_equi>(true, []);
  searchCtrl = new UntypedFormControl();

  labels = aioTableLabels;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog, private router: Router) {}

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    
    this.searchCtrl.valueChanges.pipe(
      untilDestroyed(this)
    ).subscribe(value => this.dataSource.filter = value);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  openPrintDialog() {
    this.dialogRef = this.dialog.open(this.printDialog);
  }

  deleteCodes(): void {}
  deleteCode(): void {}

  updateCode(row): void {}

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

  addCode(): void {
    this.router.navigate(['/pages/param-code-art-equi/add-code-art-equi']);
  }
}