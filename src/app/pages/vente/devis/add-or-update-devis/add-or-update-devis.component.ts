import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { UntypedFormControl } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';
import { DevisModule } from '../devis.module';

@Component({
  selector: 'vex-add-or-update-devis',
  templateUrl: './add-or-update-devis.component.html',
  styleUrls: ['./add-or-update-devis.component.scss']
})
export class AddOrUpdateDevisComponent {
  layoutCtrl = new UntypedFormControl('fullwidth');
  mainForm!: FormGroup;
  articles: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private titleService: TitleService
  ) {
    this.initMainForm();
  }

  ngOnInit(): void {
    this.titleService.setTitle('Ajouter Devis');
  }

  initMainForm(): void {
    this.mainForm = this.fb.group({
      num_devis: [''],
      date: [''],
      code_client: [''],
      TTC: [],
      nom: [''],
      utilisateur: [''],
      THT: [],
      TTVA: [],
      TR: [],
      ASSUJETIE: [false],
      Code_dépot: [''],
      Nompassagé: [''],
      saisie_par: [''],
      adresse: [''],
      MT_fodec: [],
      autre_num: [''],
      accepté: [false],
      Mode_payement: [''],
      validiter: [''],
      CODe_per: [''],
      t_cart: [],
      t_Poids: [],
      observation: [''],
      Réprésentant: [''],
      livraison: [''],
      CODe_projet: [''],
      REmise_globale: [],
      VALIDER: [false],
      note: [''],
      unité_pêche: [''],
      tel: [''],
      Email: [''],
      MF: [''],
      Transféré: [false],
      Num_BL: [''],
      date_bl: [''],
      mt_timbre: [],
      livré: [false],
      code_etat_piece: [''],
      Modifier_par: [''],
      DATe_modification: [''],
      type: [''],
      dernier_transfere: [''],
      heure_modification: [''],
      mt_droit_cons: []
    });
  }

  fermerAdd(): void {
    this.router.navigate(['/pages/vente-devis/home']);
  }

  onSubmit(): void {
    if (this.mainForm.valid) {
      const devisData = this.mainForm.value;
      console.log('Devis à ajouter:', devisData);
      this.fermerAdd();
    }
  }
}