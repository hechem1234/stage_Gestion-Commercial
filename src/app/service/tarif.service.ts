import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface TarifCore {
  codeTarif: string;
  designation?: string;
  montant?: number;
  // Ajoute les autres champs selon le modèle backend
}

@Injectable({
  providedIn: 'root'
})
export class TarifService {
  private baseUrl = 'https://localhost:5001/api/Tarif'; // adapte l’URL selon ton backend

  constructor(private http: HttpClient) {}

  /** Obtenir la liste des tarifs */
  getListeTarifs(): Observable<TarifCore[]> {
    return this.http.get<TarifCore[]>(`${this.baseUrl}/liste`)
      .pipe(catchError(this.handleError));
  }

  /** Ajouter un nouveau tarif */
  ajouterTarif(tarif: TarifCore): Observable<boolean> {
    return this.http.post<boolean>(`${this.baseUrl}/ajouter`, tarif)
      .pipe(catchError(this.handleError));
  }

  /** Supprimer un tarif par son code */
  supprimerTarif(codeTarif: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.baseUrl}/supprimer/${codeTarif}`)
      .pipe(catchError(this.handleError));
  }

  /** Obtenir un tarif par son code */
  obtenirTarif(codeTarif: string): Observable<TarifCore> {
    return this.http.get<TarifCore>(`${this.baseUrl}/obtenir/${codeTarif}`)
      .pipe(catchError(this.handleError));
  }

  /** Gestion des erreurs HTTP */
  private handleError(error: HttpErrorResponse) {
    let message = 'Erreur inconnue';
    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      message = `Erreur client : ${error.error.message}`;
    } else {
      // Erreur côté serveur
      message = `Erreur serveur : ${error.status}, message : ${error.error}`;
    }
    return throwError(() => new Error(message));
  }
}
