# Gestion Commercial - Backend API Integration

## Overview
This document explains how to consume the backend API starting with the `gestion_secteur` endpoint.

## API Configuration

### Environment Setup
The API base URL is configured in the environment files:

**Development (`src/environments/environment.ts`):**
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:44357/api'
};
```

**Production (`src/environments/environment.prod.ts`):**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://localhost:44357/api'
};
```

## Services Architecture

### Base API Service
A reusable base service (`BaseApiService`) provides common HTTP operations:
- GET, POST, PUT, DELETE methods
- Error handling
- HTTP parameter building
- Centralized configuration

### Secteur Service
The `SecteurService` extends `BaseApiService` and provides:

#### Available Methods:
1. **getAllSecteurs()**: Fetch all sectors
2. **getSecteurByCode(code_secteur: string)**: Get sector by code
3. **createSecteur(secteur: Secteur)**: Create new sector
4. **updateSecteur(code_secteur: string, secteur: Secteur)**: Update existing sector
5. **deleteSecteur(code_secteur: string)**: Delete sector
6. **searchSecteurs(searchTerm: string)**: Search sectors by term
7. **getSecteursPaginated(page, pageSize, searchTerm?)**: Get paginated results

## Models

### Secteur Interface
```typescript
export interface Secteur {
  code_secteur: string;
  libelle: string;
}
```

### Secteur Class
```typescript
export class SecteurClass implements Secteur {
  code_secteur: string;
  libelle: string;

  constructor(secteur: Partial<Secteur> = {}) {
    this.code_secteur = secteur.code_secteur || '';
    this.libelle = secteur.libelle || '';
  }
}
```

## Component Integration

### Gestion Secteur Component
The component demonstrates full CRUD operations:
- **List**: Display all sectors in a material table
- **Create**: Add new sector with validation
- **Update**: Edit existing sector
- **Delete**: Remove sector with confirmation
- **Search**: Filter sectors by term

### Key Features:
- Reactive forms with validation
- Loading states and error handling
- Success/error notifications
- Responsive design (desktop/mobile)
- Pagination support

## Usage Examples

### 1. Basic Usage in Component
```typescript
import { SecteurService } from '../services/secteur.service';
import { Secteur } from '../models/secteur.model';

export class MyComponent {
  secteurs: Secteur[] = [];

  constructor(private secteurService: SecteurService) {}

  loadSecteurs() {
    this.secteurService.getAllSecteurs().subscribe({
      next: (data) => this.secteurs = data,
      error: (error) => console.error('Error:', error)
    });
  }
}
```

### 2. Create New Secteur
```typescript
createSecteur() {
  const newSecteur: Secteur = {
    code_secteur: 'SEC001',
    libelle: 'Nouveau Secteur'
  };

  this.secteurService.createSecteur(newSecteur).subscribe({
    next: (created) => {
      console.log('Secteur created:', created);
      this.loadSecteurs(); // Refresh list
    },
    error: (error) => console.error('Creation error:', error)
  });
}
```

### 3. Update Secteur
```typescript
updateSecteur(code_secteur: string, updates: Partial<Secteur>) {
  this.secteurService.updateSecteur(code_secteur, updates).subscribe({
    next: (updated) => {
      console.log('Secteur updated:', updated);
      this.loadSecteurs(); // Refresh list
    },
    error: (error) => console.error('Update error:', error)
  });
}
```

### 4. Search Secteurs
```typescript
searchSecteurs(term: string) {
  this.secteurService.searchSecteurs(term).subscribe({
    next: (results) => this.secteurs = results,
    error: (error) => console.error('Search error:', error)
  });
}
```

## Error Handling

The services include comprehensive error handling:
- Network errors
- HTTP status codes (400, 401, 403, 404, 500, etc.)
- Validation errors
- User-friendly error messages

### Error Response Examples:
```typescript
// 400 Bad Request
"Requête invalide: Le code secteur est requis"

// 404 Not Found  
"Ressource non trouvée"

// 500 Internal Server Error
"Erreur serveur interne"
```

## Testing

### Test Service
A `SecteurTestService` is provided for testing API connectivity:

```typescript
// Test basic connectivity
this.secteurTestService.testApiConnection().subscribe({
  next: (data) => console.log('API connected:', data),
  error: (error) => console.error('API connection failed:', error)
});

// Test create operation
this.secteurTestService.testCreateSecteur().subscribe({
  next: (created) => console.log('Test secteur created:', created),
  error: (error) => console.error('Create test failed:', error)
});
```

## HTTP Interceptor

An optional `ApiInterceptor` is available for:
- Adding authentication headers
- Handling common errors
- Request/response logging
- Loading state management

To use the interceptor, add it to your app.module.ts:
```typescript
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { ApiInterceptor } from './services/api.interceptor';

providers: [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: ApiInterceptor,
    multi: true
  }
]
```

## Next Steps

1. **Test the API connection** using the browser developer tools
2. **Verify backend endpoints** match the service expectations
3. **Customize error handling** based on your backend responses
4. **Add authentication** if required by your backend
5. **Extend to other entities** using the same pattern

## Backend API Expectations

The service expects the following endpoint structure:

### **If using standard ASP.NET Core API Controller:**
Your controller uses action-based routing. The expected endpoints are:

```
GET    /api/Secteur/liste              - Get all sectors
GET    /api/Secteur/{code}             - Get sector by code  
POST   /api/Secteur/ajouter            - Create or Update sector (backend determines based on existing code)
DELETE /api/Secteur/supprimer/{code}   - Delete sector
GET    /api/Secteur/rechercher         - Search sectors
```

**Note**: The same `/ajouter` endpoint handles both create and update operations. The backend determines whether to create a new record or update an existing one based on whether the `code_secteur` already exists in the database.

### Expected Request/Response Format:

**Create/Update Request:**
```json
{
  "code_secteur": "SEC001",
  "libelle": "Secteur Name"
}
```

**Response:**
```json
{
  "code_secteur": "SEC001", 
  "libelle": "Secteur Name"
}
```

## Troubleshooting

### Common Issues:

1. **CORS Errors**: Ensure your backend allows requests from your frontend domain
2. **404 Errors**: Verify the API endpoint URLs match your backend routes
3. **Authorization Errors**: Check if your backend requires authentication headers
4. **Network Errors**: Verify the backend is running and accessible

### Debug Tips:

1. Check browser Network tab for actual HTTP requests
2. Verify request/response formats match expectations
3. Test endpoints directly using tools like Postman
4. Check backend logs for detailed error information
