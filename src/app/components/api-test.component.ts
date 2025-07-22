import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-api-test',
  template: `
    <div class="p-4">
      <h3>API Endpoint Testing</h3>
      <button (click)="testEndpoint('gestion_secteur')" class="btn btn-primary mr-2">Test gestion_secteur</button>
      <button (click)="testEndpoint('api/gestion_secteur')" class="btn btn-primary mr-2">Test api/gestion_secteur</button>
      <button (click)="testEndpoint('Secteur')" class="btn btn-primary mr-2">Test Secteur</button>
      <button (click)="testEndpoint('api/Secteur')" class="btn btn-primary mr-2">Test api/Secteur</button>
      <button (click)="testEndpoint('GestionSecteur')" class="btn btn-primary mr-2">Test GestionSecteur</button>
      <button (click)="testEndpoint('api/GestionSecteur')" class="btn btn-primary mr-2">Test api/GestionSecteur</button>
      
      <div class="mt-4">
        <h4>Results:</h4>
        <pre>{{ results | json }}</pre>
      </div>
    </div>
  `
})
export class ApiTestComponent {
  results: any = {};

  constructor(private http: HttpClient) {}

  testEndpoint(endpoint: string) {
    const fullUrl = `${environment.apiUrl}/${endpoint}`;
    console.log('Testing:', fullUrl);
    
    this.http.get(fullUrl).subscribe({
      next: (data) => {
        this.results[endpoint] = { status: 'SUCCESS', data: data };
        console.log(`✅ ${endpoint} works!`, data);
      },
      error: (error) => {
        this.results[endpoint] = { status: 'ERROR', error: error.status + ' - ' + error.message };
        console.log(`❌ ${endpoint} failed:`, error.status, error.message);
      }
    });
  }
}
