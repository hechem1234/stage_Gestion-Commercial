import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'vex-add-or-update-devis',
  templateUrl: './add-or-update-devis.component.html',
  styleUrls: ['./add-or-update-devis.component.scss']
})
export class AddOrUpdateDevisComponent {
  mainForm!: FormGroup;
   articles: any[] = [];
 
  constructor(private fb:FormBuilder,private router:Router){
   
  }
  
  ngOnInit():void{this.initmainform()}


    initmainform(): void {
    this.mainForm = this.fb.group({
        num_devis: [''],
      date: [''],
      code_client: [''],
      TTC: [0],
      nom: [''],
      utilisateur: [''],
      THT: [0],
      TTVA: [0],
      TR: [0],
      ASSUJETIE: [false],
      
      Code_dépot: [''],
      Nompassagé: [''],
      saisie_par: [''],
      adresse: [''],
      MT_fodec: [0],
      autre_num: [''],
      accepté: [false],
      Mode_payement: [''],
      validiter: [''],
      CODe_per: [''],
      t_cart: [0],
      t_Poids: [0],
      observation: [''],
      Réprésentant: [''],
      livraison: [''],
      CODe_projet: [''],
      REmise_globale: [0],
      VALIDER: [false],
      note: [''],
      unité_pêche: [''],
      tel: [''],
      Email: [''],
      MF: [''],
      Transféré: [false],
      Num_BL: [''],
      date_bl: [''],
      mt_timbre: [0],
      livré: [false],
      code_etat_piece: [''],
      Modifier_par: [''],
      DATe_modification: [''],
      type: [''],
      dernier_transfere: [''],
      heure_modification: [''],
      mt_droit_cons: [0]
    });
  
  }
  fermerAdd():void{
    this.router.navigate(['/pages/vente-devis/home']);
  }
    onSubmit(): void {
    if (this.mainForm.valid) {
      this.articles.push(this.mainForm.value);
      console.log("devis ajouté :", this.mainForm.value);
      console.log("Liste des devis :", this.articles);
      this.fermerAdd();
    }
  }
}