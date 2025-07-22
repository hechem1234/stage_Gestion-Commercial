import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { typeCompte } from '../models/typeCompte.model';

@Injectable({
  providedIn: 'root'
})
export class TypeCompteService {

  private apiUrl = 'http://localhost:5163/param-type-compte/liste';

  constructor(private http: HttpClient) {}

  getAllTypesCompte(): Observable<typeCompte[]> {
    return this.http.get<typeCompte[]>(this.apiUrl);
  }
}
