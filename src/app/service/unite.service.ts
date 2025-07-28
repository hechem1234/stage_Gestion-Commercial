import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Unite } from '../models/unite.model'; // Tu dois créer ce modèle
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UniteService {
  private apiUrl = `${environment.apiUrl}/unite`;

  constructor(private http: HttpClient) {}

  /**
   * Ajouter ou modifier une unité
   */
  ajouterOuModifierUnite(unite: Unite): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/ajouter`, unite);
  }

  /**
   * Lister toutes les unités
   */
  listerUnites(): Observable<Unite[]> {
    return this.http.get<Unite[]>(`${this.apiUrl}/liste`);
  }

  /**
   * Supprimer une unité par son id
   */
  supprimerUnite(id: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/supprimer/${id}`);
  }

  /**
   * Obtenir une unité par son id
   */
  obtenirUnite(id: string): Observable<Unite> {
    return this.http.get<Unite>(`${this.apiUrl}/obtenir/${id}`);
  }
}
