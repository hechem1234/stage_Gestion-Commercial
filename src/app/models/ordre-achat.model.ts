export class  ordre_achat {
 idordre_achat:string;
 num_order:number;
 cod_art:string;
 des_art:string;
 code_famille:string;
 id_article:string;
 code_fournisseur:string;
 raison_sociale:string;
 quantitee:number;
 prix_achat_ht:number;
 prix_vente_ht:number;
 date:Date;
 annee:number;
 depot:string;
 remise:number;
 marge:number;
 qte_iniciale:number;
 prix_achat_devise:number;
 revient:number;
 date_peremption:Date;
 prix_vente_ordre_achat:number;
 prix_achat_sans_remis:number;
 coefficient_vente:number;


constructor(ordre_achat ){
      this.idordre_achat = ordre_achat.idordre_achat;
    this.num_order = ordre_achat.num_order;
    this.cod_art = ordre_achat.cod_art;
    this.des_art = ordre_achat.des_art;
    this.code_famille = ordre_achat.code_famille;
    this.id_article = ordre_achat.id_article;
    this.code_fournisseur = ordre_achat.code_fournisseur;
    this.raison_sociale = ordre_achat.raison_sociale;
    this.quantitee = ordre_achat.quantitee;
    this.prix_achat_ht = ordre_achat.prix_achat_ht;
    this.prix_vente_ht = ordre_achat.prix_vente_ht;
    this.date = ordre_achat.date;
    this.annee = ordre_achat.annee;
    this.depot = ordre_achat.depot;
    this.remise = ordre_achat.remise;
    this.marge = ordre_achat.marge;
    this.qte_iniciale = ordre_achat.qte_iniciale;
    this.prix_achat_devise = ordre_achat.prix_achat_devise;
    this.revient = ordre_achat.revient;
    this.date_peremption = ordre_achat.date_peremption;
    this.prix_vente_ordre_achat = ordre_achat.prix_vente_ordre_achat;
    this.prix_achat_sans_remis = ordre_achat.prix_achat_sans_remis;
    this.coefficient_vente = ordre_achat.coefficient_vente;



}

}