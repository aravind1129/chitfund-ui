import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { firstValueFrom, catchError, of } from 'rxjs';

import { routes } from './app.routes';
import { authInterceptor } from './core/auth.interceptor';
import { AuthService } from './core/auth.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),

    // Runs once before the app starts: if a token is stored, reload the user
    // so a page refresh keeps the name and role.
    provideAppInitializer(() => {
      const auth = inject(AuthService);
      if (!auth.token) return;
      return firstValueFrom(
        auth.loadUser().pipe(
          catchError(() => {
            localStorage.removeItem('token'); // expired or invalid token
            return of(null);
          })
        )
      );
    }),
  ],
};