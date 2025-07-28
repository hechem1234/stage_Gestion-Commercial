import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { famille_article } from 'src/app/models/famille-article.model';
import { TitleService } from 'src/@vex/services/title.services';
import { GrandFamilleService } from 'src/app/service/grand-famille.service';
import { grand_famille } from 'src/app/models/grand-famille.model';
@Component({
  selector: 'vex-add-famille-article',
  templateUrl: './add-famille-article.component.html',
  styleUrls: ['./add-famille-article.component.scss']
})
export class AddFamilleArticleComponent {
  mainForm!: FormGroup;
  groupfamille: any[];
  fournisseurs: string[] = [];
  articles: string[] = [];
  familles: string[] = [];
  constructor(private fb: FormBuilder, private router: Router, private titleService: TitleService,
    private grandsFamilleSer: GrandFamilleService
  ) {
    this.mainForm = this.fb.group({
      code_famille: [''],
      designation: [''],
      id: [''],
      marge: [''],
      avec_fodec: [''],
      taux_tva: [''],
      ordre: [''],
      code_fournisseur: [''],
      aff_equi: [''],
      cod_art: [''],
      mp: [''],
      pf: [''],
      code_gfamile: [''],
      pub_web: [''],
      marge_min: [''],
      num_ordre: [''],
      date_modification: [''],
      date_creation: [''],
      taux_remis: [''],
      date_debut_stat_vente: [''],
      date_fin_stat_vente: [''],
      nb_jours_qte_min: [''],
      nb_jours_qte_max: [''],
      aff_valeur_stock: [''],
      dernier_achat: [''],
      etage: [''],
      rayon: [''],
      casier: ['']
    });
  }

  ngOnInit(): void {
    this.titleService.setTitle('Ajouter Famille Article');
    this.loadDataGrandFamilleArticle()
  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-famille-article/home']);
  }
  loadDataGrandFamilleArticle() {
    this.grandsFamilleSer.ListeDataGrandsFamilleArticle().subscribe((data) => {
      this.groupfamille = data
    })
  }
  add() { };
  save() {
    const familleArticle = this.mainForm.value as famille_article;
    console.log('Famille d\'article à ajouter:', familleArticle);
    // Ici vous pouvez ajouter la logique pour enregistrer la famille d'article
  }
}