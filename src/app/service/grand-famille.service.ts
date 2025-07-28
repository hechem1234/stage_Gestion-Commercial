import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { grand_famille } from '../models/grand-famille.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GrandFamilleService {
 private apiUrl = `${environment.apiUrl}/GrandFamille`; // adapte l’URL selon ton backend

  constructor(private http: HttpClient) {}

  /** Obtenir la liste des GrandFamilles */
  // getListe(): Observable<grand_famille[]> {
  //   return this.http.get<grand_famille[]>(`${this.apiUrl}/liste`)
  //     .pipe(catchError(this.handleError));
  // }
  ListeDataGrandsFamilleArticle():Observable<any>{
    return this.http.get(`${this.apiUrl}/liste`);
  }
  /** Ajouter un GrandFamille */
  ajouter(grandFamille: grand_famille): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/ajouter`, grandFamille)
      .pipe(catchError(this.handleError));
  }

  /** Supprimer un GrandFamille par son code */
  supprimer(code_Gfamille: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/supprimer/${code_Gfamille}`)
      .pipe(catchError(this.handleError));
  }

  /** Obtenir un GrandFamille par son code */
  obtenir(code_Gfamille: string): Observable<grand_famille> {
    return this.http.get<grand_famille>(`${this.apiUrl}/obtenir/${code_Gfamille}`)
      .pipe(catchError(this.handleError));
  }

  /** Gestion des erreurs */
  private handleError(error: HttpErrorResponse) {
    let message = 'Erreur inconnue';
    if (error.error instanceof ErrorEvent) {
      message = `Erreur client : ${error.error.message}`;
    } else {
      message = `Erreur serveur : ${error.status}, message : ${error.error}`;
    }
    return throwError(() => new Error(message));
  }
}

