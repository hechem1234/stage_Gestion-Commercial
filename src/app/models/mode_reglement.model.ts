export class mode_reglement {
 
id:string;
code_reg:string;
designation:string;
ordre:string;
rediction:number;
C_compte:string;
Plafond:string;
CODE_comptable:string;
CODe_compte_achat:string;
a_echeance:string;


constructor(mode_reglement){

this.id=mode_reglement.id;
this.code_reg=mode_reglement.code_reg;
this.designation=mode_reglement.designation;
this.ordre=mode_reglement.ordre;
this.rediction=mode_reglement.rediction;
this.C_compte=mode_reglement.C_compte;
this.Plafond=mode_reglement.Plafond;
this.CODE_comptable=mode_reglement.CODE_comptable;
this.CODe_compte_achat=mode_reglement.CODe_compte_achat;
this.a_echeance=mode_reglement.a_echeance;
}

}

