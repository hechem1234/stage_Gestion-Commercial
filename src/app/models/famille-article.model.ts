export class  famille_article {
 
code_famille:string;
designation:string;
id:string;
marge:number;
avec_fodec:string;
taux_tva:number;
ordre:string;
code_fournisseur:string;
aff_equi:number;
cod_art:string;
mp:string;
pf:string;
code_gfamile:string;
pub_web:string;
marge_min:number;
num_ordre:number;
date_modification:Date;
date_creation:Date;
taux_remis:number;
date_debut_stat_vente:Date;
date_fin_stat_vente:Date;
nb_jours_qte_min:number;
nb_jours_qte_max:number;
aff_valeur_stock:number;
dernier_achat:string;
etage:number;
rayon:number;
casier:number;


constructor(famille_article ){

      this.code_famille = famille_article.code_famille;
      this.designation = famille_article.designation;
      this.id = famille_article.id;
      this.marge = famille_article.marge;
      this.avec_fodec = famille_article.avec_fodec;
      this.taux_tva = famille_article.taux_tva;
      this.ordre = famille_article.ordre;
      this.code_fournisseur = famille_article.code_fournisseur;
      this.aff_equi = famille_article.aff_equi;
      this.cod_art = famille_article.cod_art;
      this.mp = famille_article.mp;
      this.pf = famille_article.pf;
      this.code_gfamile = famille_article.code_gfamile;
      this.pub_web = famille_article.pub_web;
      this.marge_min = famille_article.marge_min;
      this.num_ordre = famille_article.num_ordre;
      this.date_modification = famille_article.date_modification;
      this.date_creation = famille_article.date_creation;
      this.taux_remis = famille_article.taux_remis;
      this.date_debut_stat_vente = famille_article.date_debut_stat_vente;
      this.date_fin_stat_vente = famille_article.date_fin_stat_vente;
      this.nb_jours_qte_min = famille_article.nb_jours_qte_min;
      this.nb_jours_qte_max = famille_article.nb_jours_qte_max;
      this.aff_valeur_stock = famille_article.aff_valeur_stock;
      this.dernier_achat = famille_article.dernier_achat;
      this.etage = famille_article.etage;
      this.rayon = famille_article.rayon;
      this.casier = famille_article.casier;

}

}
