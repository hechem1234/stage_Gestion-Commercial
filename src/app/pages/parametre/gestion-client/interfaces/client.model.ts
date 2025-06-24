export class  Client {
 
code:string;
nom:string;
Mf:string;
famile:string;
depot:string;
zone:string;
type:string;
catégorie:string;
tél1:number;
tél2:number;
email1:string;
email2:string;
fax:number;
adresse:string;
secteur:string;
cp:string;
ville:string;
GSM1:string;
GSM2:string;
Resp:string;
à_contacter:string;
dépot:string;
représentant:string;
expedition:string;
rib_compte:string;
autorisation_N:number;
date_fin:Date;
BCN:number;
tarif:number;
remis:number;
majoration:number;
plaf_crédit:number;
marge:number;
mod_reg:string;
banque:string;
rib:string;
ville_r:string;
adresse_r:string;
nb_jour:number;
observation:string;

constructor(client ){
  this.code            = client.code;
  this.nom             = client.nom;
  this.Mf              = client.Mf;
  this.famile          = client.famile;
  this.type            = client.type;
  this.catégorie       = client.catégorie;
  this.tél1            =client.tél1;
  this.tél2            =client.tél2;
  this.fax             = client.fax;
  this.adresse         = client.adresse;
  this.secteur         = client.secteur;
  this.cp              = client.cp;
  this.ville           = client.ville;
  this.email1           =client.email1;
  this.email2           =client.email2;
  this.GSM1             =client.GSM1;
  this.GSM2            = client.GSM2
  this.Resp            = client.Resp;
  this.à_contacter     = client.à_contacter;
  this.dépot           = client.dépot;
  this.représentant    = client.représentant;
  this.expedition      = client.expedition;
  this.rib_compte      = client.rib_compte;
  this.autorisation_N  = client.autorisation_N;
  this.date_fin        = client.date_fin;
  this.BCN             = client.BCN;
  this.tarif           = client.tarif;
  this.remis           = client.remis;
  this.majoration      = client.majoration;
  this.plaf_crédit     = client.plaf_crédit;
  this.marge           = client.marge;
  this.mod_reg         = client.mod_reg;
  this.banque          = client.banque;
  this.rib             = client.rib;
  this.ville_r         = client.ville_r;
  this.adresse_r       = client.adresse_r;
  this.nb_jour         = client.nb_jour;
  this.observation     = client.observation;
  this.zone            = client.zone;
  this.depot           = client.depot;

}

}
