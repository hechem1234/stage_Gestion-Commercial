import { ar } from "date-fns/locale";

export class  article {
  id_article:number;
  nom_article:string;
  unite:string;
  tva:string;
  marque:string;
  famille_article:string;
  categorie:string;
  

constructor(article ){
  this.id_article=article.id_article;
  this.nom_article=article.nom_article;
  this.unite=article.unite;
  this.tva=article.tva;
  this.marque=article.marque;
  this.famille_article=article.famille_article;
  this.categorie=article.categorie;


}

}
