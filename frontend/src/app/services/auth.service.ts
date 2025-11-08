import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: any
  ) {
    this.checkExistingAuth();
  }

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private checkExistingAuth(): void {
    if (this.isBrowser()) {
      const user = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      if (user && token) {
        this.currentUserSubject.next(JSON.parse(user));
      }
    }
  }

  login(credentials: { email: string; password: string }): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post(`${this.apiUrl}/auth/signin`, credentials, { headers }).pipe(
      tap((response: any) => {
        if (response.token && response.user && this.isBrowser()) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        }
      }),
      catchError(this.handleError)
    );
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    this.currentUserSubject.next(null);
    
    if (this.isBrowser()) {
      this.http.get(`${this.apiUrl}/auth/signout`).subscribe();
    }
  }

  private handleError(error: HttpErrorResponse) {
    console.error('API Error:', error);
    
    let errorMessage = 'Erreur inconnue';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      if (error.status === 0) {
        errorMessage = 'Impossible de joindre le serveur. Vérifiez qu\'il est démarré.';
      } else if (error.status === 404) {
        errorMessage = 'Service non trouvé. Vérifiez l\'URL de l\'API.';
      } else if (error.status === 401) {
        errorMessage = 'Identifiants incorrects';
      } else {
        errorMessage = error.error?.error || `Erreur serveur (${error.status})`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }

  getToken(): string | null {
    if (this.isBrowser()) {
      return localStorage.getItem('token');
    }
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}