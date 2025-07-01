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
import { mode_reglement } from '../../../models/mode_reglement.model';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';

@UntilDestroy()
@Component({
  selector: 'vex-gestion-mode-reglement',
  templateUrl: './gestion-mode-reglement.component.html',
  styleUrls: ['./gestion-mode-reglement.component.scss'],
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
export class GestionModeReglementComponent implements OnInit, AfterViewInit {

  @ViewChild('printDialog') printDialog!: TemplateRef<any>;
  @ViewChild('addModeReglementDialog') addModeReglementDialogTemplate!: TemplateRef<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';

  @Input()
  columns: TableColumn<mode_reglement>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'Code', property: 'code_reg', type: 'text', visible: true, cssClasses: ['font-medium'] },
    { label: 'Désignation', property: 'designation', type: 'text', visible: true },
    { label: 'Ordre', property: 'ordre', type: 'text', visible: true },
    { label: 'Réduction', property: 'rediction', type: 'text', visible: true },
    { label: 'Compte', property: 'C_compte', type: 'text', visible: true },
    { label: 'Plafond', property: 'Plafond', type: 'text', visible: true },
    { label: 'Code Comptable', property: 'CODE_comptable', type: 'text', visible: true },
    { label: 'Code Compte Achat', property: 'CODe_compte_achat', type: 'text', visible: true },
    { label: 'À échéance', property: 'a_echeance', type: 'text', visible: true }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<mode_reglement>;
  selection = new SelectionModel<mode_reglement>(true, []);
  searchCtrl = new UntypedFormControl();

  addModeReglementForm: FormGroup;

  constructor(private dialog: MatDialog, private router: Router, private fb: FormBuilder) {
    this.addModeReglementForm = this.fb.group({
      code_reg: [''],
      designation: [''],
      ordre: [''],
      rediction: [''],
      C_compte: [''],
      Plafond: [''],
      CODE_comptable: [''],
      CODe_compte_achat: [''],
      a_echeance: ['']
    });
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
  
    
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  deleteModeReglement(row): void {
  }

  updateModeReglement(row): void {

  }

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

  openAddModeReglementDialog(): void {
    const dialogRef = this.dialog.open(this.addModeReglementDialogTemplate, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
  
        console.log('Nouveau mode de règlement:',result );
      }
    });
  }

  onNoClick(): void {
    this.dialog.closeAll();
  }
}