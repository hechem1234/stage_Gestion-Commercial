import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ville } from '../models/ville.model';

@Injectable({
  providedIn: 'root'
})
export class VilleService {

  private apiUrl = `${environment.apiUrl}/api/ville`;

  constructor(private http: HttpClient) { }

  /**
   * Ajouter une ville
   * @param ville Données de la ville
   */
  ajouterVille(ville: ville): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/ajouter`, ville);
  }

  /**
   * Obtenir la liste de toutes les villes
   */
  listerVilles(): Observable<ville[]> {
    return this.http.get<ville[]>(`${this.apiUrl}/liste`);
  }

  /**
   * Obtenir une ville par son code
   * @param codeVille Code de la ville
   */
  obtenirVille(codeVille: string): Observable<ville> {
    return this.http.get<ville>(`${this.apiUrl}/obtenir/${codeVille}`);
  }

  /**
   * Supprimer une ville par son code
   * @param codeVille Code de la ville
   */
  supprimerVille(codeVille: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/supprimer/${codeVille}`);
  }
}
