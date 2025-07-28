import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {

  private activeRequests = 0;

  constructor() { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.activeRequests++;

    // Add common headers
    const apiRequest = request.clone({
      setHeaders: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });

    // Add authentication token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      const authRequest = apiRequest.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return this.handleRequest(authRequest, next);
    }

    return this.handleRequest(apiRequest, next);
  }

  private handleRequest(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('HTTP Error:', error);
        
        // Handle specific error cases
        if (error.status === 401) {
          // Handle unauthorized - redirect to login or refresh token
          console.warn('Unauthorized access - token may be expired');
          localStorage.removeItem('auth_token');
        }
        
        return throwError(error);
      }),
      finalize(() => {
        this.activeRequests--;
      })
    );
  }

  get isLoading(): boolean {
    return this.activeRequests > 0;
  }
}
