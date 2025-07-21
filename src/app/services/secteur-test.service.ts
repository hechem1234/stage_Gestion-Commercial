import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SecteurService } from './secteur.service';
import { Secteur } from '../models/secteur.model';

@Injectable({
  providedIn: 'root'
})
export class SecteurTestService {

  constructor(private secteurService: SecteurService) { }

  /**
   * Test API connection by fetching all secteurs
   */
  testApiConnection(): Observable<Secteur[]> {
    console.log('Testing API connection...');
    return this.secteurService.getAllSecteurs();
  }

  /**
   * Test creating a new secteur
   */
  testCreateSecteur(): Observable<Secteur> {
    const testSecteur: Secteur = {
      code_secteur: 'TEST001',
      libelle: 'Secteur de Test'
    };
    
    console.log('Testing secteur creation...', testSecteur);
    return this.secteurService.createSecteur(testSecteur);
  }

  /**
   * Test updating a secteur
   */
  testUpdateSecteur(code_secteur: string): Observable<Secteur> {
    const updatedSecteur: Secteur = {
      code_secteur: code_secteur,
      libelle: 'Secteur Modifié'
    };
    
    console.log('Testing secteur update...', updatedSecteur);
    return this.secteurService.updateSecteur(code_secteur, updatedSecteur);
  }

  /**
   * Test deleting a secteur
   */
  testDeleteSecteur(code_secteur: string): Observable<any> {
    console.log('Testing secteur deletion...', code_secteur);
    return this.secteurService.deleteSecteur(code_secteur);
  }

  /**
   * Test searching secteurs
   */
  testSearchSecteurs(searchTerm: string): Observable<Secteur[]> {
    console.log('Testing secteur search...', searchTerm);
    return this.secteurService.searchSecteurs(searchTerm);
  }

  /**
   * Test pagination
   */
  testPagination(page: number = 1, pageSize: number = 5): Observable<any> {
    console.log('Testing pagination...', { page, pageSize });
    return this.secteurService.getSecteursPaginated(page, pageSize);
  }
}
