export class article {
  famille:string;
  réference:string;
  type:string;
  marque:string;
  désignation:string;
  catégorie:string;
  tva:number;
  fabriquant:string;
  fournisseur:string;
  ref_frs:string;
  casier:string;
  unité:string;
  code_douane:string;
  càb_fabriquant:string;
  càb_interne:string;

  N_ordre:number;
  pa_devise:number;
  coef_achat:number;
  coef_vente:number;
  pa_unité:string;
  unité_achat:string
  coefficient:number;
  pa_brut:number;
  rem1:number;
  rem2:number;

  fodec:string;
  dcons:string;
  panetht:number;
  panetttc:number;
  pamp:string;
  calc_sur:string;
  marge:number;
  pvhit:number;
  pvttc:number;
  prix_public:number;
  marge_min:number;
  pvht_min:number;
  pvttc_min:number;

  rem_vente:number;
  rem_max:number;
  qté_promo:number;
  rem_promo:number;
  pvht_promo:number;

  qté_stock_max:number;
  qté_stock_min:number;
  qté_embalage_vente:number;
 qté_embalage_achat:number;
 complément_de_prix:number;
 colisage:string;
 unité_par_colis:string;
 poids_unitaire:number;
 date_péromption:Date;
 rayon:number;
 etage:number;
 description:string;
 qté_stock:number;
 inventaire:string;
 reliquat:string;
 encours:string;
 point_bonus:string;
 commision:number;




  constructor(article) {
    this.qté_stock=article.qté_stock;
    this.inventaire=article.inventaire;
    this.reliquat=article.reliquat;
    this.encours=article.encours;
    this.point_bonus=article.point_bonus;
    this.commision=article.commision;
        this.famille = article.famille;
    this.réference = article.réference;
    this.type = article.type;
    this.marque = article.marque;
    this.désignation = article.désignation;
    this.catégorie = article.catégorie;
    this.tva = article.tva;
    this.fabriquant = article.fabriquant;
    this.fournisseur = article.fournisseur;
    this.ref_frs = article.ref_frs;
    this.casier = article.casier;
    this.unité = article.unité;
    this.code_douane = article.code_douane;
    this.càb_fabriquant = article.càb_fabriquant;
    this.càb_interne = article.càb_interne;

    this.N_ordre = article.N_ordre;
    this.pa_devise = article.pa_devise;
    this.coef_achat = article.coef_achat;
    this.coef_vente = article.coef_vente;
    this.pa_unité = article.pa_unité;
    this.unité_achat = article.unité_achat;
    this.coefficient = article.coefficient;
    this.pa_brut = article.pa_brut;
    this.rem1 = article.rem1;

    this.rem2 = article.rem1;
    this.dcons= article.dcons;
    this.fodec= article.fodeci;
    this.panetht = article.panetht;
    this.panetttc = article.panetttc;
    this.pamp = article.pamp;
    this.calc_sur = article.calc_sur;
    this.marge = article.marge;
    this.pvhit = article.pvhit;
    this.pvttc = article.pvttc;
    this.prix_public = article.prix_public;
    this.marge_min = article.marge_min;
    this.pvht_min = article.pvht_min;
    this.pvttc_min = article.pvttc_min;

    this.rem_vente = article.rem_vente;
    this.rem_max = article.rem_max;
    this.qté_promo = article.qtê_promo;
    this.rem_promo = article.rem_promo;
    this.pvht_promo = article.pvht_promo;

    this.qté_stock_max = article.qtê_stock_max;
    this.qté_stock_min = article.qtê_stock_min;
    this.qté_embalage_vente = article.qtê_embalage_vente;
    this.qté_embalage_achat = article.qtê_embalage_achat;
    this.complément_de_prix = article.complément_de_prix;
    this.colisage = article.colisage;
    this.unité_par_colis = article.unité_par_colis;
    this.poids_unitaire = article.poids_unitaire;
    this.date_péromption = article.date_péromption;
    this.rayon = article.rayon;
    this.etage = article.etage;
    this.description = article.description;

  }
}