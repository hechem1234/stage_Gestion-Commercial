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
import { Observable, of, ReplaySubject } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';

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

  @ViewChild('addCodeArtEquiDialog') addCodeArtEquiDialogTemplate!: TemplateRef<any>;

  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  isDesktop$: Observable<boolean>;

  @Input()
  columns: TableColumn<code_art_equi>[] = [
    { label: 'Checkbox', property: 'checkbox', type: 'checkbox', visible: true },
    { label: 'ID', property: 'idcode_art_equi', type: 'text', visible: false, cssClasses: ['font-medium'] },
    { label: 'Référence Fournisseur', property: 'redf_frs', type: 'text', visible: true, cssClasses: ['text-secondary', 'font-medium'] },
    { label: 'Code Fournisseur', property: 'code_fornisseur', type: 'text', visible: true },
    { label: 'ID Article', property: 'id_article', type: 'text', visible: true }
  ];

  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<code_art_equi> | null;
  selection = new SelectionModel<code_art_equi>(true, []);
  searchCtrl = new UntypedFormControl();
  code_fournisseurs: string[] = [];
  labels = aioTableLabels;
  addCodeArtEquiForm: FormGroup;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private dialog: MatDialog, 
    private router: Router, 
    private fb: FormBuilder,
    private titleService: TitleService,
    private breakpointObserver: BreakpointObserver
  ) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(
      map(result => !result.matches),
      shareReplay()
    );
    
    this.addCodeArtEquiForm = this.fb.group({
      idcode_art_equi: [''],
      id_article: [''],
      code_fornisseur: [''],
      redf_frs: ['']
    });
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.titleService.setTitle('Liste Code Article Equi');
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

  deleteCodes(): void {}
  deleteCode(): void {}

  updateCode(row): void {}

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

  openAddCodeArtEquiDialog(): void {
    const dialogRef = this.dialog.open(this.addCodeArtEquiDialogTemplate, {
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Nouveau code article fournisseur:', result);
      }
    });
  }

  onNoClick(): void {
    this.dialog.closeAll();
  }
}