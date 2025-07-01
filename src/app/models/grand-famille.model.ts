export class  grand_famille {
 
code_famille:string;
designation:string;
photo:string;
pub_web:string;
date_modification:Date;
dernier_achat:string

constructor(grand_famille ){

this.code_famille=grand_famille.grand_famille;
this.designation=grand_famille.designation;
this.photo=grand_famille.photo;
this.pub_web=grand_famille.pub_web;
this.dernier_achat=grand_famille.dernier_achat;

}

}
