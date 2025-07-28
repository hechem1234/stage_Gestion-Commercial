export interface Secteur {
  code_secteur?: string; // Made optional for creation
  libelle: string;
}

export class SecteurClass implements Secteur {
  code_secteur?: string;
  libelle: string;

  constructor(secteur: Partial<Secteur> = {}) {
    this.code_secteur = secteur.code_secteur;
    this.libelle = secteur.libelle || '';
  }
}
