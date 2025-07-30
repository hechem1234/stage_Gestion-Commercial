import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { famille_article } from 'src/app/models/famille-article.model';

@Injectable({
  providedIn: 'root'
})
export class FamilleArticleService {

  private apiUrl = `${environment.apiUrl}/Famille_article`; // adapte l’URL selon ton backend

  constructor(private http: HttpClient) { }
  ListeDataFamilleArticle(): Observable<any> {
    return this.http.get(`${this.apiUrl}/liste`);
  }
  AddOrUpdate(famille: famille_article): Observable<any> {
    return this.http.post(`${this.apiUrl}/ajouter`, famille);
  }
}
