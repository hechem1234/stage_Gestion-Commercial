import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ordre_achat } from 'src/app/models/ordre-achat.model';
import { TitleService } from 'src/@vex/services/title.services';
@Component({
  selector: 'vex-add-ordre-achat',
  templateUrl: './add-ordre-achat.component.html',
  styleUrls: ['./add-ordre-achat.component.scss']
})
export class AddOrdreAchatComponent {
  mainForm!: FormGroup;
  fournisseurs: string[] = [];
  articles: string[] = [];
  familles: string[] = [];

  constructor(private fb: FormBuilder, private router: Router,private titleService: TitleService) {
    this.mainForm = this.fb.group({
      idordre_achat: [''],
      num_order: [''],
      cod_art: [''],
      des_art: [''],
      code_famille: [''],
      id_article: [''],
      code_fournisseur: [''],
      raison_sociale: [''],
      quantitee: [''],
      prix_achat_ht: [''],
      prix_vente_ht: [''],
      date: [''],
      annee: [''],
      depot: [''],
      remise: [''],
      marge: [''],
      qte_iniciale: [''],
      prix_achat_devise: [''],
      revient: [''],
      date_peremption: [''],
      prix_vente_ordre_achat: [''],
      prix_achat_sans_remis: [''],
      coefficient_vente: ['']
    });
  }

  ngOnInit(): void {
     this.titleService.setTitle('Ajouter Ordre Achat');
  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-ordre-achat/home']);
  }
add(){}
  save() {
    const ordreAchat = this.mainForm.value as ordre_achat;
    console.log('Ordre d\'achat à ajouter:', ordreAchat);
  
  }
}