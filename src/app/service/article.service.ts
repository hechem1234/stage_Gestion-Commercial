import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment'; // Assure-toi que tu as bien configuré cette variable
import { article } from '../models/article.model'; // Crée ce modèle selon la structure C#

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private apiUrl = `${environment.apiUrl}/api/article`;

  constructor(private http: HttpClient) { }

  /**
   * Ajouter un article
   */
  ajouterArticle(article: article): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/ajouter`, article);
  }

  /**
   * Liste des articles
   */
  listerArticles(): Observable<article[]> {
    return this.http.get<article[]>(`${this.apiUrl}/liste`);
  }

  /**
   * Obtenir un article par son ID
   */
  obtenirArticle(id_article: number): Observable<article> {
    return this.http.get<article>(`${this.apiUrl}/obtenir/${id_article}`);
  }

  /**
   * Supprimer un article par son ID
   */
  supprimerArticle(id_article: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/supprimer/${id_article}`);
  }

  // Décommente et adapte si tu veux ajouter la modification d’article :
  // modifierArticle(article: ArticleCore): Observable<boolean> {
  //   return this.http.put<boolean>(`${this.apiUrl}/modifier`, article);
  // }
}
