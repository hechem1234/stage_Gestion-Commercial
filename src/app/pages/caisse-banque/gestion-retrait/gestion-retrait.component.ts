import { Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { retrait } from 'src/app/models/retrait.model';
import { AddOrUpdateComponent } from './add-or-update/add-or-update.component';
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

@Component({
  selector: 'vex-gestion-retrait',
  templateUrl: './gestion-retrait.component.html',
  styleUrls: ['./gestion-retrait.component.scss']
})
export class GestionRetraitComponent {
  @ViewChild('printDialog') printDialog!: TemplateRef<any>;


  layoutCtrl = new UntypedFormControl('fullwidth');
  dialogRef: any;
  selectedPrintOption: string = 'simple';



  @Input()

  columns: TableColumn<retrait>[] = [
    { label: 'Sélection', property: 'checkbox', type: 'checkbox', visible: true },

    { label: 'Code Type Retrait', property: 'IDtype_Retrait ', type: 'text', visible: true },
    { label: 'Libellé Type Retrait', property: 'libelle ', type: 'text', visible: true },

  ];
  isDesktop$: Observable<boolean>;
  pageSize = 10;
  pageSizeOptions: number[] = [5, 10, 20, 50];
  dataSource: MatTableDataSource<retrait> | null;
  selection = new SelectionModel<retrait>(true, []);
  isMobile: boolean = false;



  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private dialog: MatDialog, private router: Router, private breakpointObserver: BreakpointObserver, private titleService: TitleService) {
    this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
      .pipe(
        map(result => !result.matches),
        shareReplay()
      );
  }

  get visibleColumns() {
    return this.columns.filter(column => column.visible).map(column => column.property);
  }

  ngOnInit() {
    this.titleService.setTitle('Liste Retrait');
  }
  fermer() { this.router.navigate(['']) }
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

  addOrUpdateRetrait(codeRetrait: any): void {
    const dialogRef = this.dialog.open(AddOrUpdateComponent, {
      data: {
        Retrait: null
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Retrait enregistré ou modifié :', result);
        // Rafraîchir la liste si nécessaire
      }
    });
  }
}
