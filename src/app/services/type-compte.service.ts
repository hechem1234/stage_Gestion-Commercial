import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { typeCompte } from '../models/typeCompte.model';
import { environment } from 'src/environments/environment';
 
@Injectable({
  providedIn: 'root'
})
export class TypeCompteService {
 
  //private apiUrl = 'http://localhost:5163/param-type-compte/liste';
   private apiUrl = `${environment.apiUrl}/param-type-compte`;
 
  constructor(private http: HttpClient) {}
 
  getAllTypesCompte(): Observable<typeCompte[]> {
    return this.http.get<typeCompte[]>(`${this.apiUrl}/liste`);
  }
addTypeCompte(libelle: string): Observable<typeCompte> {
  // Envoie un objet avec iDtype_compte (vide) + libelle
  const body = {
    iDtype_compte: "", // Champ vide (sera ignoré/regénéré par le backend)
    libelle: libelle
  };

  return this.http.post<typeCompte>(
    `${this.apiUrl}/ajouter`,
    body,
    { headers: { 'Content-Type': 'application/json' } }
  );
}

updateTypeCompte(typeCompte: typeCompte): Observable<typeCompte> {
  return this.http.put<typeCompte>(`${this.apiUrl}/modifier`, typeCompte, {
    headers: { 'Content-Type': 'application/json' }
  });
}


  // Optional: Get single typeCompte by ID if needed
  getTypeCompteById(id: string): Observable<typeCompte> {
    return this.http.get<typeCompte>(`${this.apiUrl}/${id}`);
  }
  deleteTypeCompte(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/supprimer/${id}`);
  }
}
 