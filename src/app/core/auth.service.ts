import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  id: number;
  name: string;
  phone: string;
  role: 'ADMIN' | 'MEMBER';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private api = environment.apiUrl;

  readonly user = signal<User | null>(null);
  readonly isAdmin = computed(() => this.user()?.role === 'ADMIN');

  get token(): string | null {
    return this.isBrowser ? localStorage.getItem('token') : null;
  }

  login(phone: string, password: string): Observable<User> {
    return this.http
      .post<{ token: string }>(`${this.api}/api/auth/login`, { phone, password })
      .pipe(
        tap(r => this.isBrowser && localStorage.setItem('token', r.token)),
        switchMap(() => this.loadUser())
      );
  }

  loadUser(): Observable<User> {
    return this.http.get<User>(`${this.api}/api/user`).pipe(tap(u => this.user.set(u)));
  }

  logout() {
    if (this.isBrowser) localStorage.removeItem('token');
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  clearToken() {
  if (this.isBrowser) localStorage.removeItem('token');
}
}