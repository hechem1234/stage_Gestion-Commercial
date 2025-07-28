import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { tva } from '../models/tva.model'; // adapte ce modèle à ton besoin

@Injectable({
  providedIn: 'root'
})
export class TvaService {
  private apiUrl = `${environment.apiUrl}/tva`; // Assure-toi que le contrôleur C# est bien exposé à ce chemin

  constructor(private http: HttpClient) { }

  /**
   * Ajouter ou modifier une TVA
   */
  ajouterOuModifierTva(tva: tva): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/ajouter`, tva);
  }

  /**
   * Récupérer la liste des TVA
   */
  listerTvas(): Observable<tva[]> {
    return this.http.get<tva[]>(`${this.apiUrl}/liste`);
  }

  /**
   * Obtenir une TVA par son taux
   */
  obtenirTva(taux: number): Observable<tva> {
    return this.http.get<tva>(`${this.apiUrl}/obtenir/${taux}`);
  }

  /**
   * Supprimer une TVA par son taux
   */
  supprimerTva(taux: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/supprimer/${taux}`);
  }
}
