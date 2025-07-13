import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { UntypedFormControl } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';
@Component({
  selector: 'vex-add-fournisseur',
  templateUrl: './add-fournisseur.component.html',
  styleUrls: ['./add-fournisseur.component.scss']
})
export class AddFournisseurComponent {
layoutCtrl = new UntypedFormControl('fullwidth');
  mainForm!: FormGroup;

  
  familles: string[] = [];
  categories: string[] = [];
  modesLivraison: string[] = [];
  villes: string[] = [];
  modesCalculPrix: string[] = [];

  constructor(private fb: FormBuilder, private router: Router,private titleService: TitleService) {
    this.mainForm = this.fb.group({
      code_fournisseur: [''],
      raison_sociale: [''],
      adresse: [''],
      code_postale: [''],
      tel1: [null],
      email: [''],
      fax: [null],
      bloque: [''],
      plafon_credit: [''],
      famille: [''],
      cif: [''],
      assujeti: [''],
      timbre: [''],
      exonore: [''],
      rib: [''],
      banque: [''],
      gsm1: [''],
      tel2: [null],
      gsm2: [''],
      sold: [null],
      taux_remise: [null],
      responsable: [''],
      loGOCLIENt: [''],
      nbjours: [null],
      avance: [null],
      pays: [''],
      chif_affair: [null],
      obser_cl: [''],
      zone: [''],
      acontacte: [''],
      encours: [''],
      reg_non_echu: [''],
      impaier: [''],
      code_reg: [''],
      ville: [''],
      solde_depart: [null],
      consommation: [null],
      fodec: [''],
      code_famille: [''],
      rc_frs: [''],
      mon_code: [''],
      mode_livraison: [''],
      domicillation_banque: [''],
      categorie: [''],
      code_depot: [''],
      etrange: [''],
      taxe_2: [''],
      retenu_source: [''],
      devise: [''],
      marge: [null],
      marge_min: [null],
      divers: [''],
      remise_vente: [null],
      type_tiers: [''],
      pas_de_suivi_reliquat: [''],
      date_creation: [null],
      mode_calcul_prix_vente: [''],
      calcul_prix_vente_sur: ['']
    });
  }

  ngOnInit() {
    this.titleService.setTitle('Ajouter Fournisseur');
  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-fournisseur/home']);
  }
add(){}
  save() {
    const fournisseur = this.mainForm.value;
    console.log('Fournisseur à ajouter:', fournisseur);
  }
}