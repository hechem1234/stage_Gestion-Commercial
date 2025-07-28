import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Categorie } from '../models/categorie.model'; // à adapter selon ton modèle

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  private apiUrl = `${environment.apiUrl}/categorie`;

  constructor(private http: HttpClient) { }

  /**
   * Ajouter une catégorie
   */
  AddOrUpdate(categorie: Categorie): Observable<Categorie> {
    return this.http.post<Categorie>(`${this.apiUrl}/ajouter`, categorie);
  }

  /**
   * Obtenir la liste des catégories
   */
  listerCategories(): Observable<Categorie[]> {
    return this.http.get<Categorie[]>(`${this.apiUrl}/liste`);
  }

  /**
   * Obtenir une catégorie par son code
   */
  obtenirCategorie(code: string): Observable<Categorie> {
    return this.http.get<Categorie>(`${this.apiUrl}/obtenir/${code}`);
  }

  /**
   * Supprimer une catégorie par son code
   */
  supprimerCategorie(code: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/supprimer/${code}`);
  }

  

}
