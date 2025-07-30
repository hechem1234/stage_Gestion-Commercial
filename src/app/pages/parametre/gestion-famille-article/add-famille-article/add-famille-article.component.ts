import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { famille_article } from 'src/app/models/famille-article.model';
import { TitleService } from 'src/@vex/services/title.services';
import { GrandFamilleService } from 'src/app/service/grand-famille.service';
import { grand_famille } from 'src/app/models/grand-famille.model';
import { FamilleArticleService } from 'src/app/service/famille-article.service';
import { Observable } from 'rxjs';
@Component({
  selector: 'vex-add-famille-article',
  templateUrl: './add-famille-article.component.html',
  styleUrls: ['./add-famille-article.component.scss']
})
export class AddFamilleArticleComponent {
  familleArtForm!: FormGroup;
  groupfamille: any[];
  fournisseurs: string[] = [];
  articles: string[] = [];
  familles: string[] = [];
  constructor(private fb: FormBuilder, private router: Router, private titleService: TitleService,
    private grandsFamilleSer: GrandFamilleService, private familleArticleSer: FamilleArticleService
  ) {
    this.familleArtForm = this.fb.group({
      aff_equi: [""],
      aff_valeur_stock: [""],
      avec_fodec: [""],
      casier: [''],
      coD_ART: [''],
      code_famille: [''],
      code_fournisseur: [''],
      code_Gfamille: [''],
      daTe_creation: [''],
      daTe_debut_stat_vente: [''],
      daTe_fin_stat_vente: [''],
      daTe_modification: [''],
      dernier_achat: [''],
      designation: [''],
      etage: [''],
      id: [''],
      marge: [''],
      marge_min: [''],
      mp: [''],
      nb_jours_qte_max: [''],
      nb_jours_qte_min: [''],
      num_ORDRE: [''],
      ordre: [''],
      pf: [''],
      pub_web: [''],
      rayon: [''],
      taux_remise: [''],
      taux_TVA: ['']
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
  add() { }
  AddOrUpdateFamilleArticle() {


    this.familleArticleSer.AddOrUpdate(this.familleArtForm.value).subscribe({
      next: (res) => {
        // Affiche un message de succès ou redirige
        this.router.navigate(['/pages/param-famille-article/home']);
      },
      error: (err) => {
        // Affiche un message d'erreur
        console.error('Erreur lors de l\'ajout/modification', err);
      }
    });
  }
}