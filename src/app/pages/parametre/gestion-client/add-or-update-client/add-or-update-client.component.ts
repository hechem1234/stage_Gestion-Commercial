import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { TitleService } from 'src/@vex/services/title.services';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { Observable,  } from 'rxjs';


@Component({
  selector: 'vex-add-or-update-client',
  templateUrl: './add-or-update-client.component.html',
  styleUrls: ['./add-or-update-client.component.scss']
})
export class AddOrUpdateClientComponent {
  
    isDesktop$: Observable<boolean>;
  mainForm!: FormGroup;
  showSummary = false;

  familles: string[] = ['test1', 'test2'];
  types: string[] = ['test2', 'test1'];
  tarifs: string[] = ['test1', 'test2'];
  modesReglement: string[] = ['test1', 'test2'];
  banques: string[] = ['test1', 'test2'];
  depots: string[] = ['test1', 'test2'];
  ribComptes: string[] = ['test1', 'test2'];
    chips = [
    { key: 'complément', label: 'Complément' },
    { key: 'contacts', label: 'Contacts' },
    { key: 'juridique', label: 'Juridique' },
    { key: 'remis', label: 'Remis & Tarif' },
    { key: 'observation', label: 'Observation' }
  ];

  selectedChip = 'complément';

  constructor(private fb: FormBuilder, private router: Router,private titleService: TitleService,private breakpointObserver: BreakpointObserver,) {
    this.mainForm = this.fb.group({
      code: [''],
      nom: [''],
      Mf: [''],
      famile: [''],
      type: [''],
      catégorie: [''],
      tél1: [null],
      tél2: [null],
      fax: [null],
      adresse: [''],
      secteur: [''],
      cp: [''],
      ville: [''],
      GSM1: [''],
      GSM2: [''],
      email1: [''],
      email2: [''],
      Resp: [''],
      à_contacter: [''],
      dépot: [''],
      représentant: [''],
      expedition: [''],
      rib_compte: [''],
      autorisation_N: [null],
      date_fin: [null],
      BCN: [null],
      tarif: [null],
      remis: [null],
      majoration: [null],
      plaf_crédit: [null],
      marge: [null],
      mod_reg: [''],
      banque: [''],
      rib: [''],
      ville_r: [''],
      adresse_r: [''],
      nb_jour: [null],
      observation: [''],
      depot: [''],
      zone: ['']

    });
        this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
          .pipe(
            map(result => !result.matches),
            shareReplay()
          );
  }

  ngOnInit() {
    this.titleService.setTitle('Ajouter Client');
  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-client/home']);
  }
  addclient() {
    const client = this.mainForm.value;

  }
  add(){}
  save() {
    this.showSummary = true;
  }
  confirmAdd() {
    const client = this.mainForm.value;
    console.log('Client à ajouter:', client);
    this.showSummary = false;
  }
   selectChip(key: string) {
    this.selectedChip = key;
  }
}





