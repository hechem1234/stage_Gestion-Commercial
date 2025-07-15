import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { UntypedFormControl } from '@angular/forms';
import { TitleService } from 'src/@vex/services/title.services';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { Observable,  } from 'rxjs';
@Component({
  selector: 'vex-add-or-update-article',
  templateUrl: './add-or-update-article.component.html',
  styleUrls: ['./add-or-update-article.component.scss']
})
export class AddOrUpdateArticleComponent {
  mainForm!: FormGroup;
  isDesktop$: Observable<boolean>;
  images: any[] = [];
  familleOptions: string[] = ['test', 'test'];
  typeOptions: string[] = ['test', 'test'];
  marqueOptions: string[] = ['test', 'test'];
  categorieOptions: string[] = ['test', 'test',];
  tvaOptions: number[] = [0, 1];
  fabricantOptions: string[] = ['test', 'test'];
  refFrsOptions: string[] = ['test', 'test'];
  uniteOptions: string[] = ['test', 'test'];
  cabFabricantOptions: string[] = ['test', , 'test'];
  showSummary = false;
  affichetarfification = false;
  affichegenerale = false;
  affichedescription = false;
  afficheordre_achat = false;
  afficheequivalence = false;
  affichephoto = false;
  afficheremis = false;

  chips = [
    { key: 'tarification', label: 'Tarification' },
    { key: 'generale', label: 'Générale' },
    { key: 'description', label: 'Description' },
    { key: 'ordre_achat', label: 'Ordre Achat' },
    { key: 'equivalence', label: 'Equivalence' },
    { key: 'photo', label: 'Photo' }
  ];

  selectedChip = 'tarification';
  afficheprix = true;

  constructor(private fb: FormBuilder, private router: Router,private titleService: TitleService,private breakpointObserver: BreakpointObserver) {
    this.mainForm = this.fb.group({
      famille: [''],
      réference: [''],
      type: [''],
      marque: [''],
      désignation: [''],
      catégorie: [''],
      tva: [''],
      fabriquant: [''],
      fournisseur: [''],
      ref_frs: [''],
      casier: [''],
      unité: [''],
      code_douane: [''],
      càb_fabriquant: [''],
      càb_interne: [''],
      N_ordre: [''],
      pa_devise: [''],
      coef_achat: [''],
      coef_vente: [''],
      pa_unité: [''],
      unité_achat: [''],
      coefficient: [''],
      pa_brut: [''],
      rem2: [''],
      rem1: [''],
      fodec: [''],
      dcons: [''],
      panetht: [''],
      panetttc: [''],
      pamp: [''],
      calc_sur: [''],
      marge: [''],
      pvhit: [''],
      pvttc: [''],
      prix_public: [''],
      marge_min: [''],
      pvht_min: [''],
      pvttc_min: [''],
      rem_vente: [''],
      rem_max: [''],
      qté_promo: [''],
      rem_promo: [''],
      pvht_promo: [''],
      qté_stock_max: [''],
      qté_stock_min: [''],
      qté_embalage_vente: [''],
      qté_embalage_achat: [''],
      complément_de_prix: [''],
      colisage: [''],
      unité_par_colis: [''],
      poids_unitaire: [''],
      date_péromption: [''],
      rayon: [''],
      etage: [''],
      description: [''],
      qté_stock: [''],
      inventaire: [''],
      reliquat: [''],
      encours: [''],
      point_bonus: [''],
      commision: [''],
    });
           this.isDesktop$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet])
          .pipe(
            map(result => !result.matches),
            shareReplay()
          );
  }
  ngOnInit(): void {
     this.titleService.setTitle('Ajouter Article');
   }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-article/home']);
  }
  save() {
    this.showSummary = true;
  }
 layoutCtrl = new UntypedFormControl('fullwidth');
  confirmAdd() {
    const article = this.mainForm.value;
    console.log('Article à ajouter:', article);
    this.showSummary = false;
  }

  onFileSelected(event: any): void {
    const files = event.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();

        reader.onload = (e: any) => {
          this.images.push({
            file: file,
            previewUrl: e.target.result,
            isMain: this.images.length === 0
          });
        };

        reader.readAsDataURL(file);
      }
    }
  }

  removeImage(index: number): void {
    this.images.splice(index, 1);
    if (this.images.length > 0 && !this.images.some(img => img.isMain)) {
      this.images[0].isMain = true;
    }
  }
add(){}
  selectChip(key: string) {
    this.selectedChip = key;
    if (key === 'tarification') {
      this.afficheprix = true;
      this.afficheremis = false;
    }
  }

}
