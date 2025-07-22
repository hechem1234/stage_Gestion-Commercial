import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { Secteur } from '../models/secteur.model';

@Injectable({
  providedIn: 'root'
})
export class SecteurService extends BaseApiService {
  private endpoint = 'Secteur';

  constructor(http: HttpClient) {
    super(http);
  }

  /**
   * Get all secteurs
   */
  getAllSecteurs(): Observable<Secteur[]> {
    console.log('Making request to:', `${this.baseUrl}/${this.endpoint}/liste`);
    return this.get<Secteur[]>(`${this.endpoint}/liste`);
  }

  /**
   * Get secteur by code_secteur
   */
  getSecteurByCode(code_secteur: string): Observable<Secteur> {
    return this.get<Secteur>(`${this.endpoint}/${code_secteur}`);
  }

  /**
   * Create new secteur
   */
  createSecteur(secteur: Secteur): Observable<Secteur> {
    return this.post<Secteur>(`${this.endpoint}/ajouter`, secteur);
  }

  /**
   * Update secteur by code_secteur
   * Note: Uses the same endpoint as create - backend determines create vs update based on existing code_secteur
   */
  updateSecteur(code_secteur: string, secteur: Secteur): Observable<Secteur> {
    return this.post<Secteur>(`${this.endpoint}/ajouter`, secteur);
  }

  /**
   * Save secteur (create or update) - simplified method
   * Backend will handle create vs update logic based on existing code_secteur
   */
  saveSecteur(secteur: Partial<Secteur>): Observable<Secteur> {
    return this.post<Secteur>(`${this.endpoint}/ajouter`, secteur);
  }

  /**
   * Delete secteur by code_secteur
   */
  deleteSecteur(code_secteur: string): Observable<any> {
    return this.delete(`${this.endpoint}/supprimer/${code_secteur}`);
  }

  /**
   * Search secteurs by libelle
   */
  searchSecteurs(searchTerm: string): Observable<Secteur[]> {
    const params = this.buildParams({ term: searchTerm });
    return this.get<Secteur[]>(`${this.endpoint}/rechercher`, params);
  }

  /**
   * Get secteurs with pagination
   */
  getSecteursPaginated(page: number = 1, pageSize: number = 10, searchTerm?: string): Observable<any> {
    const params: any = { page, pageSize };
    if (searchTerm) {
      params.search = searchTerm;
    }
    return this.get<any>(`${this.endpoint}/paginated`, this.buildParams(params));
  }
}
