import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FamilleArticleService {

  private apiUrl = `${environment.apiUrl}/Famille_article`; // adapte l’URL selon ton backend

  constructor(private http: HttpClient) {}
  ListeDataFamilleArticle():Observable<any>{
    return this.http.get(`${this.apiUrl}/liste`);
  }
}
